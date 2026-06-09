# AbiSugarBliss — Design System Audit

> **Ground truth.** Every value in this document was read directly from source files. All values are verified against the live code — not inferred, not assumed. Where the existing `DESIGN-SYSTEM.md` at root is incomplete or incorrect, this document takes precedence.
>
> **Primary working directory:** `/Users/cdg/Documents/Code/abisugarbliss.com/src`

---

## Table of Contents

1. [Stack Reference](#1-stack-reference)
2. [Design System Audit Report](#2-design-system-audit-report)
   - 2.1 Typography Hierarchy
   - 2.2 Color System
   - 2.3 Spacing Rhythm & Container Widths
   - 2.4 Grid Systems
   - 2.5 Border Radius System
   - 2.6 Shadow System
   - 2.7 Border System
3. [Component Inventory](#3-component-inventory)
   - 3.1 Primitives
   - 3.2 Cards
   - 3.3 Lists
   - 3.4 Layout Components
   - 3.5 Page-Level Compound Components
4. [Responsive Audit](#4-responsive-audit)
5. [Motion Audit](#5-motion-audit)
6. [Reusable Pattern Library](#6-reusable-pattern-library)
7. [Discrepancies vs. Root DESIGN-SYSTEM.md](#7-discrepancies-vs-root-design-systemmd)

---

## 1. Stack Reference

| Layer | Technology | Source |
|---|---|---|
| Framework | Next.js 14 App Router | `package.json` |
| Styling | Tailwind CSS 3 + custom CSS | `globals.css`, `tailwind.config.js` |
| Animations | Pure CSS keyframes + dual IntersectionObserver | `globals.css`, `ScrollReveal.tsx`, `useScrollReveal.ts` |
| Fonts | Google Fonts (Great Vibes, Cormorant Garamond, DM Sans) | `globals.css` |
| Images | Unsplash CDN via `unsplashImage()` helper; local paths also supported | `ImageTile.tsx`, `lib/images.ts` |
| Language | TypeScript + React 18 | `package.json` |
| Motion library | framer-motion is **installed** (`package.json`) but **not imported anywhere** — pure CSS animation only | `package.json` |
| Image optimization | Next.js `<Image>` with sharp | `ImageTile.tsx` |

**Tailwind config** (`tailwind.config.js`): Tailwind scans `./src/app/**/*.{ts,tsx}` and `./src/components/**/*.{ts,tsx}` only. The theme has **no extensions** — no custom colors, no custom breakpoints. All design tokens live in `globals.css` CSS custom properties.

---

## 2. Design System Audit Report

### 2.1 Typography Hierarchy

#### Font Families

Three families, loaded via `@import url(...)` at top of `globals.css`:

| Role | Family | CSS Class | Weights Loaded |
|---|---|---|---|
| Display / Script | Great Vibes | `.font-script` | 400 only |
| Editorial / Serif | Cormorant Garamond | `.font-serif` | 300, 400, 600 + italic variants of each |
| UI / Body | DM Sans | `.font-sans` | 300, 400, 500 |

`body` defaults to `'DM Sans', sans-serif`. Class overrides apply per element.

---

#### Heading Levels — Exact Values from Source

**H1 — Hero title** (`Hero.tsx:31`)
```
font-family: 'Great Vibes'
font-size: clamp(64px, 12vw, 120px)
font-weight: 400
color: #fff
line-height: 1
text-shadow: 0 2px 28px rgba(201,150,106,.55)
margin: 0
```
Mobile override at `≤480px` (`globals.css:172`): `font-size: 54px !important; max-width: calc(100vw - 40px) !important`
Mobile override at `≤360px` (`globals.css:177`): `font-size: 50px !important`

**H2 — Section headings** — six distinct patterns observed:

| Pattern | Font | Size | Color | Section |
|---|---|---|---|---|
| Script heading on dark overlay | Great Vibes | `clamp(54px,9vw,84px)` | `#fff` + text-shadow `0 2px 24px rgba(201,150,106,.4)` | CTA (`CTA.tsx:21`) |
| Script heading on dark bg | Great Vibes | `clamp(46px,7vw,72px)` | `var(--gold)` | About (`About.tsx:23`) |
| Script heading on light bg | Great Vibes | `clamp(48px,7vw,68px)` | `var(--gold)` | Gallery (`Gallery.tsx:16`) |
| Mixed: serif line + script line | Cormorant `clamp(34px,4.5vw,50px)` + Great Vibes `clamp(40px,5.5vw,58px)` | serif: `var(--dark)`, script: `var(--gold)` | GiftBoxes (`GiftBoxes.tsx:35–40`) |
| Mixed: serif word + script word inline | Cormorant `clamp(38px,5.5vw,62px)` + Great Vibes `clamp(46px,6.5vw,74px)` | serif: `var(--dark)`, script: `var(--gold)` | Services (`Services.tsx:21–26`) |
| Italic serif on dark | Cormorant italic | `clamp(34px,5vw,54px)` | `#fff` | Portfolio (`Portfolio.tsx:14`) |
| Italic serif on light | Cormorant italic | `clamp(34px,5vw,54px)` | `var(--dark)` | Testimonials (`Testimonials.tsx:19`) |
| Serif on light (non-italic) | Cormorant | `clamp(36px,5vw,56px)` | `var(--dark)` | HowToOrder (`HowToOrder.tsx:20`) |
| Footer logo H2 | Great Vibes | `54px` fixed | `var(--gold)` | Footer (`Footer.tsx:17`) |

**H2 — PageHero variant** (`PageHero.tsx:38–47`):
```
// script=true (default)
font-family: 'Great Vibes'
font-size: clamp(52px, 8vw, 84px)
color: var(--gold)
line-height: 1

// script=false (FAQ page only)
font-family: 'Cormorant Garamond'
font-size: clamp(38px, 5.5vw, 62px)
font-style: italic
color: var(--gold)
```

**H2 — Inner page mini CTA sections** (consistent across About, Events, Gallery, FAQ pages):
```
font-family: 'Great Vibes'
font-size: clamp(40px–48px, 6vw, 60px–76px)
color: var(--gold)   [on dark bg] or #fff [on dark overlay]
line-height: 1
```

**H3 — Card headings** — four variants:

| Card | Font | Size | Color | Notes |
|---|---|---|---|---|
| TreatCard (`TreatCard.tsx:56`) | Cormorant Garamond | `22px` | `#fff` | `line-height: 1.15`, `text-shadow: 0 2px 12px rgba(0,0,0,.35)` |
| EventCard (`EventCard.tsx:24`) | Cormorant Garamond | `20px` | `#fff` | `margin: 0 0 8px` |
| StepCard (`StepCard.tsx:28`) | Cormorant Garamond | `24px` | `var(--dark)` | `margin: 0 0 14px` |
| TestimonialCard (`TestimonialCard.tsx:28`) | Cormorant Garamond (blockquote) | `18px` | `#3D2020` | `italic`, `line-height: 1.8`, rendered as `<blockquote>` not `<h3>` |

**H3 — Inner page cards** (About values cards, Events "What to Expect", FAQ articles):
```
font-family: 'Cormorant Garamond'
font-size: 22px (About, Events) or 20px (FAQ, with lineHeight: 1.3)
color: var(--dark)
margin: 0
```

---

#### Body Text

| Context | Weight | Size | Line Height | Color |
|---|---|---|---|---|
| Primary body copy | 300 | `16px` | `1.7` | `var(--text)` `#3D2020` or `rgba(255,255,255,.78)` on dark |
| Secondary body copy | 300 | `15px` | `1.7` | `var(--text)` or `rgba(255,255,255,.6)` |
| Card body (EventCard) | 300 | `13px` | `1.6` | `rgba(255,255,255,.55)`, italic |
| Card body (FAQ) | 300 | `14.5px` | `1.72` | `var(--text)` |
| CtaCard sub | 300 | `12.5px` | — | `rgba(255,255,255,.6)` |
| Notes / footnotes | 300 + italic | `12px`–`12.5px` | — | `var(--muted)` or `rgba(255,255,255,.45)` |
| Spanish secondary | 300 + italic | `14px` | — | `var(--muted)` on light / `rgba(255,255,255,.5)` on dark / `rgba(255,255,255,.3)` in footer |
| Footer copyright | 400 | `11px` | — | `rgba(255,255,255,.25)` |

---

#### Eyebrow Labels — `.asb-eyebrow` (`globals.css:25–29`, `index.tsx:40–44`)

```css
font-family: 'DM Sans', sans-serif;
font-weight: 500;
font-size: 11px;
text-transform: uppercase;
letter-spacing: 0.2em;
margin: 0;
```

Color applied inline via `<Eyebrow>` component:
- Light prop `false`: `#C9966A` (gold)
- Light prop `true`: `#E8C9A0` (gold-light)
- Muted variant (trust stats, timeline): `var(--muted)` `#9A7070`

---

#### Navigation Typography

**Desktop nav links** (`.asb-navlink`, `globals.css:128`):
```css
font-family: 'DM Sans', sans-serif;
font-size: 12px;
letter-spacing: .12em;
text-transform: uppercase;
color: var(--muted);
transition: color .3s ease;
/* hover */ color: var(--gold);
```

**Mobile nav links** (`MobileNavigation.tsx:30`): same class, `font-size: 14px` override

**Nav CTA button** (`Navigation.tsx:33`): `.asb-btn .asb-btn-outline` with `padding: "11px 26px"`, `fontSize: 12`

**Mobile CTA button** (`MobileNavigation.tsx:53`): `.asb-btn .asb-btn-filled` with `fontSize: 12`

---

#### Button Typography (`.asb-btn`, `globals.css:30–36`)

```css
font-family: 'DM Sans', sans-serif;
font-weight: 500;
font-size: 13px;
letter-spacing: 0.12em;
text-transform: uppercase;
padding: 15px 32px;
```

Sticky mobile CTA override (`StickyMobileCta.tsx:77`): `fontSize: 11, padding: "13px 20px"`

---

#### Taglines (italic serif)

| Location | Font | Size | Color |
|---|---|---|---|
| Hero (`Hero.tsx:52`) | Cormorant italic | `clamp(22px,3vw,30px)` | `rgba(255,255,255,.92)` |
| PageHero sub (`PageHero.tsx:49`) | Cormorant italic | `clamp(16px,2.2vw,20px)` | `rgba(255,255,255,.72)` |
| Footer (`Footer.tsx:20`) | Cormorant italic | `17px` | `rgba(255,255,255,.45)` |
| CTA / inner page closing serif | Cormorant italic | `17px`–`clamp(17px,2.4vw,20px)` | `rgba(255,255,255,.72–.82)` |
| Testimonials pull-quote (`Testimonials.tsx:41`) | Cormorant italic | `clamp(20px,2.8vw,26px)` | `var(--dark)` |

---

#### Marquee Text (`Marquee.tsx:6–11`)

```
font-family: 'DM Sans', sans-serif
text-transform: uppercase
letter-spacing: .15em
font-size: 12px
color: #fff
```

---

#### Hero Trust Badges (`Hero.tsx:96–113`) — *not in existing DESIGN-SYSTEM.md*

```
font-family: 'DM Sans', sans-serif
font-size: 11px
letter-spacing: .1em
text-transform: uppercase
color: rgba(255,255,255,.6)
border: 1px solid rgba(255,255,255,.22)
border-radius: 40px
padding: 6px 16px
```

Three labels: "500+ Orders", "5★ Rated", "Houston, TX". Appear below the button group at animation delay `1.55s`.

---

### 2.2 Color System

#### CSS Custom Properties (`:root`, `globals.css:7–11`)

```css
--bg:         #FDF0F0   /* warm blush — primary page background */
--bg-alt:     #FAF6F1   /* warm cream — alternate section background */
--dark:       #2B1A1A   /* deep espresso — dark section background & overlays */
--gold:       #C9966A   /* brand gold — primary accent */
--gold-light: #E8C9A0   /* lighter gold — dark background contexts */
--blush:      #F2C4C4   /* soft blush — radial glow decorators */
--blush-deep: #D9909A   /* deeper blush — defined but unused in current codebase */
--text:       #3D2020   /* body text on light */
--muted:      #9A7070   /* secondary/muted text */
```

#### Section Background Sequence

The homepage follows a strict light/dark/accent alternation. Actual order from `HomePage.tsx`:

| Order | Section | Component | Background |
|---|---|---|---|
| 1 | Hero | `Hero.tsx` | Full-bleed image + `linear-gradient(160deg, rgba(43,26,26,.52) 0%, rgba(43,26,26,.18) 55%, #FDF0F0 100%)` |
| 2 | Marquee | `Marquee.tsx` | `var(--gold)` `#C9966A` solid |
| 3 | Services | `Services.tsx` | `var(--bg)` `#FDF0F0` |
| 4 | About | `About.tsx` | `var(--dark)` `#2B1A1A` |
| 5 | GiftBoxes | `GiftBoxes.tsx` | `var(--bg-alt)` `#FAF6F1` |
| 6 | Portfolio | `Portfolio.tsx` | `var(--dark)` `#2B1A1A` |
| 7 | Testimonials | `Testimonials.tsx` | `var(--bg-alt)` `#FAF6F1` |
| 8 | HowToOrder | `HowToOrder.tsx` | `var(--bg)` `#FDF0F0` |
| 9 | Gallery | `Gallery.tsx` | `var(--bg)` `#FDF0F0` |
| 10 | CTA | `CTA.tsx` | Full-bleed image + `rgba(43,26,26,.74)` solid overlay |
| 11 | Footer | `Footer.tsx` | `var(--dark)` `#2B1A1A` |

> **Note:** The existing root `DESIGN-SYSTEM.md` lists Testimonials after HowToOrder. The actual code places Testimonials **before** HowToOrder.

#### Radial Glow Decorators (decorative `position: absolute; inset: 0; pointer-events: none`)

Every section uses at least one radial glow. Pattern:

- **Light sections**: `radial-gradient(ellipse at X% Y%, rgba(242,196,196,.3–.45) 0%, transparent 55–60%)`
- **Dark sections**: `radial-gradient(ellipse at X% Y%, rgba(242,196,196,.06–.12) 0%, transparent 45–55%)` or `radial-gradient(ellipse at X% Y%, rgba(201,150,106,.05–.08) 0%, transparent 50–65%)`

The blush color used in glows is always `rgba(242,196,196,...)` (= `--blush`). Gold glows use `rgba(201,150,106,...)` (= `--gold`).

#### Image Overlays

| Context | Overlay Value |
|---|---|
| Hero | `linear-gradient(160deg, rgba(43,26,26,.52) 0%, rgba(43,26,26,.18) 55%, #FDF0F0 100%)` |
| CTA section | `rgba(43,26,26,.74)` solid |
| TreatCard rest | `linear-gradient(to top, rgba(43,26,26,.78) 0%, rgba(43,26,26,.05) 55%, transparent 100%)` |
| TreatCard hover | `linear-gradient(to top, rgba(43,26,26,.88) 0%, rgba(43,26,26,.15) 60%, transparent 100%)` |

#### Seasonal Promo Banner (`Header.tsx:44–80`) — *not in existing DESIGN-SYSTEM.md*

Conditional banner above nav when `seasonalPromo.active === true`:
```
background: var(--dark)
border-bottom: 1px solid rgba(201,150,106,.18)
padding: 9px 24px
font: DM Sans 11px, uppercase, letter-spacing .1em
color: rgba(255,255,255,.72)
CTA link color: var(--gold-light)
```

---

### 2.3 Spacing Rhythm & Container Widths

#### Section Vertical Padding

| Section | Padding | Source |
|---|---|---|
| Hero | height: 100vh, minHeight: 640px | `Hero.tsx:118` |
| Marquee | `14px 0` | `Marquee.tsx:21` |
| Services | `100px 0` | `Services.tsx:8` |
| About | `92px 0` | `About.tsx:7` |
| GiftBoxes | `100px 0` | `GiftBoxes.tsx:12` |
| Portfolio | `100px 0` | `Portfolio.tsx:10` |
| Testimonials | `100px 0 80px` | `Testimonials.tsx:8` |
| HowToOrder | `100px 0 80px` | `HowToOrder.tsx:8` |
| Gallery | `100px 0` | `Gallery.tsx:8` |
| CTA | `110px 0` | `CTA.tsx:10` |
| Footer | `70px 0 36px` | `Footer.tsx:14` |
| PageHero (inner pages) | `140px 0 80px` | `PageHero.tsx:17` |
| Inner page light sections | `80px 0`–`100px 0` | varies by page |
| Inner page dark CTA endings | `80px 0` | consistent |

#### Container Max-Widths

| Context | Max Width | Source |
|---|---|---|
| Header, Services | `1280px` | `Header.tsx:82`, `Services.tsx:18` |
| Portfolio, GalleryPage | `1200px` | `Portfolio.tsx:12`, `GalleryPage.tsx:43` |
| GiftBoxes, Gallery, Testimonials | `1180px` | each component |
| HowToOrder, OrderPage steps | `1100px` | each component |
| CTA, ContactPage, OrderPage CTA | `1080px` | each component |
| AboutPage brand story | `1100px` | `AboutPage.tsx:71` |
| EventsPage event types | `1200px` | `EventsPage.tsx:65` |
| ContactPage hours section | `960px` | `ContactPage.tsx:88` |
| FaqPage | `1060px` | `FaqPage.tsx:35` |
| Footer | `900px` | `Footer.tsx:16` |
| PageHero, About section | `720px` | `PageHero.tsx:29`, `About.tsx:17` |
| Inner page dark CTA endings | `580px`–`600px` | varies |

All containers use `px-6` (24px) horizontal padding each side.

#### Component Internal Spacing

| Component | Internal Padding | Gap |
|---|---|---|
| StepCard | `38px 30px 34px` | — |
| TestimonialCard | `36px` (all sides) | `18px` (flex col) |
| EventCard | `30px 22px` | — |
| CtaCard | `36px 24px` | `10px` (flex col) |
| FAQ article cards | `32px 28px` | `12px` |
| About values cards | `38px 30px` | `16px` |
| Events "What to Expect" cards | `38px 30px` | `14px` |
| OrderPage "What to Include" card | `42px 36px` | `20px` |
| OrderPage timeline items | `24px 26px` | — |
| Contact info mini-cards | `22px 20px` | — |
| Contact FAQ teaser card | `42px 36px` | `18px` |
| SectionHead wrapper | — | `18px` |
| SectionHead margin-bottom | `54px` | — |
| Hero items (flex col) | — | `20px` |
| Hero button group | — | `16px` |
| Hero trust badges | — | `10px` |
| GiftBoxes two-col grid | — | `60px` |
| GiftBoxes feature list | — | `11px` |
| PillList | — | `14px` |
| Footer inner container | — | `16px` |
| Social circles | — | `14px` |

---

### 2.4 Grid Systems

#### Bento Grid — Services (`Services.tsx:29`)

```css
display: grid;
grid-template-columns: repeat(12, 1fr);
grid-template-rows: repeat(4, 200px);
gap: 12px;
```

CSS class: `.asb-bento`

Cell grid-areas (from `content.ts`):

| Card | grid-area | Description |
|---|---|---|
| Chocolate Covered Strawberries | `1 / 1 / 3 / 8` | Hero tile — rows 1–2, cols 1–7 |
| Chocolate Covered Pretzels | `1 / 8 / 2 / 13` | Row 1, cols 8–12 |
| Pretzel Sticks | `2 / 8 / 3 / 13` | Row 2, cols 8–12 |
| Cake Pops | `3 / 1 / 4 / 5` | Row 3, cols 1–4 |
| Candy Apples | `3 / 5 / 4 / 9` | Row 3, cols 5–8 |
| Chocolate Oreos | `3 / 9 / 4 / 13` | Row 3, cols 9–12 |
| Rice Krispies | `4 / 1 / 5 / 7` | Row 4, cols 1–6 |
| Custom Gift Boxes | `4 / 7 / 5 / 13` | Row 4, cols 7–12 |

#### Events Grid — Portfolio (`Portfolio.tsx:18`)

```css
display: grid;
grid-template-columns: repeat(4, 1fr);
gap: 16px;
```

CSS class: `.asb-events-grid`

#### Steps Grid — HowToOrder (`HowToOrder.tsx:23`)

```css
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 20px;
```

CSS class: `.asb-steps`

#### Testimonials Grid (`Testimonials.tsx:23`)

```css
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 22px;
```

CSS class: `.asb-testi`

#### CTA Cards Grid (`CTA.tsx:41`)

```css
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 18px;
```

CSS class: `.asb-cta-grid`

#### GiftBoxes Two-Column (`GiftBoxes.tsx:22`)

```css
display: grid;
grid-template-columns: 1fr 1fr;
gap: 60px;
align-items: center;
```

CSS class: `.asb-gift-grid`

#### Masonry Gallery (`globals.css:113`)

```css
columns: 3 260px;
column-gap: 10px;
```

CSS class: `.asb-masonry` — each tile: `break-inside: avoid; margin-bottom: 10px; border-radius: 12px`

#### Trust Stats (`Services.tsx:43`)

```css
display: grid;
grid-template-columns: repeat(3, 1fr);
border-top: 1px solid rgba(201,150,106,.2);
border-bottom: 1px solid rgba(201,150,106,.2);
padding: 32px 0;
margin-top: 64px;
```

CSS class: `.asb-trust-stats`

#### Split Grids — Inner Pages

Contact and Order pages use `.asb-split-grid` (2-col, 1fr 1fr):
- ContactPage hours section: `gap: 32px`, `maxWidth: 960px`
- OrderPage what-to-include/timeline: `gap: 36px`, `maxWidth: 1100px`

---

### 2.5 Border Radius System

| Radius | Usage |
|---|---|
| `40px` | All buttons (pill shape), PillList items, trust badge chips |
| `24px` | AboutPage brand story image wrapper |
| `20px` | StepCard, TestimonialCard, CtaCard, "What to Include" card, ContactPage FAQ teaser, Events "What to Expect" cards, About values cards |
| `18px` | EventCard, EventsPage treat showcase images |
| `16px` | TreatCard, GiftBoxes image frame, Contact info mini-cards, OrderPage timeline items |
| `12px` | Masonry tiles, GiftBoxes image frame outer (note: GiftBoxes uses 12px, AboutPage uses 24px) |
| `4px` | Skip link |
| `2px` | Hamburger bars |
| `50%` | Social circles, sticky CTA phone icon circle |
| `30px` | TreatCard badge |

---

### 2.6 Shadow System

| Context | Value | Source |
|---|---|---|
| Glass cards (StepCard, TestimonialCard, OrderPage card) | `0 8px 48px rgba(180,80,80,.07)` | `StepCard.tsx:23`, `TestimonialCard.tsx:21` |
| OrderPage timeline items (softer variant) | `0 4px 24px rgba(180,80,80,.05)` | `OrderPage.tsx:214` |
| Gold filled button (rest) | `0 8px 30px rgba(201,150,106,.35)` | `globals.css:39` |
| Gold filled button (hover) | `0 14px 44px rgba(201,150,106,.55)` | `globals.css:42` |
| Scrolled nav | `0 6px 30px rgba(180,80,80,.08)` | `globals.css:127` |
| Card lift hover (`.asb-card-lift`) | `0 20px 60px rgba(43,26,26,.1)` | `globals.css:143` |
| Masonry tile hover | `0 16px 48px rgba(43,26,26,.18)` | `globals.css:122` |
| EventCard hover | `0 12px 40px rgba(43,26,26,.14)` | `globals.css:136` |
| CtaCard hover | `0 12px 40px rgba(43,26,26,.12)` | `globals.css:139` |

---

### 2.7 Border System

| Context | Value |
|---|---|
| Glass cards on light bg | `1px solid rgba(201,150,106,.2)` |
| EventCard on dark bg | `1px solid rgba(201,150,106,.18)` |
| CtaCard | `1px solid rgba(255,255,255,.18)` |
| GiftBoxes image frame | `2px solid rgba(201,150,106,.3)` |
| PillList items | `1px solid rgba(201,150,106,.5)` |
| Button outline | `1.5px solid var(--gold)` |
| Button light | `1.5px solid rgba(255,255,255,.85)` |
| Masonry tile hover (outline) | `outline: 2.5px solid var(--gold); outline-offset: 3px` |
| Trust stats dividers | `1px solid rgba(201,150,106,.2)` |
| Hero trust badges | `1px solid rgba(255,255,255,.22)` |
| Seasonal promo banner bottom | `1px solid rgba(201,150,106,.18)` |
| Sticky mobile CTA top | `1px solid rgba(201,150,106,.22)` |
| Sticky mobile CTA phone circle | `1.5px solid rgba(201,150,106,.55)` |
| Social circles | `1px solid var(--gold)` |
| Contact info mini-cards | `1px solid rgba(201,150,106,.2)` |
| Contact info mini-cards (higher opacity) | `background: rgba(255,255,255,.7)` — note this is 70% not 65% |
| Seasonal banner | `border-bottom: 1px solid rgba(201,150,106,.18)` |

---

## 3. Component Inventory

### 3.1 Primitives

---

#### `GoldButton` — `src/components/ui/Button.tsx`

```tsx
<GoldButton filled? light? onClick? className?>
  {children}
</GoldButton>
```

Resolves to class: `asb-btn` + `asb-btn-filled` | `asb-btn-light` | `asb-btn-outline`

When `filled`, renders an `<span className="asb-btn-shine">` inside for the shimmer effect.

**Important:** `<a>` tags rendered with button classes are used directly in many sections (HowToOrder, Gallery, Testimonials, etc.) when navigation is needed. The `GoldButton` component is for `<button>` elements only.

---

#### `Ornament` — `src/components/ui/index.tsx`

```tsx
<Ornament glyph="◆" width={180} light? className? />
```

- Default glyph: `◆` (used in `index.tsx`)
- Override glyph: `✦` (used in SectionHead, TestimonialCard, Footer, PageHero)
- Default width: `180` in index.tsx; callers typically pass explicit widths
- Line: `height: 1px`, gradient from transparent → line color → transparent
- Light=false line: `rgba(201,150,106,0.55)` / glyph: `#C9966A`
- Light=true line: `rgba(232,201,160,0.55)` / glyph: `#E8C9A0`
- Glyph: `font-size: 13px; letter-spacing: 0.1em`
- Widths used across site: `220px` (Hero, Footer, PageHero), `200px` (SectionHead, CTA), `180px` (EventsPage), `160px` (AboutPage brand story), `140px` (ContactPage), `120px` (OrderPage two-panel), `70px` (TestimonialCard)

---

#### `Eyebrow` — `src/components/ui/index.tsx`

```tsx
<Eyebrow light? className?>
  {children}
</Eyebrow>
```

Renders `<p className="asb-eyebrow">` with inline color: `#C9966A` (light=false) or `#E8C9A0` (light=true).

All typography from `.asb-eyebrow` class: 11px, weight 500, uppercase, letter-spacing 0.2em.

---

#### `ImageTile` — `src/components/ui/ImageTile.tsx`

```tsx
<ImageTile
  id="unsplash-id-or-/local-path"
  label="Alt text + placeholder label"
  w={1000}           // default
  position="center"  // default objectPosition
  loading="lazy"     // default
  fetchPriority="auto"  // default
  className=""
  style={{}}
  imgClass=""
/>
```

State machine: `"loading"` → `"ok"` | `"error"` via `data-status` attribute

- `data-status="ok"`: image visible (`opacity: 1; transform: scale(1)`)
- `data-status="error"`: image hidden, placeholder shown
- Placeholder (`.asb-tile-ph`): hatched diagonal + radial blush + warm gradient background, centered `✦` glyph + label text
- Images from Unsplash: passed as bare ID string, resolved via `unsplashImage(id, w, quality=82)`
- Images from local: passed as path starting with `/`

---

#### `AnimateOnScroll` — `src/components/ui/Animation.tsx`

```tsx
<AnimateOnScroll as="div" className="" style={{}}>
  {children}
</AnimateOnScroll>
```

Polymorphic wrapper — adds `animate-on-scroll` class. Default element: `div`. Callers can pass `as="section"`, etc.

---

#### `SectionHead` — `src/components/ui/SectionHead.tsx`

```tsx
<SectionHead
  eyebrow="Text"
  light?
  sub="Optional subtitle"
  ornGlyph="✦"    // default
  headingId="id"  // for aria-labelledby
>
  {/* H2 content — caller responsible for font, size, color */}
</SectionHead>
```

Structure:
```
[Eyebrow]
[H2 — slot content]
[Ornament glyph=ornGlyph width=200]
[Optional sub paragraph]
```

Wrapper: `animate-on-scroll flex flex-col items-center text-center; gap: 18px; marginBottom: 54px`

---

#### `PageHero` — `src/components/ui/PageHero.tsx`

Used on all inner pages. Single-file component, not section-composed.

```tsx
<PageHero
  eyebrow="Text"
  title="Page Title"
  sub="Optional subtitle"
  script={true}  // default — use Great Vibes; false = Cormorant italic
/>
```

Layout:
```
background: var(--dark)
padding: 140px 0 80px
radial glow decorators (top-left, bottom-right)
maxWidth: 720px
gap: 16px
Eyebrow (light)
H1 — script or serif depending on prop
Ornament ✦ width=220 (light)
Optional italic serif sub
```

H1 on inner pages uses `var(--gold)` (not `#fff` like the homepage hero).

---

### 3.2 Cards

---

#### `TreatCard` — `src/components/ui/cards/TreatCard.tsx`

Full-bleed image card with absolute-positioned overlay and label.

```tsx
<TreatCard imageId="..." name="..." gridArea="..." delay="0s" />
```

| Property | Value |
|---|---|
| border-radius | `16px` |
| overflow | hidden |
| position | relative |
| Overlay class | `.treat-shade` — gradient from dark espresso to transparent |
| Badge (top-right) | `rgba(201,150,106,.92)` bg, `5px 11px` padding, `30px` radius, `9.5px` font, `weight 500`, white, `"✦ Custom Designs"` hardcoded |
| Name label | `position: absolute; left: 20px; bottom: 18px` — Cormorant 22px white `line-height: 1.15` text-shadow |
| Hover class | `.treat-card` → `scale(1.025)`, overlay deepens via `.treat-shade` |
| Scroll reveal | `.animate-on-scroll` + stagger `i * 0.07s` |

---

#### `EventCard` — `src/components/ui/cards/EventCard.tsx`

Glass card on dark background.

```tsx
<EventCard icon="👑" name="..." description="..." delay="0s" />
```

| Property | Value |
|---|---|
| background | `rgba(255,255,255,.05)` |
| border | `1px solid rgba(201,150,106,.18)` |
| backdrop-filter | `blur(10px)` |
| border-radius | `18px` |
| padding | `30px 22px` |
| Icon | emoji, `26px`, `marginBottom: 14` |
| H3 | Cormorant, `20px`, `#fff`, `margin: 0 0 8px` |
| Body | DM Sans weight 300, italic, `rgba(255,255,255,.55)`, `13px`, `lineHeight: 1.6` |
| Hover class | `.event-card` → `translateY(-5px)`, border → `rgba(201,150,106,.5)`, bg → `rgba(255,255,255,.08)` |
| Scroll reveal | `.animate-on-scroll` + stagger `i * 0.05s` |

---

#### `StepCard` — `src/components/ui/cards/StepCard.tsx`

Light glass card on blush background.

```tsx
<StepCard number="01" title="..." body="..." note="optional" delay="0s" />
```

| Property | Value |
|---|---|
| background | `rgba(255,255,255,.65)` |
| backdrop-filter | `blur(12px)` |
| border | `1px solid rgba(201,150,106,.2)` |
| border-radius | `20px` |
| padding | `38px 30px 34px` |
| box-shadow | `0 8px 48px rgba(180,80,80,.07)` |
| Decorative number | Cormorant, `84px`, `var(--gold)` at `opacity: 0.22`, `position: absolute; top: 6; right: 20; lineHeight: 1; weight: 600` |
| H3 | Cormorant, `24px`, `var(--dark)`, `margin: 0 0 14px` |
| Body | DM Sans weight 300, `var(--text)`, `15px`, `lineHeight: 1.7` |
| Note | DM Sans weight 300, italic, `var(--muted)`, `12.5px`, `marginTop: 12` |
| Hover classes | `.asb-card-lift` + `.animate-on-scroll` — stagger `i * 0.1s` |

---

#### `TestimonialCard` — `src/components/ui/cards/TestimonialCard.tsx`

Light glass card. Content in `<blockquote>` + `<cite>`.

```tsx
<TestimonialCard quote="..." name="..." event="..." delay="0s" />
```

| Property | Value |
|---|---|
| background | `rgba(255,255,255,.65)` |
| backdrop-filter | `blur(12px)` |
| border | `1px solid rgba(201,150,106,.2)` |
| border-radius | `20px` |
| padding | `36px` |
| gap (flex col) | `18px` |
| box-shadow | `0 8px 48px rgba(180,80,80,.07)` |
| Stars | `★★★★★`, `var(--gold)`, `15px`, `letterSpacing: .15em`, aria-label "Five star review" |
| Quote | `<blockquote>` Cormorant italic, `18px`, `#3D2020`, `lineHeight: 1.8`, `flex: 1` (pushes cite to bottom) |
| Ornament | `<Ornament glyph="✦" width={70} />` — narrow divider between quote and cite |
| Cite name | `<cite>` DM Sans weight 500, `var(--dark)`, `15px`, `display: block; fontStyle: normal` |
| Event label | DM Sans, `var(--gold)`, `12.5px`, `letterSpacing: .03em`, `margin: 3px 0 0` |
| Hover classes | `.asb-card-lift` + `.animate-on-scroll` — stagger `i * 0.1s` |

---

#### `CtaCard` — `src/components/ui/cards/CtaCard.tsx`

Dark glass clickable card. Renders as `<a>` tag.

```tsx
<CtaCard icon="📞" label="..." value="..." sub="..." href="..." gold? />
```

| Property | Value |
|---|---|
| background | `rgba(255,255,255,.08)` |
| backdrop-filter | `blur(14px)` |
| border | `1px solid rgba(255,255,255,.18)` |
| border-radius | `20px` |
| padding | `36px 24px` |
| gap (flex col) | `10px` |
| Items center, text center | — |
| Icon | `26px`, aria-hidden |
| Label | `.asb-eyebrow`, `var(--gold-light)` |
| Value | Cormorant, `22px`, `#fff` or `var(--gold-light)` if `gold` prop |
| Sub | DM Sans weight 300, `rgba(255,255,255,.6)`, `12.5px` |
| External link | `target="_blank" rel="noopener"` when `href.startsWith("http")` |
| Hover class | `.cta-card` → `translateY(-5px)`, border → `rgba(232,201,160,.6)`, bg → `rgba(255,255,255,.13)` |

---

### 3.3 Lists

---

#### `FeatureList` — `src/components/ui/lists/FeatureList.tsx`

```tsx
<FeatureList items={["Feature one", "Feature two"]} />
```

Renders `<ul>` with no list-style.

| Property | Value |
|---|---|
| Container | `listStyle: none; padding: 0; margin: 4px 0 0; display: flex; flexDirection: column; gap: 11px` |
| Bullet | `✦` in `var(--gold)`, `aria-hidden`, aligned to baseline |
| Item text | DM Sans weight 300 (via `.font-sans` + inline), `var(--text)`, `15px`, `display: flex; gap: 12; alignItems: baseline` |

---

#### `PillList` — `src/components/ui/lists/PillList.tsx`

```tsx
<PillList items={["Themed Designs", "Custom Colors"]} renderLabel?={(item) => `✦ ${item}`} />
```

| Property | Value |
|---|---|
| Container | `flex flex-wrap items-center justify-center; gap: 14px; marginTop: 8px` |
| Pill | `border: 1px solid rgba(201,150,106,.5); color: var(--gold-light); border-radius: 40px; padding: 9px 20px; fontSize: 11px; letterSpacing: .14em; textTransform: uppercase` |
| Default label | `✦ {item}` (renders `✦` before text) |

---

### 3.4 Layout Components

---

#### `Header` — `src/components/layout/Header.tsx`

```
position: fixed; top: 0; left: 0; right: 0; z-index: 50
class: asb-nav (+ scrolled when scrollY > 60)
padding: 22px 0 (rest) → 14px 0 (scrolled), transition .4s ease
```

Scrolled state: `background: rgba(253,240,240,.90); backdrop-filter: blur(16px); box-shadow: 0 6px 30px rgba(180,80,80,.08)`

Inner container: `maxWidth: 1280px; padding: 0 24px; flex; justify-between`

**Logo:**
- Homepage: `<button>` scrolls to top
- Other pages: `<a href="/">` navigates home
- Both: Great Vibes, `30px`, `var(--gold)`, `lineHeight: 1`, no border/bg

**Seasonal promo:** rendered above nav row when `seasonalPromo.active && !scrolled`

**Desktop nav** (hidden below `md` / 768px): `Navigation` component, links gap `34px`, CTA outline button `11px 26px` padding / `12px` font

**Mobile hamburger** (hidden above `md`): 3 `<span>` bars, `width: 24px; height: 2px; background: var(--gold); borderRadius: 2px; gap: 5px; padding: 6px`

**Mobile drawer:** `MobileNavigation` component

---

#### `MobileNavigation` — `src/components/layout/MobileNavigation.tsx`

```
class: mobile-drawer md:hidden (+ open)
background: rgba(253,240,240,.97); backdrop-filter: blur(16px)
max-height: 0 → 420px, transition .45s ease
```

Inner flex column: `gap: 22px; padding: 26px 0 34px`

Nav links: `.asb-navlink`, `fontSize: 14`

Additional items below links:
- Phone link: `var(--gold)`, `13px`, `letterSpacing: .06em`, phone emoji icon
- Order button: `.asb-btn .asb-btn-filled` at `fontSize: 12` (filled, not outline — different from desktop)

---

#### `Footer` — `src/components/layout/Footer.tsx`

```
background: var(--dark)
padding: 70px 0 36px
overflow: hidden
radial glow: ellipse at 8% 0%, rgba(242,196,196,.06), transparent 45%
maxWidth: 900px; centered; flex col; gap: 16px
```

Structure (top to bottom):
1. `<h2>` logo: Great Vibes, `54px`, `var(--gold)`, `lineHeight: 1`
2. Tagline: Cormorant italic, `17px`, `rgba(255,255,255,.45)`
3. Spanish tagline: DM Sans weight 300, `13px`, `rgba(255,255,255,.3)`
4. Social circles: `gap: 14px; marginTop: 6px`
   - Each: `40×40px; borderRadius: 50%; border: 1px solid var(--gold); color: var(--gold); fontSize: 10; letterSpacing: .05em`
   - Label: first 2 chars of platform name ("In", "Fa", "Ti")
   - Hover: `.social-circle` → bg `var(--gold)`, color `#fff`, border-color `var(--gold)`
5. Ornament: `glyph="✦" light width={220}; margin: 12px 0`
6. Footer nav: `flex flex-wrap; gap: 26px; DM Sans 12px uppercase .1em tracking; rgba(255,255,255,.45)` → `var(--gold)` on hover (inline event handlers)
7. Copyright: DM Sans, `11px`, `rgba(255,255,255,.25)`, `marginTop: 22`

---

#### `StickyMobileCta` — `src/components/layout/StickyMobileCta.tsx`

Appears on mobile (`display: flex` via `.sticky-mobile-cta` class at `≤768px`) after `scrollY > 320`. Hidden on `/contact` and `/order` routes.

```
position: fixed; bottom: 0; left: 0; right: 0; z-index: 40
background: rgba(43,26,26,.97); backdrop-filter: blur(16px)
border-top: 1px solid rgba(201,150,106,.22)
padding: 12px 20px
justify-content: space-between; gap: 10px
transform: translateY(0 or 100%); transition: .35s ease
```

Phone icon button: `38×38px` circle, `border: 1.5px solid rgba(201,150,106,.55)`, `fontSize: 16` emoji

Order CTA: `.asb-btn .asb-btn-filled` — `flex: 1; textAlign: center; fontSize: 11; padding: 13px 20px`

---

#### `Navigation` — `src/components/layout/Navigation.tsx`

Desktop-only (`hidden md:flex`). Renders links + outline CTA.

#### `ScrollReveal` — `src/components/ui/ScrollReveal.tsx`

Global layout-level IntersectionObserver:
- `threshold: 0.1`
- `rootMargin: "0px 0px -48px 0px"`
- Mounted in `layout.tsx` — runs on all pages

> **Important:** A second `useScrollReveal` hook (`src/hooks/useScrollReveal.ts`) is also used at the page level with slightly different thresholds (`threshold: 0.12`, `rootMargin: "0px 0px -8% 0px"`). Both are active simultaneously. The `once-only` unobserve-after-visible pattern prevents double-firing, but the first observer to fire wins. This dual-observer pattern is by design.

---

### 3.5 Page-Level Compound Components

All inner pages share the same shell: `Header → main → [PageHero] → sections → Footer` with `useScrollReveal()` at the top.

| Page | File | Special |
|---|---|---|
| Home | `HomePage.tsx` | Uses `useScrollReveal` hook (not layout ScrollReveal alone) |
| About | `AboutPage.tsx` | Defines `values` and `treatTypes` data inline |
| Contact | `ContactPage.tsx` | Info grid uses `.asb-split-grid`; reuses `orderCtaContent.cards` |
| Events | `EventsPage.tsx` | Reuses `eventServices` data; defines `whatToExpect` inline |
| FAQ | `FaqPage.tsx` | FAQ card uses `script={false}` PageHero |
| Gallery | `GalleryPage.tsx` | Extends `galleryImages` with 2 extra images |
| Order | `OrderPage.tsx` | Full ordering funnel; reuses `orderCtaContent.cards` |

---

## 4. Responsive Audit

### Breakpoints

Tailwind default breakpoints are used (no custom config). CSS media queries in `globals.css` only:

| Breakpoint | Trigger | Changes |
|---|---|---|
| `≤768px` (`md` Tailwind) | Desktop nav/CTA hides, hamburger appears | `.asb-masonry` → `columns: 2 150px` |
| `≤820px` | — | `.asb-bento` → `repeat(2,1fr)`, `grid-auto-rows: 180px`; first item spans `1 / -1 / span 2` |
| `≤900px` | — | `.asb-events-grid` → `repeat(2,1fr)`. `.asb-steps`, `.asb-testi`, `.asb-cta-grid`, `.asb-split-grid`, `.asb-gift-grid` → `1fr` |
| `≤560px` | — | `.asb-bento` → `1fr`. `.asb-events-grid` → `1fr` |
| `≤480px` | — | Hero title → `54px`. `.asb-hero-content` → `translateY(34px)`. `.asb-hero-actions` → `flex-direction: column; width: 100%`. Buttons → `width: min(100%, 260px)` |
| `≤640px` | — | `.asb-trust-stats` → `1fr`. Each stat: no right border, bottom border instead |
| `≤360px` | — | Hero title → `50px`. Text elements: `max-width: calc(100vw - 48px)`. Eyebrow: `lineHeight: 1.7` |

### Layout Collapses

| Layout | Desktop | Mobile |
|---|---|---|
| Bento | 12-col editorial | 2-col at ≤820px → 1-col at ≤560px |
| Events | 4-col | 2-col at ≤900px → 1-col at ≤560px |
| Steps / Testimonials / CTA | 3-col | 1-col at ≤900px |
| GiftBoxes | 2-col image + text | 1-col stacked at ≤900px |
| Masonry | 3+ cols (260px min) | 2 cols (150px min) at ≤768px |
| Trust stats | 3-col | 1-col at ≤640px |

### What Does NOT Change on Mobile

- Section vertical padding (`100px 0`) — never reduced via media queries
- `px-6` (24px) horizontal padding — maintained at all sizes
- Font sizes — use `clamp()` for fluid scaling (only overridden at `≤480px` and `≤360px` for the hero title)
- All animations — active on all screen sizes (only suppressed by `prefers-reduced-motion`)
- `sticky-mobile-cta` — appears (`display: flex`) at `≤768px`; adds `padding-bottom: 68px` to `body`

### Sticky Mobile CTA Bar

- Appears at `≤768px`, `display: flex`
- Adds `body { padding-bottom: 68px }` to prevent content hiding behind bar
- Visibility toggled via `transform: translateY(100%)` → `translateY(0)` at `scrollY > 320`
- Hidden on `/contact` and `/order` routes

### `prefers-reduced-motion`

All CSS animations and transitions suppressed to `0.01ms`:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: .01ms !important;
  }
}
```

---

## 5. Motion Audit

All animations are CSS-only. framer-motion is installed but not used.

### Keyframe Definitions (`globals.css:93–100`)

```css
@keyframes fadeUp        { from { opacity:0; transform:translateY(30px) }  to { opacity:1; transform:translateY(0) } }
@keyframes fadeIn        { from { opacity:0 }                               to { opacity:1 } }
@keyframes slowZoom      { from { transform:scale(1) }                      to { transform:scale(1.07) } }
@keyframes floatGlow     { 0%,100% { transform:translateY(0); opacity:.85 } 50% { transform:translateY(-7px); opacity:1 } }
@keyframes marqueeScroll { from { transform:translateX(0) }                 to { transform:translateX(-50%) } }
@keyframes shimmer       { 0% { background-position:-120% center }          100% { background-position:220% center } }
@keyframes pulseOrn      { 0%,100% { opacity:.55; transform:scale(1) }      50% { opacity:1; transform:scale(1.12) } }
@keyframes bounceDown    { 0%,100% { transform:translateY(0); opacity:.6 }  50% { transform:translateY(8px); opacity:1 } }
```

### Hero Entrance Stagger

Eight items staggered via `.fade-up` class + `animationDelay` prop. Each item wrapped in its own `<div className="fade-up" style={{ animationDelay: it.d }}>`.

| # | Delay | Element |
|---|---|---|
| 1 | `0.1s` | `✦` pulse ornament (`.pulse-orn`) |
| 2 | `0.3s` | Eyebrow "Houston, TX · Custom Handcrafted Treats" |
| 3 | `0.5s` | H1 "AbiSugarBliss" |
| 4 | `0.7s` | `<Ornament glyph="◆" light width={220} />` |
| 5 | `0.9s` | Tagline "Pure Bliss in Every Bite" |
| 6 | `1.1s` | Body copy paragraph |
| 7 | `1.35s` | Button group (Ver Nuestros Treats + Order Now) |
| 8 | `1.55s` | Trust badges (500+ Orders, 5★ Rated, Houston, TX) |

Scroll arrow is separate: `.bounce-down .fade-up` + `animationDelay: "1.75s"`, `position: absolute; bottom: 30px`

### Persistent (Loop) Animations

| CSS Class | Keyframe | Duration | Applied To |
|---|---|---|---|
| `.hero-zoom` | `slowZoom` | `14s ease-in-out infinite alternate` | Hero background image wrapper |
| `.float-glow` | `floatGlow` | `3s ease-in-out infinite` | Gold `✦` ornament in About, CTA sections |
| `.pulse-orn` | `pulseOrn` | `2.6s ease-in-out infinite` | Hero `✦` sparkle at top of stack |
| `.bounce-down` | `bounceDown` | `1.8s ease-in-out infinite` | Hero scroll arrow indicator |
| `.marquee-track` | `marqueeScroll` | `28s linear infinite` | Marquee text track (text duplicated for seamless loop) |

**Marquee technique:** `.marquee-track` contains the text string twice. `translateX(-50%)` completes one loop — since the content is duplicated, the position resets invisibly.

### Scroll-Triggered Reveal

**CSS state classes:**
```css
.animate-on-scroll {
  opacity: 0;
  transform: translateY(22px);
  transition: opacity .75s cubic-bezier(0.16,1,0.3,1), transform .75s cubic-bezier(0.16,1,0.3,1);
  will-change: transform, opacity;
}
.animate-on-scroll.is-visible { opacity: 1; transform: translateY(0); }
```

**Two IntersectionObserver instances:**

1. `ScrollReveal` component (`src/components/ui/ScrollReveal.tsx`) — mounted in `layout.tsx`:
   - threshold: `0.1`
   - rootMargin: `"0px 0px -48px 0px"`

2. `useScrollReveal` hook (`src/hooks/useScrollReveal.ts`) — called in each page:
   - threshold: `0.12`
   - rootMargin: `"0px 0px -8% 0px"`
   - Falls back to `.is-visible` immediately if `IntersectionObserver` unavailable

Both use unobserve-after-visible, so elements reveal once only.

**Card stagger delays:**

| Grid | Delay per item |
|---|---|
| TreatCard (bento) | `i * 0.07s` |
| EventCard | `i * 0.05s` |
| StepCard | `i * 0.1s` |
| TestimonialCard | `i * 0.1s` |
| About values cards | `i * 0.1s` |
| Events "What to Expect" | `i * 0.1s` |
| FAQ cards | `(i % 4) * 0.08s` |

### Hover Transitions

All hover states use CSS transitions defined in `globals.css`. **No JavaScript involved in hover effects.**

**Timing functions used:**

| Easing | Where |
|---|---|
| `cubic-bezier(0.16,1,0.3,1)` | Card scale/lift, button translate (spring-like) |
| `.3s ease` | Nav link color, button fill color, social circle |
| `.35s ease` | Button base transition, sticky CTA slide |
| `.4s ease` | Nav scroll transition, event/cta card hover, masonry tile outline |
| `.45s ease` | Mobile drawer open/close |
| `.5s cubic-bezier(0.16,1,0.3,1)` | TreatCard scale |
| `.95s cubic-bezier(0.16,1,0.3,1)` | ImageTile fade-in (opacity + scale from 1.04→1) |

**Full hover behavior table:**

| Element | CSS Class | Effect | Duration |
|---|---|---|---|
| Filled button | `.asb-btn-filled:hover` | `translateY(-3px)` + heavier shadow + shimmer plays | `.35s cubic-bezier(0.16,1,0.3,1)` |
| Outline button | `.asb-btn-outline:hover` | Fills gold, color `#fff`, `translateY(-3px)` | `.3s ease` |
| Light button | `.asb-btn-light:hover` | bg `#fff`, color `var(--gold)`, `translateY(-3px)` | `.3s ease` |
| Nav link | `.asb-navlink:hover` | `var(--muted)` → `var(--gold)` | `color .3s ease` |
| TreatCard | `.treat-card:hover` | `scale(1.025)`, overlay deepens | `.5s cubic-bezier(0.16,1,0.3,1)` |
| EventCard | `.event-card:hover` | `translateY(-5px)`, border/bg lighten | `.4s cubic-bezier(0.16,1,0.3,1)` |
| CtaCard | `.cta-card:hover` | `translateY(-5px)`, border/bg lighten | `.4s cubic-bezier(0.16,1,0.3,1)` |
| StepCard + TestimonialCard | `.asb-card-lift:hover` | `translateY(-5px)`, `0 20px 60px rgba(43,26,26,.1)` shadow | `.4s cubic-bezier(0.16,1,0.3,1)` |
| Masonry tile | `.asb-masonry .asb-tile:hover` | gold outline appears, img `scale(1.06)`, depth shadow | `outline .4s ease, box-shadow .4s ease` |
| Social circle | `.social-circle:hover` | bg `var(--gold)`, color `#fff`, border `var(--gold)` | `.3s ease` |
| Footer links | inline event handlers | `rgba(255,255,255,.45)` → `var(--gold)` | `color .3s` |

**Shimmer animation** (filled button on hover):
- `.asb-btn-shine` pseudo-element: `position: absolute; inset: 0`
- Background: `linear-gradient(110deg, transparent 25%, rgba(255,255,255,.5) 50%, transparent 75%)`
- `background-size: 200% 100%; opacity: 0`
- On hover: `opacity: 1` + `shimmer 1s cubic-bezier(0.4,0,0.2,1) forwards`
- Shimmer moves background-position from `-120% center` → `220% center`

---

## 6. Reusable Pattern Library

### Pattern 1 — Standard Light Section

```tsx
<section style={{ background: "var(--bg)", padding: "100px 0", position: "relative" }}>
  <div style={{
    position: "absolute", inset: 0,
    background: "radial-gradient(ellipse at X% Y%, rgba(242,196,196,.35–.45) 0%, transparent 55–60%)",
    pointerEvents: "none"
  }} />
  <div className="mx-auto px-6" style={{ maxWidth: [1100–1280], position: "relative" }}>
    <SectionHead eyebrow="..." headingId="...">
      <span className="font-serif" style={{ fontSize: "clamp(34px,5vw,54px)", color: "var(--dark)" }}>
        Heading Text
      </span>
    </SectionHead>
    {/* content */}
  </div>
</section>
```

Background token: `var(--bg)` `#FDF0F0` — used by Services, HowToOrder, Gallery, and most inner page sections.

---

### Pattern 2 — Standard Dark Section

```tsx
<section style={{ background: "var(--dark)", padding: "100px 0", position: "relative", overflow: "hidden" }}>
  <div style={{
    position: "absolute", inset: 0,
    background: "radial-gradient(ellipse at X% Y%, rgba(242,196,196,.07–.12) 0%, transparent 45–55%)"
  }} />
  <div className="mx-auto px-6" style={{ maxWidth: [1100–1280], position: "relative" }}>
    <SectionHead eyebrow="..." light headingId="...">
      <span className="font-serif" style={{ fontStyle: "italic", color: "#fff", fontSize: "clamp(34px,5vw,54px)" }}>
        Heading Text
      </span>
    </SectionHead>
    {/* content */}
  </div>
</section>
```

Background token: `var(--dark)` `#2B1A1A` — used by About, Portfolio, Footer, and inner page CTA endings.

---

### Pattern 3 — Alternate Light Section

```tsx
<section style={{ background: "var(--bg-alt)", padding: "100px 0", position: "relative", overflow: "hidden" }}>
```

Background token: `var(--bg-alt)` `#FAF6F1` — used by GiftBoxes, Testimonials, and About page "What Makes Us Different" section.

---

### Pattern 4 — Mini Dark CTA Ending (inner pages)

Consistent pattern across About, Events, FAQ, Gallery page endings:

```tsx
<section style={{ background: "var(--dark)", padding: "80px 0", position: "relative", overflow: "hidden" }}>
  <div style={{
    position: "absolute", inset: 0,
    background: "radial-gradient(ellipse at 50% 50%, rgba(201,150,106,.07) 0%, transparent 65%)"
  }} />
  <AnimateOnScroll
    className="mx-auto px-6 flex flex-col items-center text-center"
    style={{ maxWidth: 580–600, position: "relative", gap: 16 }}
  >
    <h2 className="font-script" style={{ color: "var(--gold)", fontSize: "clamp(40–48px,6vw,60–76px)", margin: 0, lineHeight: 1 }}>
      Heading
    </h2>
    <p className="font-serif" style={{ fontStyle: "italic", color: "rgba(255,255,255,.72)", fontSize: 17, maxWidth: 420–460, margin: 0, lineHeight: 1.65 }}>
      Subtitle
    </p>
    <div className="flex flex-wrap items-center justify-center" style={{ gap: 14, marginTop: 8 }}>
      <a href="/contact" className="asb-btn asb-btn-filled" style={{ textDecoration: "none" }}>
        <span className="asb-btn-shine" aria-hidden="true" />
        <span style={{ position: "relative", zIndex: 1 }}>CTA Label →</span>
      </a>
      <a href="/order" className="asb-btn asb-btn-light" style={{ textDecoration: "none" }}>
        Secondary
      </a>
    </div>
  </AnimateOnScroll>
</section>
```

---

### Pattern 5 — Glass Card (Light Background)

Standard glass morphism card used in Steps, About values, FAQ, Events "What to Expect", Order panels:

```tsx
<article
  className="animate-on-scroll"
  style={{
    background: "rgba(255,255,255,.65)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(201,150,106,.2)",
    borderRadius: 20,
    padding: "38px 30px",  // standard; may vary 32–42px per context
    boxShadow: "0 8px 48px rgba(180,80,80,.07)",
    transitionDelay: `${i * 0.1}s`,
  }}
>
```

Hover: add `.asb-card-lift` class for `translateY(-5px)` lift.

---

### Pattern 6 — Glass Card (Dark Background)

For EventCard and similar on dark sections:

```tsx
<article
  className="event-card animate-on-scroll"
  style={{
    background: "rgba(255,255,255,.05)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(201,150,106,.18)",
    borderRadius: 18,
    padding: "30px 22px",
    transitionDelay: `${i * 0.05}s`,
  }}
>
```

---

### Pattern 7 — SectionHead Heading Types

**Type A — Script + Serif mixed inline (brand sections):**
```tsx
<SectionHead eyebrow="..." headingId="...">
  <span className="font-serif" style={{ fontSize: "clamp(38px,5.5vw,62px)", color: "var(--dark)" }}>
    Our Signature
  </span>{" "}
  <span className="font-script" style={{ fontSize: "clamp(46px,6.5vw,74px)", color: "var(--gold)" }}>
    Treats
  </span>
</SectionHead>
```

**Type B — Script + Serif stacked (GiftBoxes):**
```tsx
<h2 style={{ margin: 0, lineHeight: 1.05 }}>
  <span className="font-serif" style={{ fontSize: "clamp(34px,4.5vw,50px)", color: "var(--dark)" }}>
    Party Packs &
  </span><br />
  <span className="font-script" style={{ fontSize: "clamp(40px,5.5vw,58px)", color: "var(--gold)" }}>
    Gift Boxes
  </span>
</h2>
```

**Type C — Italic serif only (editorial sections):**
```tsx
<SectionHead eyebrow="..." light headingId="...">
  <span className="font-serif" style={{ fontStyle: "italic", color: "#fff", fontSize: "clamp(34px,5vw,54px)" }}>
    We Treat Every Occasion
  </span>
</SectionHead>
```

**Type D — Script only (gallery, about, CTA):**
```tsx
<SectionHead eyebrow="..." headingId="...">
  <span className="font-script" style={{ fontSize: "clamp(48px,7vw,68px)", color: "var(--gold)" }}>
    Sweet Moments
  </span>
</SectionHead>
```

---

### Pattern 8 — Button as Anchor (for navigation CTAs)

When a button must navigate (not `onClick`):
```tsx
<a href="/contact" className="asb-btn asb-btn-filled" style={{ textDecoration: "none" }}>
  <span className="asb-btn-shine" aria-hidden="true" />
  <span style={{ position: "relative", zIndex: 1 }}>Label →</span>
</a>
```

Note: The `<span>` wrapper with `zIndex: 1` is required for the shimmer overlay to work correctly on filled buttons. Outline and light variants do not need the inner span.

---

### Pattern 9 — Trust Stats Bar

Below the bento grid in Services:

```tsx
<div className="animate-on-scroll asb-trust-stats" style={{
  marginTop: 64,
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  borderTop: "1px solid rgba(201,150,106,.2)",
  borderBottom: "1px solid rgba(201,150,106,.2)",
  padding: "32px 0",
}}>
  {stats.map((stat, i) => (
    <div className="flex flex-col items-center text-center" style={{
      borderRight: i < stats.length - 1 ? "1px solid rgba(201,150,106,.2)" : "none",
      padding: "0 20px",
      gap: 8,
    }}>
      <span className="font-serif" style={{ fontSize: "clamp(28px,4vw,42px)", color: "var(--gold)", lineHeight: 1 }}>
        {stat.value}
      </span>
      <span className="asb-eyebrow" style={{ color: "var(--muted)" }}>
        {stat.label}
      </span>
    </div>
  ))}
</div>
```

---

### Pattern 10 — Bilingual Content

The consistent bilingual pattern throughout:

```tsx
{/* English primary */}
<p className="font-sans" style={{ fontWeight: 300, color: "var(--text)", fontSize: 16, lineHeight: 1.7, margin: 0 }}>
  English copy here.
</p>

{/* Spanish secondary */}
<p className="font-sans" style={{ fontWeight: 300, fontStyle: "italic", color: "var(--muted)", fontSize: 14, margin: 0 }}>
  Spanish copy here.
</p>
```

On dark backgrounds:
- English: `rgba(255,255,255,.78)`
- Spanish: `rgba(255,255,255,.5)`

In footer:
- Spanish: `rgba(255,255,255,.3)`

---

## 7. Discrepancies vs. Root DESIGN-SYSTEM.md

The root `DESIGN-SYSTEM.md` was written at build time and is generally accurate but contains the following errors or omissions. This audit document takes precedence.

### Errors (wrong values in root doc)

| Issue | Root DESIGN-SYSTEM.md says | Actual code |
|---|---|---|
| **Homepage section order** | Testimonials after HowToOrder | `HomePage.tsx` order: Testimonials **before** HowToOrder |
| **Filled button hover shadow** | `0 12px 40px rgba(201,150,106,.5)` | `globals.css:42`: `0 14px 44px rgba(201,150,106,.55)` |
| **Button hover Y translate** | `translateY(-2px)` | `globals.css:42,52,57`: `translateY(-3px)` |
| **Section 5 scroll reveal** | threshold 0.12, rootMargin `-8%` | Two observers exist. `ScrollReveal.tsx` uses `0.1` and `-48px`. `useScrollReveal.ts` uses `0.12` and `-8%`. Both active. |
| **About section padding** listed as `100px` in spacing table | — | `About.tsx:7`: `92px 0` |
| **Testimonials section** listed in table with `100px 0` | — | `Testimonials.tsx:8`: `100px 0 80px` |
| **HowToOrder section** listed with `100px 0` | — | `HowToOrder.tsx:8`: `100px 0 80px` |
| **Masonry hover image scale** | `scale(1.03)` | `globals.css:123`: `scale(1.06)` |
| **Ornament default glyph** | docs say `◆` for SectionHead | `SectionHead.tsx:12`: default is `✦` (ornGlyph param defaults to `✦`) |

### Omissions (not in root doc)

| Missing Element | Location |
|---|---|
| Hero trust badges (500+ Orders, 5★ Rated, Houston, TX) | `Hero.tsx:94–113` |
| Seasonal promo banner in header | `Header.tsx:44–80` |
| `StickyMobileCta` component detail | `StickyMobileCta.tsx` |
| `PageHero` component | `PageHero.tsx` — used on all 6 inner pages |
| All inner page layouts | `AboutPage`, `ContactPage`, `EventsPage`, `FaqPage`, `GalleryPage`, `OrderPage` |
| `AnimateOnScroll` polymorphic component | `Animation.tsx` |
| Dual scroll reveal systems | `ScrollReveal.tsx` + `useScrollReveal.ts` |
| FAQ article card variants (different padding/font-size) | `FaqPage.tsx:52–87` |
| Contact info mini-cards (70% opacity bg, 16px radius) | `ContactPage.tsx:119–133` |
| OrderPage timeline item cards (softer shadow, 16px radius) | `OrderPage.tsx:200–245` |
| `framer-motion` installed but unused | `package.json` |
| Inner page CTA button pattern (filled in mobile nav, outline in desktop) | `MobileNavigation.tsx` vs `Navigation.tsx` |
| `asb-split-grid` class usage | `ContactPage.tsx`, `OrderPage.tsx` |

---

*Audit completed: all values verified by reading source files directly.*
