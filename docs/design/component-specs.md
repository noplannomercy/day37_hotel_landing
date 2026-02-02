# Component Specifications - The Linden Hotel

Detailed specifications for all UI components used across the website.

---

## Navigation

### Structure

```
┌────────────────────────────────────────────────────────────────────┐
│  [Logo]              Home   Rooms   About          [Reserve]       │
│  The Linden                                                        │
└────────────────────────────────────────────────────────────────────┘
                              80px height
```

### Desktop Navigation

| Property | Value |
|----------|-------|
| Height | 80px |
| Position | Sticky, top: 0 |
| Background (default) | `white` with `shadow-sm` |
| Background (on hero) | Transparent |
| Logo | `font-display`, `text-xl`, `linden-800` |
| Nav links | `font-body`, `text-sm`, `font-medium`, `linden-600` |
| Link hover | `linden-800`, underline offset 4px |
| Link active | `teal-600` |
| CTA button | Primary button, compact size |
| Z-index | `z-sticky` (20) |
| Transition | Background 250ms ease |

### Mobile Navigation

| Property | Value |
|----------|-------|
| Height | 64px |
| Hamburger | 44×44px touch target |
| Hamburger icon | 3 lines, 24px wide, 2px stroke |
| Menu panel | Full-screen overlay, slide from right |
| Menu background | `white` |
| Menu links | `text-2xl`, `font-display`, centered |
| Close button | X icon, top-right, 44×44px |
| Animation | Slide 300ms ease-out |

### States

| State | Desktop | Mobile |
|-------|---------|--------|
| Default | White bg, shadow | White bg, shadow |
| On hero | Transparent, white text | Transparent, white text |
| Scrolled | White bg, shadow-md | White bg, shadow-md |
| Menu open | — | Overlay visible |

---

## Buttons

### Variants

```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│  Reserve Stay   │  │  Learn More     │  │  View Details   │
│    (Primary)    │  │   (Secondary)   │  │    (Ghost)      │
└─────────────────┘  └─────────────────┘  └─────────────────┘

┌─────────────────┐
│  Explore Rooms  │
│     (Sand)      │
└─────────────────┘
```

### Primary Button

| Property | Value |
|----------|-------|
| Background | `teal-600` |
| Text | `white`, `font-medium` |
| Border | None |
| Border radius | `rounded-sm` (4px) |
| Hover | `teal-700`, `shadow-md` |
| Active | `teal-800`, `shadow-sm` |
| Focus | `outline-teal-600`, offset 2px |
| Disabled | 50% opacity, cursor not-allowed |

### Secondary Button

| Property | Value |
|----------|-------|
| Background | `white` |
| Text | `linden-600`, `font-medium` |
| Border | 1px solid `linden-300` |
| Border radius | `rounded-sm` (4px) |
| Hover | `linden-50` bg, `linden-400` border |
| Active | `linden-100` bg |
| Focus | `outline-teal-600`, offset 2px |

### Ghost Button

| Property | Value |
|----------|-------|
| Background | Transparent |
| Text | `linden-600`, `font-medium` |
| Border | None |
| Hover | `linden-50` bg |
| Active | `linden-100` bg |
| Underline | On hover, offset 4px |

### Sand Button (Accent)

| Property | Value |
|----------|-------|
| Background | `sand-400` |
| Text | `white`, `font-medium` |
| Border | None |
| Border radius | `rounded-sm` (4px) |
| Hover | `sand-500`, `shadow-md` |
| Active | `sand-600` |
| Focus | `outline-sand-400`, offset 2px |

### Sizes

| Size | Padding | Font Size | Min Height |
|------|---------|-----------|------------|
| Small | 8px 16px | `text-sm` (14px) | 36px |
| Medium | 12px 24px | `text-base` (16px) | 44px |
| Large | 16px 32px | `text-lg` (18px) | 52px |

### Button with Icon

```
┌─────────────────────┐
│  [→]  Reserve Stay  │
└─────────────────────┘
Icon: 20px, margin-right: 8px
```

---

## Room Card

### Structure

