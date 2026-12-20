---
name: Chowseek Marketing
description: Calm, map-first restaurant discovery built around natural language.
colors:
  deep-green: "#0d100d"
  raised-green: "#131712"
  surface-green: "#191d17"
  surface-soft: "#20251d"
  cream: "#efede4"
  muted-cream: "#b4b5a9"
  quiet-cream: "#85897c"
  divider: "#343a2f"
  muted-olive: "#c6d996"
  olive-dark: "#8ea85a"
  warm-orange: "#cf7135"
  soft-orange: "#efb17a"
typography:
  display:
    fontFamily: "Space Grotesk, ui-sans-serif, sans-serif"
    fontSize: "clamp(3.25rem, 6.7vw, 6.1rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.07em"
  headline:
    fontFamily: "Space Grotesk, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.2rem, 4.7vw, 4.2rem)"
    fontWeight: 600
    lineHeight: 1.01
    letterSpacing: "-0.065em"
  title:
    fontFamily: "Space Grotesk, ui-sans-serif, sans-serif"
    fontSize: "1.23rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Space Grotesk, ui-sans-serif, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.04em"
rounded:
  sm: "8px"
  md: "10px"
  lg: "16px"
  xl: "27px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "86px"
components:
  button-primary:
    backgroundColor: "{colors.muted-olive}"
    textColor: "{colors.deep-green}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 20px"
    height: "49px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.muted-olive}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 20px"
    height: "49px"
  product-frame:
    backgroundColor: "{colors.surface-green}"
    textColor: "{colors.cream}"
    rounded: "{rounded.xl}"
    padding: "0"

# Design System: Chowseek Marketing

## Overview

**Creative North Star: "The Quiet Find"**

Chowseek's marketing site should feel like the moment a noisy restaurant search becomes useful. The visual system borrows the app's calm map-first language: near-black green as the room, muted olive as the active signal, warm orange as a small location cue, and cream as the readable surface. Real app screens do the explaining.

The page is spacious, direct, and product-led. It favors one strong promise, one clear install path, and evidence from the actual app over decorative interface theater. The approved direction was refined after reviewing the supplied app screenshots; terminal chrome, scanlines, neon glow, and fake recommendation data are intentionally excluded.

**Key Characteristics:**

- Map-first and screenshot-led
- Calm dark green surfaces with warm, restrained accents
- Large humanist sans headlines and small mono labels
- Simple borders, rounded product frames, and quiet depth

## Colors

The palette is dark and grounded, with olive for action and orange for location-level emphasis.

### Primary

