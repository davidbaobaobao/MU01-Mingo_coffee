# BUILD.md — MU01-Mingo-Coffee
# Vitrina Studio · Marzo 2026
# Design System: Mediterranean Tropicality — "The Moderniste Oasis"

---

## Project Identity

```
CLIENT:       Mingo Coffee Barcelona
SLUG:         mingo-coffee
PROJECT_ID:   MU01
SECTOR:       Café / Coffee Shop
CITY:         Barcelona
COUNTRY:      Spain
PLAN:         Avanzada
STATUS:       Build ready
```

---

## Design Dials

```
DESIGN_VARIANCE   7   Asymmetric, editorial, grid-breaking
MOTION_INTENSITY  5   Scroll reveals + hover transitions
VISUAL_DENSITY    4   Balanced — luxury spacing
```

**Aesthetic statement:** "Moderniste Oasis" — Barcelona's architectural soul expressed
digitally. Catalan tile geometry meets Gaudí's organic curves. Warm Mediterranean golden
hour palette. Artisanal, hand-painted, curated. Not a template — an experience.

---

## Business Identity

```
NAME:             Mingo Coffee
LEGAL_NAME:       Mingo Coffee Barcelona S.L.
CIF:              /* TODO — client provides */
ADDRESS:          Carrer de Mallorca, 255, 08008 Barcelona, Spain
PHONE:            /* TODO — client provides */
EMAIL:            /* TODO — client provides */
WHATSAPP:         /* TODO — client provides */
INSTAGRAM:        @mingocoffee
DOMAIN:           /* TODO — client provides */
HOURS:            Mon – Sun: 08:00 – 19:00
RESERVATION_URL:  /* TODO — booking system link */
GOOGLE_MAPS:      /* TODO — embed URL */
```

---

## Brand Voice

**Tone:** Artisanal, poetic, warm authority. Never corporate. Never generic.
Speaks like a knowledgeable barista who has studied architecture.

**Copywriting rules:**
- Use sensory language (warmth, texture, aroma, golden hour)
- Reference Barcelona culture specifically (Eixample, Modernisme, tiles, Gaudí)
- Avoid "quality coffee" / "passion for coffee" — too generic
- Every headline should feel like it belongs in a design magazine
- Body text: ink on kraft paper — soft, legible, not harsh

**Spanish copy:** All UI in Spanish. Menu items may remain in Catalan/Spanish as appropriate.

---

## Color Tokens
→ Read all from `brand_assets/brand.md`. Do not hardcode hex values in components.

**DEFAULT_PALETTE (if brand.md unavailable):**
```css
--color-primary:              #9c441f;
--color-surface:              #fff8f7;
--color-on-surface:           #291714;
--color-surface-container-low:#fff0ee;
--color-tertiary:             #37675a;
--color-tertiary-fixed:       #baeddd;
--color-espresso:             #1A0A08;
```

---

## Typography
→ Read from `brand_assets/brand.md`.

```
DISPLAY:  Playfair Display — italic 700
HEADLINE: Noto Serif — 400/700
BODY:     Plus Jakarta Sans — 400/500/600
```

---

## Site Architecture

### Navigation
```
Logo: "Mingo" — Noto Serif italic, #9c441f, 3xl
Links: Our Story | Menu | Locations | Brew Guides
CTA: "Order Now" button — primary coral
Style: Glassmorphism — surface-variant 70% + 20px blur, sticky
```

---

### Page: / (Homepage)

#### Section: hero-home
```
TYPE: hero-split-asymmetric
LAYOUT: Left text (60%) + right image (40%) bleeding off canvas
TAG: "Established in Barcelona" — tertiary-fixed pill, sage text
HEADLINE: "A Moderniste Oasis in the Heart of Barcelona."
  Font: Noto Serif, 4xl–5xl, primary color
SUBHEAD: "Savor the dialogue between structured geometry and organic curves in every cup.
  A sanctuary where Catalan heritage meets artisanal coffee culture."
  Font: Plus Jakarta Sans, on-surface-variant
CTA_1: "Explore the Menu" — primary button, rounded-lg
CTA_2: "Visit our Roastery" — secondary button
IMAGE: Latte art close-up — bleeding off right edge, rounded-xl
BG: surface-container-low (#fff0ee)
```