```
┌────────────────────────────────┐
│  ┌──────────────────────────┐  │
│  │                          │  │
│  │        [3:2 Image]       │  │
│  │                    ┌───┐ │  │
│  │                    │ S │ │  │  ← Badge (Signature/Popular/New)
│  └────────────────────┴───┘  │
│                                │
│  The Charleston Suite          │  ← Title: font-display, text-xl
│  Suite                         │  ← Category: text-sm, sand-500
│                                │
│  Panoramic harbor view with    │  ← Description: text-base, linden-500
│  private balcony and...        │
│                                │
│  ┌──────────────────────────┐  │
│  │ $450        [View Room →]│  │  ← Price + CTA row
│  └──────────────────────────┘  │
└────────────────────────────────┘
```

### Specifications

| Property | Value |
|----------|-------|
| Background | `white` |
| Border radius | `rounded-lg` (12px) |
| Shadow (default) | `shadow` |
| Shadow (hover) | `shadow-lg` |
| Padding | 0 (image flush), 24px (content) |
| Image ratio | 3:2 |
| Image hover | Scale 1.03, 300ms ease |
| Overflow | Hidden (for image scale) |
| Transition | Shadow 250ms, transform 250ms |

### Badge Variants

| Badge | Background | Text |
|-------|------------|------|
| Signature | `sand-400` | `white` |
| Most Popular | `teal-600` | `white` |
| New | `linden-600` | `white` |

Badge styling:
- Position: Absolute, bottom-right of image, 12px offset
- Padding: 4px 12px
- Font: `text-xs`, `font-semibold`, uppercase
- Border radius: `rounded-sm`

### Typography

| Element | Style |
|---------|-------|
| Title | `font-display`, `text-xl`, `font-semibold`, `linden-800` |
| Category | `text-sm`, `font-medium`, `sand-500`, uppercase |
| Description | `text-base`, `linden-500`, line-clamp-2 |
| Price | `font-display`, `text-2xl`, `font-bold`, `linden-800` |
| Price label | `text-sm`, `linden-400`, "/night" |

### Responsive

| Breakpoint | Cards per row | Card width |
|------------|---------------|------------|
| Mobile | 1 | 100% |
| sm (640px) | 2 | calc(50% - 12px) |
| lg (1024px) | 3 | calc(33.33% - 16px) |

---

## Booking Modal

### Structure

```
┌──────────────────────────────────────────────┐
│  ┌────────────────────────────────────────┐  │
│  │                                    [X] │  │
│  │  Reserve Your Stay                     │  │
│  │  ═══════════════════                   │  │
│  │                                        │  │
│  │  Full Name                             │  │
│  │  ┌──────────────────────────────────┐  │  │
│  │  │ James Mitchell                   │  │  │
│  │  └──────────────────────────────────┘  │  │
│  │                                        │  │
│  │  Check-in          Check-out           │  │
│  │  ┌─────────────┐   ┌─────────────┐     │  │
│  │  │ 📅 Feb 15   │   │ 📅 Feb 18   │     │  │
│  │  └─────────────┘   └─────────────┘     │  │
│  │                                        │  │
│  │  Guests             Room               │  │
│  │  ┌─────────────┐   ┌─────────────┐     │  │
│  │  │ 2 Adults  ▼ │   │ Any Room  ▼ │     │  │
│  │  └─────────────┘   └─────────────┘     │  │
│  │                                        │  │
│  │  ┌──────────────────────────────────┐  │  │
│  │  │        Check Availability        │  │  │
│  │  └──────────────────────────────────┘  │  │
│  │                                        │  │
│  └────────────────────────────────────────┘  │
└──────────────────────────────────────────────┘
              Overlay: linden-900/50
```

### Modal Container

| Property | Value |
|----------|-------|
| Max width | 480px |
| Background | `white` |
| Border radius | `rounded-xl` (16px) |
| Shadow | `shadow-2xl` |
| Padding | 32px |
| Z-index | `z-modal` (50) |

### Overlay

| Property | Value |
|----------|-------|
| Background | `linden-900` at 50% opacity |
| Position | Fixed, inset 0 |
| Z-index | `z-overlay` (40) |
| Click | Closes modal |

