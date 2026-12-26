import { SITE, isConfiguredStoreUrl } from './config.js';

type Theme = 'light' | 'dark';
type ScreenId = 'search' | 'results' | 'details' | 'saved';

const THEME_KEY = 'chowseek-theme';
const SCREEN_ORDER: ScreenId[] = ['search', 'results', 'details', 'saved'];

const CAPTIONS: Record<ScreenId, string> = {
  search: 'Ask for something specific—like vegan pad thai, cheeseburger open late, or sushi nearby.',
  results: 'See up to three nearby picks pinned on the map with distance so you can compare them quickly.',
  details: 'Read place info, save a personal note, set a reminder for later, or open directions in Maps.',
  saved: 'Revisit past searches, pin the ones you use often, or change your search area before you head out.',
};

const year = document.querySelector<HTMLElement>('[data-year]');
if (year) year.textContent = String(new Date().getFullYear());

let activeIndex = 0;
let currentTheme: Theme = resolveInitialTheme();

applyTheme(currentTheme, false);
bindThemeToggle();
bindWalkthrough();
wireStoreLinks();

function resolveInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage unavailable; fall back to system preference.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme: Theme, persist: boolean): void {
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

  updateScreenshotSources();

  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors.
    }
  }
}

function updateScreenshotSources(): void {
  document.querySelectorAll<HTMLImageElement>('img[data-shot]').forEach((img) => {
    const shot = img.dataset.shot;
    if (!shot) return;
    img.src = `/screenshots/${shot}-${currentTheme}.png`;
  });
}

function bindThemeToggle(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  toggle?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
    try {
      if (localStorage.getItem(THEME_KEY)) return;
    } catch {
      // Ignore storage errors.
    }
    applyTheme(event.matches ? 'dark' : 'light', false);
  });
}

function bindWalkthrough(): void {
  const section = document.querySelector<HTMLElement>('[data-walkthrough]');
  const mobileQuery = window.matchMedia('(max-width: 820px)');

  // Mobile segmented tabs
  document.querySelectorAll<HTMLButtonElement>('[data-screen-select]').forEach((button) => {
    button.addEventListener('click', () => {
      const next = button.dataset.screenSelect as ScreenId | undefined;
      if (!next) return;
      const idx = SCREEN_ORDER.indexOf(next);
      if (idx !== -1) setActiveStep(idx);
    });
  });

  // Desktop progress dots (click to jump smoothly to that scroll position)
  document.querySelectorAll<HTMLButtonElement>('[data-story-jump]').forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.storyJump);
      if (Number.isNaN(idx) || idx < 0 || idx >= SCREEN_ORDER.length) return;
      setActiveStep(idx);
      if (!section || mobileQuery.matches) return;
      const rect = section.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const targetY = sectionTop + (idx / (SCREEN_ORDER.length - 1)) * scrollable;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });

  // Scroll-driven step updates on desktop
  let rafId = 0;
  const syncFromScroll = (): void => {
    rafId = 0;
    if (!section || mobileQuery.matches) return;
    const rect = section.getBoundingClientRect();
    const scrollable = section.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;

    const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
    const progress = scrolled / scrollable;
    const idx = Math.min(
      SCREEN_ORDER.length - 1,
      Math.floor(progress * SCREEN_ORDER.length),
    );
    if (idx !== activeIndex) {
      setActiveStep(idx);
    }
  };

  const onScroll = (): void => {
    if (rafId) return;
    rafId = window.requestAnimationFrame(syncFromScroll);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  syncFromScroll();
}

function setActiveStep(index: number): void {
  activeIndex = index;
  const screen = SCREEN_ORDER[index];

  document.querySelectorAll<HTMLImageElement>('img[data-shot]').forEach((img) => {
    img.classList.toggle('is-active', img.dataset.shot === screen);
  });

  document.querySelectorAll<HTMLElement>('[data-story-step]').forEach((note) => {
    note.classList.toggle('is-active', Number(note.dataset.storyStep) === index);
  });

  document.querySelectorAll<HTMLButtonElement>('[data-story-jump]').forEach((dot) => {
    const isActive = Number(dot.dataset.storyJump) === index;
    dot.classList.toggle('is-active', isActive);
    dot.setAttribute('aria-current', isActive ? 'step' : 'false');
  });

  document.querySelectorAll<HTMLButtonElement>('[data-screen-select]').forEach((tab) => {
    const isActive = tab.dataset.screenSelect === screen;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });

  const caption = document.querySelector<HTMLElement>('[data-mobile-caption]');
  if (caption) {
    caption.textContent = CAPTIONS[screen];
  }
}

function wireStoreLinks(): void {
  const ios = document.querySelectorAll<HTMLAnchorElement>('[data-store="ios"]');
  const android = document.querySelectorAll<HTMLAnchorElement>('[data-store="android"]');

  if (isConfiguredStoreUrl(SITE.appStoreUrl)) {
    ios.forEach((link) => {
      link.href = SITE.appStoreUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  }

  if (isConfiguredStoreUrl(SITE.googlePlayUrl)) {
    android.forEach((link) => {
      link.href = SITE.googlePlayUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  }
}