#### Section: story-mosaic
```
TYPE: asymmetric-bento
LAYOUT: 2×2 photo grid (left) + editorial text block (right)
HEADLINE: "Inspired by the Soul of Modernisme"
  Font: Noto Serif 3xl, black — with italic "Modernisme" in primary color
BODY: "Mingo was born from a desire to harmonize the architectural grandeur of Barcelona
  with the precision of specialty coffee. Like the masters of Catalan Modernisme, we believe
  that beauty lies in the tension between the structured and the organic.

  Every roast is a tribute to the craftsmanship of the past, brought into the present with
  sustainable practices and a relentless pursuit of the perfect profile. From our tiled floors
  to our terracotta-hued blends, we invite you to breathe in the Mediterranean golden hour."
LINK: "Read our full story →" — ghost button, primary
PHOTOS: [Barcelona skyline, espresso machine, coffee beans, pour-over]
  — rounded-xl, one photo labeled "Safe Work" as a dark overlay card
```

#### Section: artisanal-favorites
```
TYPE: horizontal-scroll-cards
EYEBROW: "The Selection"
HEADLINE: "Artisanal Favorites"
NAVIGATION: arrow buttons (← →)
CARDS:
  1. Flamingo Coral Cortado
     Tag: "Signature Series" — coral pill
     Desc: "Double shot of our house espresso balanced with silky textured milk and a hint of hibiscus bloom."
     Price: €4.50
     Action: "Quick Add +"
     BG: surface-container-lowest (white)

  2. Barcelona Brewed
     Desc: "Single origin beans from Ethiopia, light roast, floral and bright notes."
     Price: €3.80
     Action: "Details"
     BG: surface-container-low (blush)

  3. Iced Matcha Latte
     Desc: "Ceremonial grade matcha whisked with oat milk."
     Price: €5.20
     BG: tertiary-fixed (sage mint)

  4. Ensaimada Moderniste  [BAKER'S SELECTION]
     Tag: "Baker's Selection" — small label
     Desc: "Our take on the classic Mallorcan pastry, dusted with organic coral-tinted sugar and sea salt."
     Price: €3.50
     Action: "Add to Order" — primary button
     BG: primary-container (coral)
     IMAGE: ensaimada pastry illustration
```

#### Section: newsletter-home
```
TYPE: centered-newsletter
HEADLINE: "Join the Oasis"
SUBHEAD: "Receive exclusive invitations to our tasting events and monthly brew guides from our Barcelona roastery."
INPUT: "Your email address" — surface-container-high, no border, rounded-md
CTA: "Subscribe" — primary button
BG: surface-container-low
```

---

### Page: /our-story

#### Section: hero-story
```
TYPE: hero-split (same pattern as home)
TAG: "Artisanal Rituals"
HEADLINE: "The Ritual of the Morning Pour"
SUBHEAD: "Elevate your home brewing into a meditative practice. Discover the nuanced science
  and Mediterranean soul behind every cup."
CTA_1: "Start Brewing" — primary
CTA_2: "Our Philosophy" — ghost
IMAGE: V60 pour-over drip shot (cinematic, dark bg)
BG: surface-container-low
```

#### Section: roasting-philosophy
```
TYPE: editorial-split (image right, text left — reversed)
HEADLINE: "Chasing the Flamingo: Our Roasting Philosophy"
BODY: "Like the vibrant plumage of our namesake, Mingo coffee is a celebration of balance,
  grace, and intensity. Learn how we bridge the gap between Barcelona's tradition and modern
  third-wave excellence."
LINK: "Read Full Story →"
IMAGE: Brass espresso machine interior — moody, warm light
BG: surface-container-lowest (white card on surface-container-low bg)
VARIANT: Card lifts above section with rounded-xl + ambient glow
```

