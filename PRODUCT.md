# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Chowseek serves a mixed audience: people deciding where to eat right now and people discovering restaurants to save for later. They describe a craving or set of constraints and need a small, useful set of nearby options rather than an endless list to browse.

## Product Purpose

Chowseek turns natural-language food requests into focused restaurant recommendations mapped around the user. The website's primary success outcome is directing qualified visitors to the iOS or Android app download flow.

## Positioning

Chowseek's durable differentiator is natural-language matching: users can describe the whole craving—including timing, budget, vibe, dietary needs, and other constraints—in ordinary language and receive a focused shortlist.

## Operating Context

The product supports the decision from initial craving through choosing a place: describe what sounds good, compare focused recommendations on a map, inspect why a place fits, then save it or continue to navigation. The marketing site explains this workflow and routes visitors through `/app/` to the appropriate app store when configured.

## Capabilities and Constraints

- Natural-language food search and recommendation results.
- Map-based nearby context, result details, saved searches, saved places, notes, and reminders.
- Responsive static TypeScript site with separate pages for the landing page, app download handoff, privacy policy, terms, and cookie policy.
- Site-wide cookie consent, Global Privacy Control handling, sale/sharing opt-out controls, and consent-gated resource support must remain compatible with published legal policies.
- App-store URLs and app screenshots are currently launch-time configuration/assets and must not be fabricated.
- The current product and website use the Chowseek name and logo. The app can use a very dark green, near-black theme; future website work should remain visually compatible with that context.

## Brand Commitments

Preserve the Chowseek name and the existing logo style. The website may evolve beyond its current presentation, but future visual work should remain compatible with the app's dark green/near-black moments and must not replace the logo with an unrelated identity.

## Evidence on Hand

- Current landing page and product copy: `index.html`
- Current app handoff behavior: `app/index.html`, `src/app.ts`, and `src/config.ts`
- Current site capabilities and legal/consent behavior: `README.md`, `src/cookies.ts`, and the policy pages under `privacy/`, `terms/`, and `cookie/`
- Current app-preview screenshot slots: `public/screenshots/`
- Current brand asset: `public/chowseek-logo.svg`

No testimonials, customer logos, performance benchmarks, pricing claims, or production app-store URLs are established in this repository; future work must not invent them.

## Product Principles

- Start from how people naturally describe food, not from filter mechanics.
- Reduce decision fatigue with focused, relevant recommendations.
- Keep location and practical context visible when it helps someone choose.
- Preserve useful discoveries through saving, notes, and reminders.
- Make product and marketing claims traceable to real behavior or supplied evidence.

## Accessibility & Inclusion

Future work should target WCAG 2.2 AA, including semantic structure, keyboard access, visible focus, sufficient contrast, readable responsive layouts, reduced-motion support, and accessible controls.
