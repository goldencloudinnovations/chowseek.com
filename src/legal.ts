const THEME_KEY = 'chowseek-theme';

type Theme = 'light' | 'dark';
type PolicyKey = 'terms' | 'privacy';

interface WebsiteLegalVersion {
  revision: number;
  version: string;
  publishedAt: string;
  effectiveAt: string;
  url: string;
  isCurrent: boolean;
}

interface WebsiteLegalManifest {
  policies?: Partial<
    Record<
      PolicyKey,
      {
        name?: string;
        currentRevision?: number;
        versions?: WebsiteLegalVersion[];
      }
    >
  >;
}

const year = document.querySelector<HTMLElement>('[data-year]');
if (year) year.textContent = String(new Date().getFullYear());

let currentTheme: Theme = resolveInitialTheme();
applyTheme(currentTheme);
injectHeaderThemeToggle();
void renderPolicyVersionHistory();

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
  try {
    if (localStorage.getItem(THEME_KEY)) return;
  } catch {
    // Ignore storage errors.
  }
  applyTheme(event.matches ? 'dark' : 'light');
});

function resolveInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage unavailable; fall back to system preference.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme: Theme): void {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;
  const themeColor = theme === 'dark' ? '#11130F' : '#FBF8F1';
  const metaTheme =
    document.getElementById('theme-color-meta') ??
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', themeColor);
  }
  const metaScheme =
    document.getElementById('color-scheme-meta') ??
    document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (metaScheme) {
    metaScheme.setAttribute('content', theme);
  }
  document.documentElement.style.colorScheme = theme;
  document.documentElement.style.backgroundColor = themeColor;
  if (document.body) {
    document.body.style.backgroundColor = themeColor;
  }
  const toggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (toggle) {
    const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('title', label);
  }
  const logoSrc = theme === 'dark' ? '/chowseek-logo-dark.svg' : '/chowseek-logo.svg';
  document.querySelectorAll<HTMLImageElement>('.brand-mark img').forEach((img) => {
    img.src = logoSrc;
  });
  const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (favicon) {
    favicon.href = logoSrc;
  }
}

function injectHeaderThemeToggle(): void {
  const navRow = document.querySelector<HTMLElement>('.legal-header .nav-row');
  if (!navRow || navRow.querySelector('[data-theme-toggle]')) return;

  const cta = navRow.querySelector<HTMLElement>('a.button');
  const actions = document.createElement('div');
  actions.className = 'topbar-actions';

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'theme-toggle';
  toggle.dataset.themeToggle = '';
  toggle.innerHTML = `
    <svg class="theme-icon theme-icon--sun" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="3.6" stroke="currentColor" stroke-width="1.5" />
      <path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
    </svg>
    <svg class="theme-icon theme-icon--moon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M16.2 12.6A6.5 6.5 0 0 1 7.4 3.8a6.5 6.5 0 1 0 8.8 8.8Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
    </svg>
  `;

  toggle.addEventListener('click', () => {
    const next: Theme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore storage errors.
    }
  });

  actions.appendChild(toggle);
  if (cta) {
    actions.appendChild(cta);
  }
  navRow.appendChild(actions);
  applyTheme(currentTheme);
}

function detectPolicyKey(): PolicyKey | null {
  const path = window.location.pathname.toLowerCase();
  if (path.startsWith('/terms')) return 'terms';
  if (path.startsWith('/privacy')) return 'privacy';
  return null;
}

function formatDate(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

async function renderPolicyVersionHistory(): Promise<void> {
  const policyKey = detectPolicyKey();
  const main = document.querySelector<HTMLElement>('.legal-main');
  if (!policyKey || !main || main.querySelector('[data-legal-version-history]')) return;

  try {
    const response = await fetch('/legal/versions.json', {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return;
    const manifest = (await response.json()) as WebsiteLegalManifest;
    const policy = manifest.policies?.[policyKey];
    const versions = policy?.versions;
    if (!versions || versions.length === 0) return;

    const section = document.createElement('section');
    section.className = 'legal-section legal-version-history';
    section.dataset.legalVersionHistory = '';
    section.setAttribute('aria-label', 'Version history');

    const heading = document.createElement('h2');
    heading.textContent = 'Version History';
    section.appendChild(heading);

    const list = document.createElement('ul');
    list.className = 'legal-version-list';

    const sorted = [...versions].sort((a, b) => b.revision - a.revision);
    for (const item of sorted) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = item.url;
      link.textContent = `Revision ${item.revision} (${item.version})`;
      li.appendChild(link);

      const meta = document.createElement('span');
      meta.textContent = ` — Effective ${formatDate(item.effectiveAt)}`;
      li.appendChild(meta);

      if (item.isCurrent) {
        const badge = document.createElement('strong');
        badge.textContent = ' · Current';
        li.appendChild(badge);
      }
      list.appendChild(li);
    }

    section.appendChild(list);
    main.appendChild(section);
  } catch {
    // Non-fatal: the policy page remains readable even if version history fails to load.
  }
}