#### Section: brew-guides-preview
```
TYPE: 3-column article grid
EYEBROW: "Master the Pour"
HEADLINE: "Detailed guides crafted for the discerning home barista."
ARTICLES:
  1. The Art of the Perfect V60
     Meta: "7 min read · Intermediate"
     Image: Coffee beans overhead
  2. Cold Brew: The Slow Bloom
     Meta: "12h process · Beginner"
     Image: Iced coffee with dramatic light
  3. The Espresso Dial-In
     Meta: "30 min read · Expert"
     Image: Espresso machine close-up
CARD_STYLE: rounded-xl images, no card borders, ambient glow on hover
```

#### Section: newsletter-story
```
TYPE: full-width newsletter — primary-container background (coral)
ICON: email symbol — on-primary-container
HEADLINE: "Join the Mingo Brew Society"
SUBHEAD: "Weekly recipes, early access to limited harvests, and stories from the Barcelona roastery directly to your inbox."
INPUT: email — surface-container-lowest
CTA: "Subscribe" — on surface-container-lowest bg, primary text
BG: primary-container (#f0845a)
```

---

### Page: /menu

#### Section: hero-menu
```
TYPE: hero-split-asymmetric
TAG: "Artesanal & Fresh"
HEADLINE: "The Moderniste Oasis"
  — "Moderniste" in italic Playfair Display
SUBHEAD: "A curated dialogue between Catalan soul and specialty roast. Experience the
  warmth of Barcelona in every cup."
IMAGE: Latte art top-down — bleeding off right, white card bg, decorative wave marks
BG: surface-container-low
```

#### Section: menu-categories
```
TYPE: tab navigation (no underlines — just bold active state)
TABS: Espresso | Specialty | Cold Brew | Food
STYLE: Plus Jakarta Sans, primary color active, on-surface-variant inactive
```

#### Section: espresso-grid
```
TYPE: 2-column list + editorial card (3rd column)
HEADLINE: "Espresso" — Noto Serif, primary color

ITEMS:
  Café con Leche      €3.80
  Traditional Spanish preparation. Balanced double shot with silky steamed whole milk.
  Tag: "Classic"

  Cortado Bombon      €4.20
  A decadent layer of sweetened condensed milk topped with intense espresso and microfoam.
  Tag: "Signature"

  Flat White          €4.00
  Velvety micro-foam poured over a double ristretto for a creamy, concentrated finish.

  Macchiato           €3.20
  A "stained" espresso with just a dollop of foam to cut the intensity.

EDITORIAL_CARD:
  Title: "The Catalan Tradition"
  Body: "Our espresso is roasted in small batches to honor the mild, nutty profile at the
    Mediterranean."
  Link: "Read Story"
  IMAGE: moody architectural photo
  BG: surface-container-high, rounded-xl
```

#### Section: specialty-coldbrew
```
TYPE: 2-column, side by side
LEFT — Specialty:
  V60 Ethiopian Single    €5.50
  Notes of jasmine, bergamot, and white peach. Clean, tea-like body.

  Aeropress Seasonal      €4.80
  Pressure-brewed for a full-bodied cup with vibrant acidity. Origin: Colombia.

RIGHT — Cold Brew:
  Signature Nitro         €5.20
  18-hour cold steeped infusion with nitrogen for a Guinness-like head.

  Tonic & Lime            €5.80
  Cold brew concentrate, premium tonic water, and a twist of fresh Mediterranean lime.

CALLOUT BOX:
  Icon: leaf (sage/tertiary)
  Text: "Ask our baristas about today's rotating light roast profile."
  BG: tertiary-fixed (mint), rounded-xl
```

#### Section: the-kitchen
```
TYPE: bento-grid (asymmetric)
HEADLINE: "The Kitchen"
CLOSE_ICON: × (on-surface-variant)

ITEM_1 — Avocado & Hibiscus Toast  [GAUDÍ INSPIRED]
  "Sourdough from local bakers, mashed hass avocado, hibiscus-pickled onions, and a
  sprinkle of smoked paprika."
  Price: €12.50
  IMAGE: avocado toast (center, large)
  BG: surface-container-lowest

ITEM_2 — Catalan Almond Tarta  [CHEF'S CHOICE]
  "A flourless masterpiece made with Marcona almonds, orange zest, and a hint of cinnamon.
  Traditionally served with a dollop of crème fraîche."
  Price: €6.50
  BG: primary (dark coral) — text white
  Badge: "Chef's Choice"
```

