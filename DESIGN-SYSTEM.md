# AbiSugarBliss — Design System

> **Authority:** This document describes the existing website as-built. It is the ground truth for all future phases. Do not deviate from these specifications unless the design is intentionally being updated.

---

## 1. Typography Hierarchy

### Font Families

Three fonts are loaded from Google Fonts in `globals.css`:

| Role | Family | CSS Class | Weights |
|---|---|---|---|
| Display / Script | Great Vibes | `.font-script` | 400 (only weight) |
| Editorial / Serif | Cormorant Garamond | `.font-serif` | 300, 400, 600 + italic variants |
| UI / Body | DM Sans | `.font-sans` | 300, 400, 500 |

The `body` default is DM Sans. The font classes override inline.

---

### H1 — Hero Title

- Font: `Great Vibes` (script)
- Size: `clamp(64px, 12vw, 120px)` — fluid, never smaller than 64px, caps at 120px
- Weight: 400 (only available)
- Color: `#fff`
- Line height: `1`
- Text shadow: `0 2px 28px rgba(201,150,106,.55)`
- Mobile override at `≤360px`: forced to `58px`

### H2 — Section Headings

H2s appear in three patterns, often mixed on a single heading:

**Pattern A — Script (brand emphasis)**
- Font: `Great Vibes`
- Sizes: `clamp(46px, 6.5vw, 74px)` (Services), `clamp(46px, 7vw, 72px)` (About), `clamp(48px, 7vw, 68px)` (Gallery), `clamp(54px, 9vw, 84px)` (CTA), `54px` fixed (Footer)
- Color: `var(--gold)` on light backgrounds; `#fff` on dark backgrounds with overlay

**Pattern B — Serif (descriptive)**
- Font: `Cormorant Garamond`
- Sizes: `clamp(34px, 4.5vw, 50px)` (GiftBoxes), `clamp(36px, 5vw, 56px)` (HowToOrder), `clamp(34px, 5vw, 54px)` (Testimonials, Portfolio), `clamp(38px, 5.5vw, 62px)` (Services)
- Weight: inherits (typically 400)
- Style: italic on Portfolio ("We Treat Every Occasion"), italic on Testimonials ("What Our Clients Say")
- Color: `var(--dark)` on light backgrounds; `#fff` on dark backgrounds

**Pattern C — Mixed (one word serif + one word script)**
- Seen in Services: serif "Our Signature" + script "Treats"
- Seen in GiftBoxes: serif "Party Packs &" (line 1) + script "Gift Boxes" (line 2)
- The script word is always `var(--gold)`, the serif word is `var(--dark)`

### H3 — Card Headings

- Font: `Cormorant Garamond`
- Size: `24px` (StepCard), `22px` (TreatCard, TestimonialCard — though TestimonialCard uses a `<blockquote>` at `18px`), `20px` (EventCard)
- Weight: 400
- Color: `#fff` on image/dark cards; `var(--dark)` on light glass cards
- Text shadow on TreatCard: `0 2px 12px rgba(0,0,0,.35)`
- Line height: `1.15` (TreatCard)

### Hero Tagline (italic serif, between H1 and body copy)

- Font: `Cormorant Garamond`, italic
- Size: `clamp(22px, 3vw, 30px)` (hero), `17px` fixed (footer)
- Color: `rgba(255,255,255,.92)` (hero), `rgba(255,255,255,.45)` (footer)

### Body Text