### Animation

| Property | Value |
|----------|-------|
| Enter | Slide up + fade in, 300ms ease-out |
| Exit | Slide down + fade out, 200ms ease-in |
| Transform | translateY(20px) → translateY(0) |
| Opacity | 0 → 1 |

### Form Elements

**Text Input:**
| Property | Value |
|----------|-------|
| Height | 48px |
| Padding | 12px 16px |
| Border | 1px solid `linden-200` |
| Border radius | `rounded` (6px) |
| Font | `text-base`, `linden-800` |
| Placeholder | `linden-400` |
| Focus | Border `teal-600`, ring 2px |

**Date Picker:**
| Property | Value |
|----------|-------|
| Icon | Calendar, 20px, `linden-400` |
| Format | "MMM DD, YYYY" |
| Dropdown | Calendar widget below input |

**Select/Dropdown:**
| Property | Value |
|----------|-------|
| Chevron | Down arrow, 20px, `linden-400` |
| Options | `linden-800` on `white` |
| Option hover | `linden-50` background |

**Labels:**
| Property | Value |
|----------|-------|
| Font | `text-sm`, `font-medium`, `linden-600` |
| Margin | Bottom 8px |

### Close Button

| Property | Value |
|----------|-------|
| Position | Absolute, top-right, 16px offset |
| Size | 32×32px |
| Icon | X, 20px, `linden-400` |
| Hover | `linden-600`, `linden-50` bg |
| Border radius | `rounded-full` |

---

## Experience Card

### Structure

```
┌──────────────────────────────────────┐
│                                      │
│              [Icon]                  │  ← 48px, sand-400
│                                      │
│          Rooftop Dining              │  ← font-display, text-xl
│                                      │
│   Savor craft cocktails and          │
│   Southern cuisine beneath           │  ← text-base, linden-500
│   the stars on our rooftop terrace.  │
│                                      │
└──────────────────────────────────────┘
```

### Specifications

| Property | Value |
|----------|-------|
| Background | `sand-50` |
| Border radius | `rounded-lg` (12px) |
| Padding | 32px |
| Text align | Center |
| Hover | `shadow-md`, translateY(-4px) |
| Transition | All 250ms ease |

### Elements

| Element | Style |
|---------|-------|
| Icon | 48×48px, `sand-400` stroke, 1.5px weight |
| Title | `font-display`, `text-xl`, `font-semibold`, `linden-800`, mt-16px |
| Description | `text-base`, `linden-500`, mt-12px, max-width 280px |

### Icon Options

| Experience | Icon |
|------------|------|
| Rooftop Bar | Wine glass / Cocktail |
| Art Tours | Frame / Palette |
| Private Dining | Utensils / Chef hat |
| Concierge | Bell / Compass |
| Spa | Leaf / Lotus |

---

## Footer

### Structure

```
┌────────────────────────────────────────────────────────────────────┐
│                                                                    │
│  The Linden          Quick Links      Contact          Follow Us   │
│  ───────────         ───────────      ───────          ─────────   │
│  Where history       Home             123 Meeting St   [f][t][i]   │
│  meets modern        Rooms            Charleston, SC              │
│  comfort.            About            29401                        │
│                      Reservations                                  │
│                                       (843) 555-0123               │
│                                       stay@thelinden.com           │
│                                                                    │
│  ──────────────────────────────────────────────────────────────── │
│  © 2024 The Linden. All rights reserved.    Privacy | Terms       │
│                                                                    │
└────────────────────────────────────────────────────────────────────┘
```

### Container

| Property | Value |
|----------|-------|
| Background | `linden-800` |
| Padding | 64px top, 32px bottom |
| Text color | `linden-100` |

### Grid

| Breakpoint | Layout |
|------------|--------|
| Mobile | Single column, stacked |
| md (768px) | 2 columns |
| lg (1024px) | 4 columns |

### Columns

**Brand Column:**
| Element | Style |
|---------|-------|
| Logo | `font-display`, `text-2xl`, `white` |
| Tagline | `text-sm`, `linden-300`, mt-16px |