#### Section: newsletter-menu
```
TYPE: centered, no background shift
HEADLINE: "Join the Oasis" — primary color
SUBHEAD: "Get monthly brew guides, secret menu items, and invitations to our sunset
  rooftop cuppings."
INPUT: email
CTA: "Subscribe"
BG: surface (white)
```

---

### Page: /locations

#### Section: hero-locations
```
TYPE: full-bleed hero image with bottom text overlay
HEIGHT: 60vh
BADGE: "Our Flagship Store" — tertiary-fixed pill, on-tertiary-fixed text
HEADLINE: "Mingo Barcelona"
  — Playfair Display, white, 5xl–7xl, italic "Barcelona"
IMAGE: Café exterior — sage green awning, terracotta tiles, Barcelona sunlight
OVERLAY: gradient-to-top from on-surface/60 to transparent
```

#### Section: location-details
```
TYPE: 12-column split (5 info / 7 bento)
BG: surface-container-low

LEFT (5 cols):
  HEADLINE: "Visit Us in L'Eixample" — Noto Serif, primary
  
  ADDRESS:
    Icon: location_on (primary)
    "Carrer de Mallorca, 255"
    "08008 Barcelona, Spain"
  
  HOURS:
    Icon: schedule (primary)
    "Hours of Warmth"
    "Mon – Sun: 08:00 – 19:00"
  
  ARTISANAL_CARD:
    BG: surface-container-lowest, rounded-xl, ambient glow
    Title: "Artisanal Experience" — Noto Serif
    Body: "Nestled in the heart of Barcelona, our Carrer de Mallorca sanctuary features
      original 19th-century tilework and custom-built oak furniture. It's more than a café;
      it's a curated pause in your urban journey."
  
  ACTIONS:
    "Get Directions" — primary button, full width, directions icon
    Share icon — border-2 border-primary, square

RIGHT (7 cols — bento):
  MAP: Full width, 400px height, tiled map image, location_on icon overlay, primary tint
  IMAGE_1: Latte art close-up — h-48, rounded-xl
  IMAGE_2: Café interior — h-48, rounded-xl, -mt-8 (staggered)
```

#### Section: amenities
```
TYPE: 3-column icon grid
HEADLINE: "The Mingo Amenities" — Playfair Display, centered
BG: surface (white — tonal step from surface-container-low above)

CARDS (bg: surface-container, rounded-xl):
  1. Artisan Workspace
     Icon: wifi — in tertiary-fixed circle
     "Fiber-optic speed meets Mediterranean tranquility."
  
  2. Dog Friendly
     Icon: pets — in tertiary-fixed circle
     "Our outdoor terrace is open to all your companions."
  
  3. Local Pastries
     Icon: bakery_dining — in tertiary-fixed circle
     "Freshly delivered from Barcelona's finest bakeries."
```

---

### Page: /brew-guides (Brew Guides Archive)

```
TYPE: editorial article grid
HERO: Split — left text, right large V60 image (same hero pattern)
GRID: 3 columns, masonry — varying aspect ratios 1:1 and 4:5
ARTICLE_CARD:
  - Full-bleed image rounded-xl
  - Category pill (Espresso / Cold Brew / Technique)
  - Headline: Noto Serif
  - Meta: read time + difficulty
  - No borders, hover: ambient glow + slight scale(1.02)
```

---

### Pages: Legal (Spanish Law — Mandatory)

```
/aviso-legal:
  Company: Mingo Coffee Barcelona S.L.
  CIF: /* TODO */
  Address: Carrer de Mallorca, 255, 08008 Barcelona
  Email: /* TODO */
  
/privacidad:
  RGPD compliant
  Data controller: Mingo Coffee Barcelona S.L.
  Purpose: subscription management, order processing
  Rights: access, rectification, erasure, portability
  
/cookies:
  Cookie consent banner on first visit
  Categories: strictly necessary, analytics (Google Analytics)
  Opt-out mechanism
```

