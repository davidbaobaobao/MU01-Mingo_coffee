# brand.md — MU01-Mingo-Coffee
# Vitrina Studio · Generated: Marzo 2026
# Design System: Mediterranean Tropicality — "The Moderniste Oasis"

---

## Identity

```
CLIENT:       Mingo Coffee
SLUG:         mingo-coffee
PROJECT:      MU01
CITY:         Barcelona, Spain
SECTOR:       Café / Coffee Shop
TAGLINE:      "Hand-painted in Barcelona"
TAGLINE_ES:   "Pintado a mano en Barcelona"
LOCALE:       es-ES
CURRENCY:     EUR
```

---

## Design Dials

```
DESIGN_VARIANCE   7   — Asymmetric, overlapping, editorial grid-breaking layouts
MOTION_INTENSITY  5   — Scroll reveals, hover transitions, subtle parallax
VISUAL_DENSITY    4   — Balanced breathing room; luxury spacing between sections
```

**Aesthetic direction:** Catalan Modernisme meets Mediterranean golden hour.
Intentional asymmetry. Large-scale serif overlapping containers. Imagery bleeding off-canvas.
Depth through tonal color stepping, never explicit borders. Wabi-sabi restraint applied
to a warm, sun-drenched Barcelona palette.

---

## Color Tokens

### Core Brand
```css
--color-primary:               #9c441f;   /* Flamingo Coral — main CTA, headlines */
--color-primary-container:     #f0845a;   /* Soft coral — cards, highlights */
--color-on-primary:            #ffffff;
--color-on-primary-container:  #672000;

--color-secondary:             #88512f;   /* Warm terracotta */
--color-secondary-container:   #ffb68d;   /* Peach — secondary buttons */
--color-on-secondary:          #ffffff;
--color-on-secondary-container:#7a4524;

--color-tertiary:              #37675a;   /* Sage green — accent, success, organic */
--color-tertiary-container:    #7aab9c;
--color-tertiary-fixed:        #baeddd;   /* Mint — underlines, icon bg */
--color-tertiary-fixed-dim:    #9ed1c1;
--color-on-tertiary:           #ffffff;
--color-on-tertiary-container: #093f34;
--color-on-tertiary-fixed:     #002019;
```

### Surface Hierarchy (tonal stepping — no borders)
```css
--color-surface:                    #fff8f7;   /* Base background */
--color-background:                 #fff8f7;
--color-surface-bright:             #fff8f7;
--color-surface-dim:                #f4d2ce;   /* Pressed / dimmed */
--color-surface-container-lowest:   #ffffff;   /* Most elevated interactive */
--color-surface-container-low:      #fff0ee;   /* Section background light */
--color-surface-container:          #ffe9e6;   /* Card background */
--color-surface-container-high:     #ffe2dd;   /* Slightly elevated card */
--color-surface-container-highest:  #fddbd6;   /* Glass / overlay */
--color-surface-variant:            #fddbd6;   /* Glassmorphism base */
--color-surface-tint:               #9c441f;
```

### Text & Outline
```css
--color-on-surface:         #291714;   /* Body text — warm espresso */
--color-on-surface-variant: #56423c;   /* Secondary text — kraft ink */
--color-on-background:      #291714;
--color-outline:            #89726a;
--color-outline-variant:    #dcc1b8;   /* Ghost border — 15% opacity only */
```

### Inverse & Error
```css
--color-inverse-surface:    #402b28;
--color-inverse-on-surface: #ffedea;
--color-inverse-primary:    #ffb59a;
--color-error:              #ba1a1a;
--color-error-container:    #ffdad6;
--color-on-error:           #ffffff;
--color-on-error-container: #93000a;
```

### Fixed / Extended Tokens
```css
--color-primary-fixed:          #ffdbcf;
--color-primary-fixed-dim:      #ffb59a;   /* Focus glow */
--color-on-primary-fixed:       #380d00;
--color-on-primary-fixed-variant:#7d2d09;
--color-secondary-fixed:        #ffdbc9;
--color-secondary-fixed-dim:    #ffb68d;
--color-on-secondary-fixed:     #321200;
--color-on-secondary-fixed-variant:#6b3a1a;
--color-on-tertiary-fixed-variant:#1d4f43;
```

### Semantic Aliases
```css
--color-espresso:    #1A0A08;   /* Footer bg — never pure black */
--color-latte:       #fddbd6;   /* Soft blush */
--color-sage:        #37675a;   /* = tertiary */
--color-coral:       #9c441f;   /* = primary */
--color-peach:       #ffb68d;   /* = secondary-container */
--color-feathercream:#ffc9a1;   /* Warm highlight */
```

---

## Typography

### Font Stack
```
DISPLAY:  Playfair Display — italic 700 — hero moments, editorial
HEADLINE: Noto Serif — 400 / 700 — section headings
BODY:     Plus Jakarta Sans — 400 / 500 / 600 — UI, navigation, body
LABEL:    Plus Jakarta Sans — same family, smaller weights
```

### Google Fonts Import
```
https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,700;1,700&display=swap
```