**Links Column:**
| Element | Style |
|---------|-------|
| Heading | `text-sm`, `font-semibold`, `white`, uppercase, tracking-wide |
| Links | `text-sm`, `linden-200`, mt-16px |
| Link hover | `white`, underline |

**Contact Column:**
| Element | Style |
|---------|-------|
| Address | `text-sm`, `linden-200` |
| Phone | `text-sm`, `linden-200`, hover `white` |
| Email | `text-sm`, `linden-200`, hover `white` |

**Social Column:**
| Element | Style |
|---------|-------|
| Icons | 24×24px, `linden-300` |
| Icon hover | `white` |
| Spacing | 16px gap |

### Bottom Bar

| Property | Value |
|----------|-------|
| Border top | 1px solid `linden-700` |
| Padding top | 24px |
| Margin top | 48px |
| Copyright | `text-sm`, `linden-400` |
| Legal links | `text-sm`, `linden-400`, hover `linden-200` |

---

## Hero Section

### Structure

```
┌────────────────────────────────────────────────────────────────────┐
│                                                                    │
│                    [Full-bleed background image]                   │
│                                                                    │
│                    ┌────────────────────────┐                      │
│                    │                        │                      │
│                    │      The Linden        │                      │
│                    │   ─────────────────    │                      │
│                    │  Where history meets   │                      │
│                    │    modern comfort      │                      │
│                    │                        │                      │
│                    │    [Reserve Stay]      │                      │
│                    │                        │                      │
│                    └────────────────────────┘                      │
│                                                                    │
│                              ↓ scroll                              │
└────────────────────────────────────────────────────────────────────┘
                            100vh height
```

### Specifications

| Property | Value |
|----------|-------|
| Height | 100vh (desktop), 70vh (mobile) |
| Min height | 600px |
| Background size | Cover |
| Background position | Center |
| Position | Relative |

### Overlay

| Property | Value |
|----------|-------|
| Type | Linear gradient |
| Value | `linear-gradient(to bottom, rgba(30, 58, 95, 0.3) 0%, rgba(30, 58, 95, 0.6) 100%)` |
| Position | Absolute, inset 0 |

### Content

| Property | Value |
|----------|-------|
| Position | Absolute, centered |
| Text align | Center |
| Color | `white` |
| Max width | 800px |
| Padding | 24px |

### Typography

| Element | Style |
|---------|-------|
| Pre-title | `text-sm`, `font-medium`, uppercase, tracking-widest, `sand-300` |
| Title | `font-display`, `text-5xl` (desktop) / `text-4xl` (mobile), `font-bold` |
| Subtitle | `text-xl`, `font-light`, mt-24px, max-width 600px |
| CTA | Primary button, large size, mt-32px |

### Scroll Indicator

| Property | Value |
|----------|-------|
| Position | Absolute, bottom 32px, center |
| Icon | Chevron down or mouse |
| Animation | Bounce, 2s infinite |
| Opacity | 0.7 |

---

## Guest Review Card

### Structure

```
┌────────────────────────────────────────────┐
│                                            │
│  ★★★★★                                    │
│                                            │
│  "Absolutely magical stay. The attention   │
│  to detail and warm hospitality made us    │
│  feel right at home."                      │
│                                            │
│  ── Sarah M., Atlanta                      │
│                                            │
└────────────────────────────────────────────┘
```

### Specifications

| Property | Value |
|----------|-------|
| Background | `white` |
| Border | 1px solid `sand-200` |
| Border radius | `rounded-lg` |
| Padding | 32px |
| Max width | 400px |

### Elements

| Element | Style |
|---------|-------|
| Stars | 20px each, `sand-400` fill |
| Quote | `font-display`, `text-lg`, `font-normal`, `linden-700`, italic |
| Attribution | `text-sm`, `font-medium`, `linden-500`, mt-16px |
| Dash | `sand-400`, 24px wide, 1px |

---

## Category Filter (Rooms Page)

### Structure

```
┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐
│   All   │ │  Suite  │ │ Deluxe  │ │Standard │
└─────────┘ └─────────┘ └─────────┘ └─────────┘
   active      default     default     default
```