- **Muted Olive** (#c6d996): Primary action, selected states, and the key highlight in the dark system.

### Secondary

- **Warm Orange** (#cf7135): Small index labels, restaurant-pin energy, and occasional emphasis. Keep it scarce.

### Neutral

- **Deep Green** (#0d100d): Page background and the default visual field.
- **Raised Green** (#131712): Bands and quiet section changes.
- **Surface Green** (#191d17): Cards, app handoff surfaces, and consent UI.
- **Surface Soft** (#20251d): Secondary surfaces and hover states.
- **Cream** (#efede4): Primary text and high-contrast foregrounds.
- **Muted Cream** (#b4b5a9): Supporting copy and explanatory text.
- **Quiet Cream** (#85897c): Low-emphasis metadata and footer text.
- **Divider** (#343a2f): Structural borders and rules.

### Named Rules

**The Quiet Find Rule.** The visual system should make the product feel calmer than the problem it solves. Use contrast and spacing to reduce noise; do not add visual effects to manufacture energy.

## Typography

**Display Font:** Space Grotesk (with ui-sans-serif, sans-serif fallback)

**Body Font:** Space Grotesk (with ui-sans-serif, sans-serif fallback)

**Label/Mono Font:** IBM Plex Mono (with ui-monospace, monospace fallback)

**Character:** Space Grotesk keeps the product direct and contemporary without turning the page into a dashboard. IBM Plex Mono is a narrow annotation voice for indices, route labels, and small product metadata—not for paragraphs.

### Hierarchy

- **Display** (600, `clamp(3.25rem, 6.7vw, 6.1rem)`, 0.98): Hero promise and the primary install moment.
- **Headline** (600, `clamp(2.2rem, 4.7vw, 4.2rem)`, 1.01): Section statements that carry the story down the page.
- **Title** (600, `1.1rem–1.25rem`, 1.2): Feature, screenshot, route, and app-handoff titles.
- **Body** (400, `1rem` or `14px`, 1.6–1.7): Explanatory copy with readable measure.
- **Label** (500, `11px`, compact line-height, small tracking): Section indices, metadata, and product annotations.

### Named Rules

**The Two Voices Rule.** Sans explains the product; mono labels the product. Never use mono for long-form marketing copy.

## Layout

The landing page uses a centered container capped at 1180px with 24px side gutters on larger screens and 16px on small screens. The hero is a two-column grid: copy and install action on the left, a real portrait app screen on the right. Below it, a three-column capability band, an asymmetric feature ledger, a three-screen evidence rail, a route list, and a full-width install close create a measured change of density.

Section padding is generous on desktop and reduces to roughly 86px on mobile. The evidence rail becomes a horizontal snap-scrolling strip on small screens; all other content remains single-column with no required horizontal scrolling.

## Elevation & Depth

The system uses tonal layering first and shadow second. Deep green, raised green, and surface green distinguish sections without gradients or glass. Product screenshots receive a soft ambient shadow so they read as objects inside the page; controls use borders and color changes for state.

### Shadow Vocabulary

- **Product frame** (`0 26px 70px rgba(0, 0, 0, .28)`): Ambient lift for the hero screenshot and app handoff card.
- **Evidence frame** (`0 20px 48px rgba(0, 0, 0, .22)`): Smaller lift for the screenshot rail.

### Named Rules

**The Flat-By-Default Rule.** A surface should be flat at rest. Depth belongs to the supplied product screens and the few objects that need to separate from the page.

## Shapes

The form language is rounded but not soft: 8px controls, 10px menus and buttons, 16px cards, and 27px portrait screenshot frames. Borders are 1px and low-contrast. Circular feature glyphs are reserved for the small feature ledger. Avoid pills except where the real app screenshot itself supplies one.

## Components

### Buttons

- **Shape:** 8px corners (`8px`), 49px minimum height, 20px horizontal padding.
- **Primary:** Muted olive fill with deep-green text; use for the main install path.
- **Hover / Focus:** Slight upward movement on hover, a lighter olive hover fill, and a visible orange-soft focus ring.
- **Secondary:** Transparent with a divider border and muted-olive text.

### Navigation

- **Shape:** Open header with a subtle bottom divider; no filled nav bar.
- **Brand:** Preserve the Chowseek logo mark and wordmark treatment.
- **Responsive:** Collapse to a compact menu button at 900px; keep the install action visible inside the opened mobile menu.

### Product Screenshot Frame

- **Shape:** 27px outer radius with a dark border and clipped portrait image.
- **Treatment:** Use real screenshots from `public/screenshots/`; captions sit outside the frame and remain text, not baked into the image.
- **Fallback:** If an image is missing, show a labeled placeholder rather than a broken image.

### Evidence Rail

- **Shape:** Three portrait frames with a restrained raised middle frame on desktop.
- **Treatment:** Pair each screen with one plain-language sentence describing the product action it proves.

### Consent and Legal UI

- **Treatment:** Keep existing legal copy, opt-out controls, and consent behavior intact. Restyle them with the same deep-green surfaces, divider borders, readable cream text, and visible focus treatment.

## Do's and Don'ts

### Do:

- **Do** keep the app screenshots as the visual source of truth for product character.
- **Do** make `Get Chowseek` the clearest action in the first viewport and the close.
- **Do** preserve the Chowseek logo style and app-store handoff behavior.
- **Do** keep all interactive controls keyboard-visible and readable at WCAG 2.2 AA contrast.
- **Do** use orange sparingly as a location or index cue.

### Don't:

- **Don't** use terminal panels, scanlines, neon glow, fake map chrome, or cyberpunk decoration.
- **Don't** invent testimonials, ratings, benchmarks, prices, app-store URLs, or product behavior.
- **Don't** replace the supplied product screenshots with generic device mockups.
- **Don't** turn every section into a card grid or make every accent equally loud.
- **Don't** remove legal pages, consent controls, or privacy opt-out routes.