### Scale
```
display-lg:   3.5rem / 56px  — font-display, italic, tracking -0.02em
display-md:   2.5rem / 40px
headline-lg:  2rem   / 32px  — font-headline
headline-md:  1.5rem / 24px
title-lg:     1.25rem / 20px — font-body, 600
title-md:     1rem   / 16px
body-lg:      1rem   / 16px  — color: on-surface-variant (soft contrast)
body-md:      0.875rem / 14px
label-sm:     0.6875rem / 11px — eyebrow text, uppercase, tracking 0.12em
```

---

## Spacing

```
spacing-4:   1.4rem   — list item separation (replaces dividers)
spacing-8:   2rem
spacing-12:  3rem
spacing-16:  4rem
spacing-20:  7rem     — section breathing room (luxury white space)
```

---

## Border Radius

```
DEFAULT:  0.25rem
md:       0.75rem   — inputs, form fields
lg:       1rem      — buttons (Mediterranean ceramic softness)
xl:       1.5rem    — image containers, cards (Gaudí organic curves)
2xl:      2rem      — footer rounded top corners
full:     9999px    — pills, badges
```

---

## Elevation & Shadows

**The Layering Principle:** No drop-shadow presets. Depth via surface-container tiers.

```css
/* Ambient Glow — floating elements only */
--shadow-ambient: 0 20px 60px rgba(41, 23, 20, 0.06);
--shadow-ambient-lg: 0 40px 80px rgba(41, 23, 20, 0.08);

/* Ghost Border — accessibility fallback only */
--border-ghost: 1px solid rgba(220, 193, 184, 0.15);
```

**Surface stacking order:**
surface → surface-container-low → surface-container → surface-container-high → surface-container-highest

---

## Glassmorphism

**Nav & overlays only:**
```css
background: rgba(253, 219, 214, 0.70);   /* surface-variant at 70% */
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
```

---

## Gradients

```css
/* Hero CTA / high-impact areas */
--gradient-hero: radial-gradient(ellipse at center, #9c441f 0%, #f0845a 100%);
--gradient-overlay: linear-gradient(to top, rgba(41,23,20,0.60), transparent);
```

---

## Component Rules

### The No-Line Rule
```
NO: border: 1px solid [anything] — for structural sectioning
YES: background-color shift between sections
YES: outline-variant at 15% opacity as ghost border ONLY for accessibility
```

### The Divider Ban
```
NO: <hr> tags
NO: border-bottom on list items
YES: margin-bottom: spacing-4 (1.4rem) between list items
YES: alternating surface-container-low / surface-container-lowest backgrounds
```

### Buttons
```
Primary:   bg-primary text-on-primary rounded-lg (1rem) — solid coral
Secondary: bg-secondary-container text-on-secondary-container rounded-lg — no border
Ghost:     text-primary underline decoration-tertiary-fixed — 2px underline
```

### Inputs
```
bg-surface-container-high
no border (no-line rule)
rounded-md (0.75rem)
focus: bg-surface-container-lowest + 2px outer glow primary-fixed-dim (#ffb59a)
```

### Cards
```
rounded-xl (1.5rem) — all image containers
bg-surface-container or surface-container-high
NO box-shadow presets
ambient glow via --shadow-ambient for floating elements
```

---

## Anti-Patterns (NEVER DO)

```
✗ Pure #000000 — use --color-espresso (#1A0A08) for deep blacks
✗ 90-degree sharp corners — the world here is rounded
✗ Blue for links/info — use --color-tertiary (#37675a)
✗ 1px solid borders for sectioning — use tonal background shifts
✗ Centered hero when VARIANCE > 4 — asymmetric editorial layouts
✗ Drop shadow presets — use ambient glow at 4–8% opacity
✗ <hr> or divider lines — use spacing and tonal tiers
✗ Generic sans-serif headlines — Playfair Display for display moments
✗ Harsh black on white — on-surface-variant (#56423c) for body text
```

---

## Reference Pages (this project)

```
Pages in this system follow the "Mingo" coffee shop brand:

/ (Homepage)         — Hero + story grid + artisanal favorites + newsletter
/our-story           — Brand narrative + roasting philosophy
/menu                — Full menu with categories + kitchen section
/locations           — Hero map + info + amenities
/brew-guides         — Editorial article grid + guides
/contact             — Contact form + social
/aviso-legal         — Legal (Spanish law)
/privacidad          — RGPD privacy policy
/cookies             — Cookie policy
```

---

## Key Design Decisions

1. **Intentional Asymmetry** — type overlaps container edges, images bleed off-canvas
2. **Tonal Navigation** — color stepping replaces all structural lines
3. **Editorial Scale** — display-lg (3.5rem) paired with label-sm (0.69rem) eyebrow
4. **Glassmorphism nav** — surface-variant 70% + 20px blur
5. **Tile Grid** — asymmetric masonry for menu / gallery views (1:1 and 4:5 aspect ratios)
6. **Sage green accent** — tertiary tokens for organic / success callouts
7. **Type-over-image** — text overlapping hero photos is intentional, editorial
8. **7rem section spacing** — luxury breathing room between sections