### Specifications

| Property | Value |
|----------|-------|
| Layout | Flex, gap 12px |
| Alignment | Center |
| Margin | 48px bottom |

### Button States

| State | Style |
|-------|-------|
| Default | `linden-100` bg, `linden-600` text, `rounded-full` |
| Hover | `linden-200` bg |
| Active | `linden-600` bg, `white` text |
| Padding | 8px 24px |
| Font | `text-sm`, `font-medium` |

---

## Pagination (Rooms Page)

### Structure

```
┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐
│ ← │ │ 1 │ │ 2 │ │ 3 │ │ → │
└───┘ └───┘ └───┘ └───┘ └───┘
       active
```

### Specifications

| Property | Value |
|----------|-------|
| Button size | 44×44px |
| Border radius | `rounded` |
| Gap | 8px |
| Font | `text-sm`, `font-medium` |

### States

| State | Style |
|-------|-------|
| Default | `white` bg, `linden-600` text, border `linden-200` |
| Hover | `linden-50` bg |
| Active | `linden-600` bg, `white` text |
| Disabled | 50% opacity, no pointer |

---

## Gallery (About Page)

### Structure

```
┌──────────────────┬─────────┬─────────┐
│                  │         │         │
│    [Featured]    │  [img]  │  [img]  │
│       2×2        │         │         │
│                  ├─────────┼─────────┤
│                  │         │         │
│                  │  [img]  │  [img]  │
│                  │         │         │
└──────────────────┴─────────┴─────────┘
```

### Specifications

| Property | Value |
|----------|-------|
| Grid | CSS Grid, auto-fill |
| Gap | 16px |
| Image radius | `rounded-lg` |
| Image hover | Scale 1.02, `shadow-lg` |

### Lightbox

| Property | Value |
|----------|-------|
| Background | `linden-900` at 90% opacity |
| Image max | 90vw, 90vh |
| Controls | Left/right arrows, 44×44px |
| Close | Top-right X, 44×44px |
| Animation | Fade 300ms |

---

## Toast Notification

### Structure

```
┌───────────────────────────────────────────┐
│  ✓  Your reservation request was sent     │
└───────────────────────────────────────────┘
```

### Specifications

| Property | Value |
|----------|-------|
| Position | Fixed, bottom 24px, right 24px |
| Background | `linden-800` |
| Text | `white`, `text-sm` |
| Padding | 16px 24px |
| Border radius | `rounded-lg` |
| Shadow | `shadow-xl` |
| Z-index | `z-toast` (80) |

### Variants

| Type | Icon | Accent |
|------|------|--------|
| Success | Checkmark | `success` left border |
| Error | X circle | `error` left border |
| Info | Info circle | `info` left border |

### Animation

| Property | Value |
|----------|-------|
| Enter | Slide up + fade, 300ms |
| Exit | Fade out, 200ms |
| Auto-dismiss | 5 seconds |

---

## Loading States

### Page Loader

```
┌────────────────────────────────────────┐
│                                        │
│              [Logo pulse]              │
│                                        │
│            Loading...                  │
│                                        │
└────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| Background | `white` |
| Logo | Pulse animation, 1.5s infinite |
| Text | `text-sm`, `linden-400` |

### Skeleton

| Property | Value |
|----------|-------|
| Background | `linden-100` |
| Animation | Shimmer, 1.5s infinite |
| Border radius | Match component |

### Button Loading

| Property | Value |
|----------|-------|
| Spinner | 20px, `white` |
| Text | Hidden or "Loading..." |
| Pointer | Not-allowed |

---

## Responsive Summary

| Component | Mobile | Tablet | Desktop |
|-----------|--------|--------|---------|
| Navigation | 64px, hamburger | 64px, hamburger | 80px, full links |
| Hero | 70vh | 100vh | 100vh |
| Room Cards | 1 col | 2 col | 3 col |
| Experience Cards | 1 col | 2 col | 3 col |
| Booking Modal | Full-screen | 480px centered | 480px centered |
| Footer | Stacked | 2 col | 4 col |
| Gallery | 1 col | 2 col | Grid masonry |