- Font: `DM Sans`, weight: 300
- Size: `16px` (primary body), `15px` (secondary), `14px` (supplementary/Spanish), `13px` (card sub-copy, EventCard)
- Line height: `1.7` (primary), `1.75` (GiftBoxes), `1.6` (EventCard, About tagline)
- Color: `var(--text)` (#3D2020) on light backgrounds; `rgba(255,255,255,.X)` on dark

### Eyebrow Labels

Defined as `.asb-eyebrow` in `globals.css`:
- Font: `DM Sans`, weight: 500
- Size: `11px`
- Transform: `uppercase`
- Letter spacing: `0.2em`
- Color: `var(--gold)` (#C9966A) on light backgrounds; `#E8C9A0` (gold-light) on dark backgrounds
- Margin: `0`

Examples: "Lo Que Hacemos · What We Make", "Celebraciones · Celebrations", "@abisugarbliss", "Kind Words · Lo Que Dicen"

### Spanish Secondary Text

- Appears as a tertiary line beneath English copy
- Font: `DM Sans`, weight: 300, italic
- Size: `14px`
- Color: `var(--muted)` (#9A7070) on light; `rgba(255,255,255,.5)` on dark; `rgba(255,255,255,.3)` in footer

### Navigation Links

- Font: `DM Sans`, weight: 400 (`.asb-navlink`)
- Size: `12px` desktop, `14px` mobile drawer
- Transform: `uppercase`
- Letter spacing: `.12em`
- Color: `var(--muted)` → `var(--gold)` on hover
- Transition: `color .3s ease`

### Button Text

- Font: `DM Sans`, weight: 500
- Size: `13px` (standard), `12px` (nav CTA)
- Transform: `uppercase`
- Letter spacing: `0.12em`

### Marquee Text

- Font: `DM Sans`
- Size: `12px`
- Transform: `uppercase`
- Letter spacing: `.15em`
- Color: `#fff`

### Testimonial Stars

- Text: `★★★★★`
- Size: `15px`
- Letter spacing: `.15em`
- Color: `var(--gold)`

### Footer Copyright

- Font: `DM Sans`
- Size: `11px`
- Color: `rgba(255,255,255,.25)`

---

## 2. Spacing System

### Section Padding (vertical rhythm)

| Section | Padding |
|---|---|
| Services | `100px 0` |
| About | `92px 0` |
| GiftBoxes | `100px 0` |
| Portfolio | `100px 0` |
| HowToOrder | `100px 0` |
| Gallery | `100px 0` |
| Testimonials | `100px 0` |
| CTA | `110px 0` |
| Footer | `70px 0 36px` |
| Marquee | `14px 0` |
| Hero | Full viewport height (`100vh`, min `640px`) |

**Rule:** All content sections use `100px 0`. Accent sections (CTA at 110px, Footer at 70px top) are intentional exceptions.

### Container Max-Widths

| Context | Max Width |
|---|---|
| Header / Services | `1280px` |
| Portfolio | `1200px` |
| GiftBoxes / Gallery / Testimonials | `1180px` |
| HowToOrder | `1100px` |
| CTA | `1080px` |
| Footer | `900px` |
| About | `720px` (centered column) |

All containers use `px-6` (24px) horizontal padding on each side.

### Component Spacing

| Component | Gap / Spacing |
|---|---|
| SectionHead margin-bottom | `54px` |
| SectionHead internal gap | `18px` |
| Hero items (flex column) | `20px` |
| Hero button group | `16px` |
| StepCard internal padding | `38px 30px 34px` |
| TestimonialCard internal padding | `36px` |
| EventCard internal padding | `30px 22px` |
| CtaCard internal padding | `36px 24px` |
| GiftBoxes two-column gap | `60px` |
| GiftBoxes feature list gap | `11px` |
| PillList gap | `14px` |

### Grid Spacing

| Grid | Columns | Gap |
|---|---|---|
| Bento (Services) | 12-col CSS grid | `12px` |
| Events (Portfolio) | 4-col | `16px` |
| Steps (HowToOrder) | 3-col | `20px` |
| Testimonials | 3-col | `22px` |
| CTA cards | 3-col | `18px` |
| GiftBoxes | 2-col | `60px` |
| Masonry (Gallery) | `columns: 3 260px` | `10px` column-gap, `10px` margin-bottom |

### Mobile Spacing

- Mobile nav drawer padding: `26px 0 34px`
- Mobile nav link gap: `22px`
- Hero elements constrained at `≤360px`: `max-width: calc(100vw - 48px)`
- All `px-6` (24px) horizontal padding is maintained at every breakpoint

---

## 3. Color System

### CSS Custom Properties (defined in `:root`)

```css
--bg:         #FDF0F0   /* warm blush — primary page background */
--bg-alt:     #FAF6F1   /* warm cream — alternate section background */
--dark:       #2B1A1A   /* deep espresso brown — dark section background */
--gold:       #C9966A   /* brand gold — primary accent */
--gold-light: #E8C9A0   /* lighter gold — used on dark backgrounds */
--blush:      #F2C4C4   /* soft blush pink — used in radial glows */
--blush-deep: #D9909A   /* deeper blush — defined but used sparingly */
--text:       #3D2020   /* body text */
--muted:      #9A7070   /* secondary/muted text */
```

### Primary Colors

| Token | Hex | Usage |
|---|---|---|
| `--gold` | `#C9966A` | CTAs, accents, borders, ornaments, logo, hover states |
| `--dark` | `#2B1A1A` | Dark section backgrounds, overlays |
| `--text` | `#3D2020` | Body copy on light backgrounds |

### Secondary Colors

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#FDF0F0` | Default page background, Services, HowToOrder, Gallery |
| `--bg-alt` | `#FAF6F1` | GiftBoxes, Testimonials |
| `--muted` | `#9A7070` | Nav links (rest state), secondary text |

### Accent Colors

| Token | Hex | Usage |
|---|---|---|
| `--gold-light` | `#E8C9A0` | Gold elements on dark backgrounds (eyebrows, ornaments, hero eyebrow) |
| `--blush` | `#F2C4C4` | Radial glow decorators on light sections |
| `#fff` | — | Text on dark backgrounds, button labels on filled buttons |

### Backgrounds

| Background | Value | Sections |
|---|---|---|
| Blush warm | `#FDF0F0` | Services, HowToOrder, Gallery |
| Cream warm | `#FAF6F1` | GiftBoxes, Testimonials |
| Espresso dark | `#2B1A1A` | About, Portfolio, Footer |
| Full-bleed image | Unsplash photo | Hero, CTA |
| Gold solid | `#C9966A` | Marquee strip |

**Radial glow decorators** (blush/warm tint, purely decorative, pointer-events: none):
- Light sections: `radial-gradient(ellipse at X% Y%, rgba(242,196,196,.3–.45) 0%, transparent 55–60%)`
- Dark sections: `radial-gradient(ellipse at X% Y%, rgba(242,196,196,.06–.12) 0%, transparent 45–55%)`

**Image overlays:**
- Hero: `linear-gradient(160deg, rgba(43,26,26,.52) 0%, rgba(43,26,26,.18) 55%, #FDF0F0 100%)`
- CTA: `rgba(43,26,26,.74)` solid
- TreatCard (rest): `linear-gradient(to top, rgba(43,26,26,.78) 0%, rgba(43,26,26,.05) 55%, transparent 100%)`
- TreatCard (hover): `linear-gradient(to top, rgba(43,26,26,.88) 0%, rgba(43,26,26,.15) 60%, transparent 100%)`

### Borders

| Context | Value |
|---|---|
| Cards on light background | `1px solid rgba(201,150,106,.2)` |
| Cards on dark background | `1px solid rgba(201,150,106,.18)` |
| CTA / CtaCard | `1px solid rgba(255,255,255,.18)` |
| GiftBoxes image frame | `2px solid rgba(201,150,106,.3)` |
| PillList items | `1px solid rgba(201,150,106,.5)` |
| Button outline | `1.5px solid var(--gold)` |
| Button light | `1.5px solid rgba(255,255,255,.85)` |
| Nav link active (hover) | No border — color change only |
| Masonry tile hover | `outline: 2.5px solid var(--gold)` with `outline-offset: 3px` |

### Box Shadows

| Context | Value |
|---|---|
| Light glass cards | `0 8px 48px rgba(180,80,80,.07)` |
| Gold filled button | `0 8px 30px rgba(201,150,106,.35)` |
| Gold filled button (hover) | `0 12px 40px rgba(201,150,106,.5)` |
| Scrolled nav | `0 6px 30px rgba(180,80,80,.08)` |

---

## 4. Component System

### Buttons

Three variants defined via CSS classes. All share `.asb-btn` base.

**Base class (`.asb-btn`):**
- Position: relative
- Overflow: hidden
- Font: DM Sans, weight 500, 13px, uppercase, letter-spacing `.12em`
- Padding: `15px 32px`
- Border radius: `40px` (fully pill-shaped)
- Transition: `all .35s ease`
- Background: transparent by default

**Variant 1 — Filled (`.asb-btn-filled`)**
- Background: `var(--gold)` (#C9966A)
- Color: `#fff`
- Box shadow: `0 8px 30px rgba(201,150,106,.35)`
- Hover: `translateY(-2px)`, heavier shadow, shimmer animation plays
- Shimmer: pseudo-element, `linear-gradient(110deg, transparent 30%, rgba(255,255,255,.55) 50%, transparent 70%)`, `background-size: 200%`, animates background-position from -120% to 220%
- Usage: Primary CTA in hero, primary CTA in non-dark sections

**Variant 2 — Outline (`.asb-btn-outline`)**
- Background: transparent
- Border: `1.5px solid var(--gold)`
- Color: `var(--gold)`
- Hover: fills with `var(--gold)`, color becomes `#fff`, `translateY(-2px)`
- Usage: Nav CTA button, secondary CTAs on light backgrounds

**Variant 3 — Light (`.asb-btn-light`)**
- Background: transparent
- Border: `1.5px solid rgba(255,255,255,.85)`
- Color: `#fff`
- Hover: background `#fff`, color becomes `var(--gold)`, `translateY(-2px)`
- Usage: CTAs placed on dark or image backgrounds (hero "Order Now", Portfolio "Plan Your Event")

**React component:** `GoldButton` in `src/components/ui/Button.tsx`
- Props: `filled`, `light` (both false → outline), `onClick`, `className`

**Nav CTA override:** padding `11px 26px`, font-size `12px` (smaller than standard)

---

### Cards

**TreatCard** (`src/components/ui/Cards.tsx`)
- Layout: full-bleed image background, absolutely positioned content
- Border radius: `16px`
- Hover: `scale(1.025)`, overlay deepens (`.treat-shade`)
- Badge (top-right): `rgba(201,150,106,.92)`, padding `5px 11px`, border-radius `30px`, font 9.5px
- Name label: Cormorant, 22px, white, `position: absolute; left: 20px; bottom: 18px`
- Class: `.treat-card` (`.treat-card:hover { transform: scale(1.025) }`)
- Used in: Services bento grid

**EventCard**
- Background: `rgba(255,255,255,.05)`
- Border: `1px solid rgba(201,150,106,.18)`
- Backdrop filter: `blur(10px)`
- Border radius: `18px`
- Padding: `30px 22px`
- Icon: emoji, 26px, margin-bottom 14px
- H3: Cormorant, 20px, white, margin `0 0 8px`
- Body: DM Sans, weight 300, italic, `rgba(255,255,255,.55)`, 13px, line-height 1.6
- Hover: `translateY(-4px)`, border → `rgba(201,150,106,.5)`, bg → `rgba(255,255,255,.08)`
- Class: `.event-card`
- Used in: Portfolio (Events section)

**StepCard**
- Background: `rgba(255,255,255,.65)`
- Backdrop filter: `blur(12px)`
- Border: `1px solid rgba(201,150,106,.2)`
- Border radius: `20px`
- Padding: `38px 30px 34px`
- Box shadow: `0 8px 48px rgba(180,80,80,.07)`
- Decorative number: Cormorant, 84px, `var(--gold)` at 22% opacity, `position: absolute; top: 6; right: 20`
- H3: Cormorant, 24px, `var(--dark)`
- Body: DM Sans, weight 300, `var(--text)`, 15px, line-height 1.7
- Note (optional): DM Sans, weight 300, italic, `var(--muted)`, 12.5px, margin-top 12px
- Used in: HowToOrder

**TestimonialCard**
- Background: `rgba(255,255,255,.65)`
- Backdrop filter: `blur(12px)`
- Border: `1px solid rgba(201,150,106,.2)`
- Border radius: `20px`
- Padding: `36px`
- Box shadow: `0 8px 48px rgba(180,80,80,.07)`
- Stars: `★★★★★`, `var(--gold)`, 15px, letter-spacing `.15em`
- Quote: `<blockquote>`, Cormorant italic, 18px, `#3D2020`, line-height 1.8
- Ornament divider: `<Ornament glyph="✦" width={70} />`
- Cite (name): DM Sans, weight 500, `var(--dark)`, 15px
- Event label: DM Sans, `var(--gold)`, 12.5px
- Used in: Testimonials

**CtaCard** (clickable link card)
- Background: `rgba(255,255,255,.08)`
- Border: `1px solid rgba(255,255,255,.18)`
- Backdrop filter: `blur(14px)`
- Border radius: `20px`
- Padding: `36px 24px`
- Gap (flex column): `10px`
- Icon: emoji, 26px
- Label: `.asb-eyebrow`, `var(--gold-light)`
- Value: Cormorant, 22px, white or `var(--gold-light)` if `gold` prop
- Sub: DM Sans, weight 300, `rgba(255,255,255,.6)`, 12.5px
- Hover: `translateY(-4px)`, border → `rgba(232,201,160,.6)`, bg → `rgba(255,255,255,.13)`
- Class: `.cta-card`
- Used in: CTA section

---

### Ornament

`src/components/ui/index.tsx` — `<Ornament>`

- Layout: flex row, centered, gap 3
- Two gradient lines + one glyph character in the center
- Line: `flex: 1; height: 1px; background: linear-gradient(to right/left, transparent, [line color])`
- Line color (light prop false): `rgba(201,150,106,0.55)`
- Line color (light prop true): `rgba(232,201,160,0.55)`
- Glyph color (light false): `#C9966A`
- Glyph color (light true): `#E8C9A0`
- Glyph size: `13px`, letter-spacing `.1em`
- Default glyphs: `◆` (section heads), `✦` (TestimonialCard, Footer, image tile)
- Widths: `220px` (Hero, Footer), `200px` (SectionHead), `70px` (TestimonialCard)

---

### Eyebrow

`src/components/ui/index.tsx` — `<Eyebrow>`

- Renders `<p className="asb-eyebrow">`
- Color: `#C9966A` (light false) or `#E8C9A0` (light true)
- All other styles from `.asb-eyebrow` class

---

### SectionHead

`src/components/ui/SectionHead.tsx`

Pattern: `Eyebrow → H2 → Ornament → optional subtitle`
- Wrapper: `animate-on-scroll flex flex-col items-center text-center`, gap `18px`, margin-bottom `54px`
- H2: `margin: 0; line-height: 1.08` — content and styling varies per section
- Ornament: `glyph` defaults to `✦`, `width={200}`, light prop mirrors section
- Subtitle: DM Sans, weight 300, light `rgba(255,255,255,.6)` / dark `var(--muted)`, 15px, max-width 560px, line-height 1.7

---

### Galleries

**Bento Grid (Services)**
- CSS grid: `gridTemplateColumns: repeat(12, 1fr)`, `gridTemplateRows: repeat(4, 200px)`, `gap: 12px`
- Class: `.asb-bento`
- Each cell defined by `gridArea` (custom row/col spans per item)
- The first item always spans columns 1–7, rows 1–2 (the hero image)
- Mobile `@820px`: collapses to 2-col, auto rows 180px, all items auto, first spans full width × 2 rows
- Mobile `@560px`: collapses to 1-col

**Masonry Gallery**
- CSS columns: `columns: 3 260px; column-gap: 10px`
- Class: `.asb-masonry`
- Each tile: `break-inside: avoid; margin-bottom: 10px; border-radius: 12px`
- Hover: `scale(1.03)`, gold outline appears (`outline: 2.5px solid var(--gold); outline-offset: 3px`), `z-index: 2`
- Mobile `@768px`: columns drop to `2 150px`

---

### ImageTile

`src/components/ui/ImageTile.tsx`

- Wrapper: `.asb-tile` div — `position: relative; overflow: hidden; background: var(--bg-alt)`
- Image: `position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover`
- Image fades in: `opacity: 0 → 1` on load, transition `opacity .9s ease, transform .55s ease`
- `data-status` attribute: `"loading"` | `"ok"` | `"error"` (controls opacity via CSS)
- Placeholder `.asb-tile-ph` (shown while loading or on error):
  - Full cover, flex column centered
  - Background: hatched diagonal lines + radial blush + linear warm gradient
  - Shows gold `✦` glyph + label text
- Images sourced from Unsplash via `unsplashImage(id, w, q)` helper
- Default width: `1000px`, quality: `82`

---

### Navigation

`src/components/layout/Header.tsx`

- Position: `fixed; top: 0; left: 0; right: 0; z-index: 50`
- Class: `.asb-nav` (transition on background, backdrop-filter, box-shadow, padding)
- Transparent rest state → frosted glass on scroll:
  - Triggered at `scrollY > 60`
  - Scrolled: `background: rgba(253,240,240,.90); backdrop-filter: blur(16px); box-shadow: 0 6px 30px rgba(180,80,80,.08)`
- Padding: `22px 0` (rest) → `14px 0` (scrolled), transition `.4s ease`
- Inner container: `max-width: 1280px; padding: 0 24px; flex space-between`

**Logo:**
- Element: `<button>`
- Font: Great Vibes, 30px, `var(--gold)`
- Scrolls to top on click

**Desktop nav** (hidden below `md` / 768px):
- Links: `.asb-navlink` × 4, gap `34px`
- CTA button: `.asb-btn .asb-btn-outline`, padding `11px 26px`, font `12px`

**Mobile hamburger:**
- 3 bars: `width: 24px; height: 2px; background: var(--gold); border-radius: 2px`, gap `5px`
- Toggles `.mobile-drawer` via state

**Mobile drawer** (`.mobile-drawer`):
- `max-height: 0 → 420px`, transition `.45s ease`
- Background: `rgba(253,240,240,.97); backdrop-filter: blur(16px)`
- Flex column, `gap: 22px; padding: 26px 0 34px`
- Links: `.asb-navlink`, font-size `14px`
- Ends with outline Order Now button

---

### Testimonials

See **TestimonialCard** above.
- Grid: `3-col, gap 22px`
- Collapses to 1-col at `@900px`
- Each card reveals on scroll via `animate-on-scroll` with staggered delay (`i * 0.1s`)

---

### Footer

`src/components/sections/Footer.tsx`

- Background: `var(--dark)`, padding `70px 0 36px`
- Subtle radial blush glow top-left
- Max-width `900px`, centered, flex column, gap `16px`
- Logo: Great Vibes, 54px, `var(--gold)`
- Tagline: Cormorant italic, 17px, `rgba(255,255,255,.45)`
- Spanish tagline: DM Sans weight 300, 13px, `rgba(255,255,255,.3)`
- Social circles: `40×40px`, border-radius 50%, border `1px solid var(--gold)`, color `var(--gold)`
  - Hover: background `var(--gold)`, color `#fff`
  - Label: first 2 characters of platform name (e.g., "In", "Fa", "Ti")
- Ornament divider: `<Ornament glyph="✦" light width={220} />`
- Footer nav: flex-wrap, gap `26px`, links `12px uppercase .1em tracking`, `rgba(255,255,255,.45)` → `var(--gold)` hover
- Copyright: `11px`, `rgba(255,255,255,.25)`

---

## 5. Animation Language

All animations are CSS-based. **Framer Motion is not used.** The animation system is built from keyframes in `globals.css` and a custom scroll reveal hook.

### Keyframe Definitions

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

### Entrance Animations

**Hero stagger (`.fade-up` class):**
- Animation: `fadeUp 1s ease forwards`
- Each hero item gets its own delay, in order:
  1. Pulse ornament: `0.1s`
  2. Eyebrow text: `0.3s`
  3. H1 "AbiSugarBliss": `0.5s`
  4. Ornament divider: `0.7s`
  5. Tagline: `0.9s`
  6. Body copy: `1.1s`
  7. Button group: `1.35s`
  8. Scroll arrow: `1.6s`

### Hover Effects

| Element | Effect |
|---|---|
| Filled button | `translateY(-2px)` + heavier shadow + shimmer (1.1s) |
| Outline button | `translateY(-2px)` + fills with gold |
| Light button | `translateY(-2px)` + white bg, gold text |
| Nav link | Color: muted → gold (`0.3s ease`) |
| TreatCard | `scale(1.025)` + overlay deepens |
| EventCard | `translateY(-4px)` + border/bg lighten (`0.3s ease`) |
| CTA card | `translateY(-4px)` + border/bg lighten (`0.3s ease`) |
| Masonry tile | `scale(1.03)` + gold outline (`0.35s ease`) |
| Social circle | Gold bg, white text (`0.3s ease`) |
| Footer links | `rgba(255,255,255,.45)` → `var(--gold)` (`0.3s`) |

### Reveal Effects (Scroll-Triggered)

**`.animate-on-scroll` / `.is-visible`:**
```css
.animate-on-scroll { opacity: 0; transform: translateY(28px); transition: opacity .7s ease, transform .7s ease; }
.animate-on-scroll.is-visible { opacity: 1; transform: translateY(0); }
```

**`useScrollReveal` hook** (`src/lib/useScrollReveal.ts`):
- Uses `IntersectionObserver`
- Threshold: `0.12` (12% of element must be visible)
- Root margin: `0px 0px -8% 0px` (fires slightly before bottom of viewport)
- Fires once per element (unobserved after becoming visible — no re-animation on scroll back)
- Falls back to `.is-visible` immediately if `IntersectionObserver` is unavailable

**Card stagger pattern:** Each card in a grid gets `transitionDelay` of `i * 0.07s` (Bento), `i * 0.05s` (Events), or `i * 0.1s` (Steps, Testimonials).

### Persistent (Loop) Animations

| Class | Keyframe | Duration | Behavior |
|---|---|---|---|
| `.hero-zoom` | `slowZoom` | `14s ease-in-out infinite alternate` | Hero bg image slow zoom 1→1.07 |
| `.float-glow` | `floatGlow` | `3s ease-in-out infinite` | Gold ornament float + glow |
| `.pulse-orn` | `pulseOrn` | `2.6s ease-in-out infinite` | Small ✦ sparkle pulse |
| `.bounce-down` | `bounceDown` | `1.8s ease-in-out infinite` | Scroll indicator bounce |
| `.marquee-track` | `marqueeScroll` | `28s linear infinite` | Continuous text scroll |

**Marquee technique:** text duplicated twice inside `.marquee-track`, animation moves to `-50%` so the loop is seamless.

### Image Tile Animation

- Image fades in on load: `opacity: 0 → 1`, transition `opacity .9s ease`
- Transform transition also `0.55s ease` (available for future hover use)
- Controlled by `data-status="ok"` attribute set by React `onLoad` handler

---

## 6. Visual Hierarchy

### Page Sequence and Background Rhythm

The page alternates between light and dark sections, creating a breathing rhythm:

| Order | Section | Background | Weight |
|---|---|---|---|
| 1 | Hero | Full-bleed image | Heaviest — full viewport |
| 2 | Marquee | `var(--gold)` solid | Thin accent strip |
| 3 | Services | `var(--bg)` #FDF0F0 | Light |
| 4 | About | `var(--dark)` #2B1A1A | Dark |
| 5 | GiftBoxes | `var(--bg-alt)` #FAF6F1 | Light |
| 6 | Portfolio | `var(--dark)` #2B1A1A | Dark |
| 7 | HowToOrder | `var(--bg)` #FDF0F0 | Light |
| 8 | Gallery | `var(--bg)` #FDF0F0 | Light |
| 9 | Testimonials | `var(--bg-alt)` #FAF6F1 | Light |
| 10 | CTA | Full-bleed image + `rgba(43,26,26,.74)` | Dark overlay |
| 11 | Footer | `var(--dark)` #2B1A1A | Dark |

### Typographic Hierarchy Within Sections

1. Eyebrow (11px, gold, uppercase) — signals category/context
2. H2 (clamp fluid) — section title, often mixed script + serif
3. Ornament (decorative divider) — visual pause
4. Subtitle (15px, muted, DM Sans light) — optional elaboration
5. Body content (cards, copy, lists)
6. CTA button — action

### Depth Layers

All image-backed sections use `z-index` stacking:
- `z: 0` — background image (`ImageTile`)
- `z: 1` — color overlay (gradient or solid)
- `z: 2` — content
- `z: 3` — card badges / foreground elements within cards

### Emphasis Techniques

- **Gold color** → draws eye to primary brand elements
- **Script font** → marks brand identity and emotional weight
- **Italic serif** → editorial tone, taglines and quotes
- **Glass-morphism** → cards feel lifted off the background without heavy borders
- **Staggered reveals** → guides reading order in card grids
- **Radial glows** → add warmth/depth to flat-color sections without heavy imagery

---

## 7. Mobile Behavior

### Breakpoints

Defined in `globals.css` only (no Tailwind theme customization). Tailwind's default `md` (768px) is used for nav show/hide.

| Breakpoint | Change |
|---|---|
| `≤768px` | Masonry gallery: 3-col → `2 150px`. Desktop nav hides, hamburger appears |
| `≤820px` | Bento grid: 12-col → 2-col (`repeat(2, 1fr)`), rows become auto `180px`. First item spans full width × 2 rows |
| `≤900px` | Events grid: 4-col → 2-col. Steps, Testimonials, CTA cards, Gift grid: all → 1-col |
| `≤560px` | Bento: 2-col → 1-col. Events grid: 2-col → 1-col |
| `≤360px` | Hero H1: forced `58px`. Hero text elements: `max-width: calc(100vw - 48px)`. Eyebrow: `line-height: 1.7` |

### Mobile Navigation

- Hamburger: 3 gold bars `(24×2px)`, gap `5px`, padding `6px`
- Drawer: slides open via `max-height: 0 → 420px`, transition `.45s ease`
- Background: `rgba(253,240,240,.97)` with `backdrop-filter: blur(16px)`
- Links: `14px` (vs `12px` desktop)
- Closes on navigation

### Layout Collapses

- **GiftBoxes**: 2-col image+text → stacked 1-col (`.asb-gift-grid`)
- **Services bento**: 12-col editorial grid → progressive collapse to 2-col then 1-col
- **Portfolio events**: 4-col → 2-col → 1-col
- **Steps / Testimonials / CTA cards**: 3-col → 1-col at 900px

### Preserved on Mobile

- `px-6` (24px) horizontal padding maintained at all sizes
- Section vertical padding (`100px 0`) unchanged — not reduced on mobile
- Font sizes use `clamp()` — fluid, no mobile overrides needed except at `≤360px`
- All animations remain active on mobile

---

## 8. Content Hierarchy

### Bilingual Content Strategy

The site is bilingual (English primary, Spanish secondary). The pattern is consistent throughout:

| Layer | Language | Style |
|---|---|---|
| Eyebrow label | Both: "English · Español" | Equal weight, gold, uppercase |
| H2 / main heading | English | Full size, script or serif |
| Body copy | English | DM Sans 300, primary readability |
| Secondary description | Spanish | DM Sans 300 italic, `rgba(255,255,255,.5)` or `var(--muted)`, 14px |
| Card body (EventCard) | English primary, Spanish description on Quinceañeras card | Italic, muted |
| CTA sub-copy | Instagram card includes "Respondemos rápido ✦" | Spanish inline |
| Order form note | Both: "50% non-refundable deposit…" | Small, muted, footnote role |

### Section-by-Section Content Purpose

| Section | Purpose | Key Content |
|---|---|---|
| Hero | First impression, brand identity | Name, tagline, location, product hint, 2 CTAs |
| Marquee | Product awareness | Full product list, delivery mention, location |
| Services | Show the product range | 8 treat types in visual bento grid |
| About | Brand promise / emotional hook | Custom design emphasis, 3 value pills |
| GiftBoxes | Upsell / party packages | Image + features list + CTA |
| Portfolio | Occasion targeting | 8 event types with icons |
| HowToOrder | Reduce friction | 3 steps, deposit policy, pickup/delivery |
| Gallery | Social proof via imagery | Masonry of treat photos, Instagram link |
| Testimonials | Social proof via words | 3 customer quotes |
| CTA | Conversion | 3 contact methods: phone, Instagram, order form |
| Footer | Navigation + identity reinforcement | Logo, tagline, social links, nav, copyright |

### Recurring Content Patterns

- **✦ (Heavy Asterisk)** — appears as a decorative glyph throughout: in marquee, ornament dividers, feature list bullets, image tile placeholder, TreatCard badge, floating ornaments
- **◆ (Diamond)** — used in SectionHead ornaments and hero ornament divider
- **50% deposit** — mentioned in HowToOrder and CTA footnote; policy emphasis
- **Houston, TX** — in hero eyebrow, marquee, CTA phone card sub-copy, footer copyright
- **Custom/personalizado** — the core brand promise, repeated in every section

---

## 9. Stack Reference

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router) |
| Styling | Tailwind CSS + custom CSS in `globals.css` |
| Animations | Pure CSS keyframes + IntersectionObserver |
| Fonts | Google Fonts (Great Vibes, Cormorant Garamond, DM Sans) |
| Images | Unsplash (via `images.unsplash.com` CDN) |
| Language | TypeScript + React |
| Motion library | None — no Framer Motion |

---

## 10. Design Rules for Future Phases

1. **No new font families.** Use only Great Vibes, Cormorant Garamond, or DM Sans.
2. **No new colors outside the palette.** Any addition must be a shade of the existing tokens.
3. **Maintain the dark/light section alternation.** The rhythm is intentional.
4. **All section padding stays at `100px 0`** unless a section has a documented exception.
5. **New cards must use glass-morphism** with `rgba(255,255,255,.65)`, `backdrop-filter: blur(12px)`, and the gold-tinted border on light sections.
6. **New buttons must use one of the three variants.** Do not invent new button styles.
7. **Scroll reveals use `.animate-on-scroll`** — never hardcode opacity transitions directly.
8. **H2 headings follow the script+serif mixed pattern** for sections that need brand warmth; pure serif italic for neutral/informational headings.
9. **Eyebrows are always 11px uppercase DM Sans with `.2em` tracking.** Never use a larger or heavier eyebrow.
10. **Spanish secondary text is always** DM Sans 300 italic at ~14px, lower opacity than the English — it is never the primary reading layer.
11. **The ✦ glyph is the brand's visual signature.** Use it for decorative bullets and ornaments; do not substitute other glyphs.
12. **Container max-widths are not arbitrary.** Match the appropriate width from the table in Section 2 based on content density.