---

## Component Specifications

### Nav
```tsx
// Glassmorphism sticky nav
// bg: rgba(253,219,214,0.70) + blur(20px)
// Logo: Noto Serif italic, text-primary
// Active link: bold + border-b-2 border-tertiary-fixed
// CTA: bg-primary text-on-primary rounded-lg px-6 py-2
```

### HeroSplit
```tsx
// Reusable for all pages — variant prop
// Props: tag, headline, italic_word, subhead, cta1, cta2, image
// Layout: grid-cols-5 (3 text / 2 image) on desktop
// Image: bleeds off right edge, rounded-xl on left side only
// Tag: pill — tertiary-fixed bg, on-tertiary-fixed text, label-sm uppercase tracking-widest
```

### MenuItemRow
```tsx
// No borders — spacing-4 between items
// Name left, price right — on-surface / on-surface-variant
// Badge: pill, tiny, rounded-full — "Classic" / "Signature" variants
```

### NewsletterSection
```tsx
// Two variants: surface-container-low (light) or primary-container (coral)
// Input: surface-container-high bg, no border, rounded-md
// Focus: surface-container-lowest bg + outline primary-fixed-dim
// CTA: primary button
```

### Footer
```tsx
// bg: espresso (#1A0A08) — warm dark, not pure black
// Logo: white Noto Serif
// Tagline: outline-variant (#dcc1b8) text
// Links: outline-variant + underline decoration-tertiary-fixed
// Rounded top corners: rounded-t-[2rem]
```

---

## Build Order

```
1. tailwind.config.js — extend with all brand.md tokens
2. app/globals.css — CSS custom properties
3. fonts — next/font (Playfair Display + Noto Serif + Plus Jakarta Sans)
4. components/Nav.tsx
5. components/Footer.tsx
6. app/page.tsx — Homepage (hero + story + favorites + newsletter)
7. app/our-story/page.tsx
8. app/menu/page.tsx
9. app/locations/page.tsx
10. app/brew-guides/page.tsx
11. app/aviso-legal/page.tsx
12. app/privacidad/page.tsx
13. app/cookies/page.tsx
14. SEO meta tags — all pages
15. Mobile review at 390px
16. npm run build — zero errors
```

---

## Anti-Patterns for This Project

```
✗ Pure black — always use espresso (#1A0A08)
✗ Sharp corners — everything is rounded-lg or rounded-xl minimum
✗ Blue for links — use tertiary (#37675a) sage green
✗ Border lines for sections — use tonal background shifts
✗ Center-aligned hero — asymmetric editorial layout required (VARIANCE:7)
✗ Generic "quality coffee" copy — be specific, be Barcelona
✗ Drop shadow presets — ambient glow only (4–8% opacity, tinted)
✗ <hr> dividers — spacing and tonal tiers only
✗ Inline hex values in components — always var(--color-x) from brand.md
✗ Raw <img> tags — always next/image with Spanish alt text
```

---

## Media Assets Required

```
hero-home.jpg          — Latte art top-down OR café exterior warm light
hero-story.jpg         — V60 pour-over, dark cinematic background
hero-menu.jpg          — Latte art top-down, white surface
hero-locations.jpg     — Café exterior, sage green awning, terracotta entrance
story-barcelona.jpg    — Barcelona Eixample skyline or Modernisme architecture
story-machine.jpg      — Espresso machine (brass/copper preferred)
story-beans.jpg        — Coffee beans close-up, warm tones
story-pourover.jpg     — Pour-over or brew method close-up
menu-avocado.jpg       — Avocado toast, overhead
menu-tarta.jpg         — Almond tart, plated elegantly
guide-v60.jpg          — V60 drip, dramatic light
guide-coldbrew.jpg     — Iced coffee, side lit
guide-espresso.jpg     — Espresso machine detail
```

---

*BUILD.md · MU01-Mingo-Coffee · Vitrina Studio · Marzo 2026*
