# Design Tokens - The Linden Hotel

A comprehensive design token system for "The Linden" boutique hotel website, blending Southern charm with contemporary elegance.

---

## Color Palette

### Primary - Charleston Blue (Linden)

Deep, sophisticated blue inspired by Charleston's historic architecture and harbor.

| Token | HEX | OKLCH | Usage |
|-------|-----|-------|-------|
| `linden-50` | #F0F4F8 | oklch(0.96 0.01 240) | Light backgrounds |
| `linden-100` | #D9E2EC | oklch(0.91 0.02 240) | Subtle borders |
| `linden-200` | #BCCCDC | oklch(0.83 0.03 240) | Disabled states |
| `linden-300` | #9FB3C8 | oklch(0.74 0.04 240) | Placeholder text |
| `linden-400` | #627D98 | oklch(0.56 0.05 240) | Secondary text |
| `linden-500` | #334E68 | oklch(0.42 0.06 240) | Body text |
| `linden-600` | #1E3A5F | oklch(0.34 0.07 245) | **Brand primary** |
| `linden-700` | #163450 | oklch(0.30 0.07 245) | Hover states |
| `linden-800` | #102A43 | oklch(0.25 0.06 245) | **Footer background** |
| `linden-900` | #0A1F33 | oklch(0.19 0.05 245) | Darkest accent |
| `linden-950` | #051525 | oklch(0.14 0.04 245) | Near black |

### Accent - Southern Sand

Warm, inviting tones reminiscent of Charleston's sandy coastline and historic brick.

| Token | HEX | OKLCH | Usage |
|-------|-----|-------|-------|
| `sand-50` | #FDF8F3 | oklch(0.98 0.01 60) | Card backgrounds |
| `sand-100` | #FAF0E6 | oklch(0.95 0.02 60) | **Card backgrounds** |
| `sand-200` | #F5E1D0 | oklch(0.91 0.04 55) | Subtle highlights |
| `sand-300` | #EBCDB3 | oklch(0.84 0.06 50) | Borders |
| `sand-400` | #D4A574 | oklch(0.74 0.10 55) | **Primary accent** |
| `sand-500` | #C4905C | oklch(0.67 0.11 55) | Accent hover |
| `sand-600` | #A67548 | oklch(0.57 0.11 55) | Accent active |
| `sand-700` | #8B5E3C | oklch(0.48 0.10 55) | Dark accent |
| `sand-800` | #6F4A30 | oklch(0.40 0.08 55) | Text on light |
| `sand-900` | #533823 | oklch(0.32 0.07 55) | Darkest sand |

### CTA - Teal

Fresh, inviting teal for calls-to-action, inspired by Charleston's coastal waters.

| Token | HEX | OKLCH | Usage |
|-------|-----|-------|-------|
| `teal-50` | #F0FDFA | oklch(0.98 0.02 180) | Light CTA bg |
| `teal-100` | #CCFBF1 | oklch(0.95 0.05 175) | Subtle highlights |
| `teal-200` | #99F6E4 | oklch(0.91 0.10 175) | Light borders |
| `teal-300` | #5EEAD4 | oklch(0.85 0.13 175) | Icons |
| `teal-400` | #2DD4BF | oklch(0.78 0.14 175) | Secondary CTA |
| `teal-500` | #14B8A6 | oklch(0.70 0.13 175) | CTA hover |
| `teal-600` | #0891B2 | oklch(0.62 0.12 200) | **Primary CTA** |
| `teal-700` | #0E7490 | oklch(0.52 0.10 200) | CTA active |
| `teal-800` | #155E75 | oklch(0.44 0.08 200) | Dark CTA |
| `teal-900` | #164E63 | oklch(0.38 0.07 200) | Darkest teal |

### Semantic Colors

| Token | HEX | OKLCH | Usage |
|-------|-----|-------|-------|
| `success` | #059669 | oklch(0.58 0.14 160) | Success states |
| `warning` | #D97706 | oklch(0.62 0.16 70) | Warning states |
| `error` | #DC2626 | oklch(0.53 0.20 25) | Error states |
| `info` | #0284C7 | oklch(0.55 0.14 230) | Info states |

### Neutral Colors

| Token | HEX | OKLCH | Usage |
|-------|-----|-------|-------|
| `white` | #FFFFFF | oklch(1.00 0 0) | Backgrounds |
| `black` | #000000 | oklch(0.00 0 0) | Text maximum |
| `gray-50` | #F9FAFB | oklch(0.98 0.00 0) | Light backgrounds |
| `gray-100` | #F3F4F6 | oklch(0.96 0.00 0) | Subtle backgrounds |
| `gray-200` | #E5E7EB | oklch(0.92 0.00 0) | Borders |
| `gray-300` | #D1D5DB | oklch(0.87 0.00 0) | Disabled |
| `gray-400` | #9CA3AF | oklch(0.71 0.01 260) | Placeholder |
| `gray-500` | #6B7280 | oklch(0.55 0.02 260) | Secondary text |
| `gray-600` | #4B5563 | oklch(0.45 0.02 260) | Body text alt |
| `gray-700` | #374151 | oklch(0.37 0.02 260) | Headings alt |
| `gray-800` | #1F2937 | oklch(0.28 0.02 260) | Dark text |
| `gray-900` | #111827 | oklch(0.20 0.02 260) | Darkest gray |

---

## Typography

### Font Families

| Token | Font Stack | Usage |
|-------|------------|-------|
| `font-display` | `'Playfair Display', Georgia, 'Times New Roman', serif` | Headlines, display text |
| `font-body` | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` | Body text, UI elements |
| `font-mono` | `'JetBrains Mono', 'Fira Code', Consolas, monospace` | Code, prices |

### Font Weights

| Token | Value | Usage |
|-------|-------|-------|
| `font-light` | 300 | Large display text |
| `font-normal` | 400 | Body text |
| `font-medium` | 500 | UI elements, labels |
| `font-semibold` | 600 | Subheadings, emphasis |
| `font-bold` | 700 | Headlines, CTAs |

### Type Scale

| Token | Size | Line Height | Letter Spacing | Usage |
|-------|------|-------------|----------------|-------|
| `text-xs` | 12px | 1.5 (18px) | 0.02em | Captions, badges |
| `text-sm` | 14px | 1.5 (21px) | 0.01em | Small text, labels |
| `text-base` | 16px | 1.6 (25.6px) | 0 | Body text |
| `text-lg` | 18px | 1.6 (28.8px) | 0 | Lead paragraphs |
| `text-xl` | 20px | 1.5 (30px) | -0.01em | Card titles |
| `text-2xl` | 24px | 1.4 (33.6px) | -0.01em | Section titles |
| `text-3xl` | 30px | 1.3 (39px) | -0.02em | Page titles |
| `text-4xl` | 36px | 1.2 (43.2px) | -0.02em | Hero subtitles |
| `text-5xl` | 48px | 1.1 (52.8px) | -0.03em | Hero headlines |
| `text-6xl` | 64px | 1.0 (64px) | -0.03em | Display headlines |

---

## Spacing

Base unit: **4px**

| Token | Value | Usage |
|-------|-------|-------|
| `space-0` | 0px | Reset |
| `space-1` | 4px | Tight inline spacing |
| `space-2` | 8px | Icon gaps, tight padding |
| `space-3` | 12px | Button padding, small gaps |
| `space-4` | 16px | Standard padding |
| `space-5` | 20px | Medium gaps |
| `space-6` | 24px | Card padding |
| `space-8` | 32px | Section gaps |
| `space-10` | 40px | Large gaps |
| `space-12` | 48px | Component spacing |
| `space-16` | 64px | Section padding |
| `space-20` | 80px | Major section spacing |
| `space-24` | 96px | Page section spacing |

---

## Shadows

Brand-tinted shadows using `linden-600` as base color for warmth.

| Token | Value | Usage |
|-------|-------|-------|
| `shadow-sm` | `0 1px 2px 0 rgba(30, 58, 95, 0.05)` | Subtle elevation |
| `shadow` | `0 1px 3px 0 rgba(30, 58, 95, 0.10), 0 1px 2px -1px rgba(30, 58, 95, 0.10)` | Default cards |
| `shadow-md` | `0 4px 6px -1px rgba(30, 58, 95, 0.10), 0 2px 4px -2px rgba(30, 58, 95, 0.10)` | Elevated cards |
| `shadow-lg` | `0 10px 15px -3px rgba(30, 58, 95, 0.10), 0 4px 6px -4px rgba(30, 58, 95, 0.10)` | Modals, dropdowns |
| `shadow-xl` | `0 20px 25px -5px rgba(30, 58, 95, 0.10), 0 8px 10px -6px rgba(30, 58, 95, 0.10)` | Floating elements |
| `shadow-2xl` | `0 25px 50px -12px rgba(30, 58, 95, 0.25)` | Hero elements |

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `rounded-none` | 0px | Sharp edges |
| `rounded-sm` | 4px | Buttons, inputs |
| `rounded` | 6px | Default radius |
| `rounded-md` | 8px | Cards |
| `rounded-lg` | 12px | Large cards |
| `rounded-xl` | 16px | Modals |
| `rounded-2xl` | 24px | Feature sections |
| `rounded-full` | 9999px | Pills, avatars |

---

## Breakpoints

| Token | Value | Description |
|-------|-------|-------------|
| `sm` | 640px | Small devices |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large screens |

---

## Z-Index Scale

| Token | Value | Usage |
|-------|-------|-------|
| `z-base` | 0 | Default layer |
| `z-dropdown` | 10 | Dropdowns |
| `z-sticky` | 20 | Sticky nav |
| `z-fixed` | 30 | Fixed elements |
| `z-overlay` | 40 | Overlays |
| `z-modal` | 50 | Modals |
| `z-popover` | 60 | Popovers |
| `z-tooltip` | 70 | Tooltips |
| `z-toast` | 80 | Toast notifications |

---

## Transitions

| Token | Value | Usage |
|-------|-------|-------|
| `duration-fast` | 150ms | Micro-interactions |
| `duration-normal` | 250ms | Default transitions |
| `duration-slow` | 350ms | Complex animations |
| `duration-slower` | 500ms | Page transitions |
| `ease-default` | cubic-bezier(0.4, 0, 0.2, 1) | Standard easing |
| `ease-in` | cubic-bezier(0.4, 0, 1, 1) | Enter animations |
| `ease-out` | cubic-bezier(0, 0, 0.2, 1) | Exit animations |
| `ease-bounce` | cubic-bezier(0.68, -0.55, 0.265, 1.55) | Playful interactions |

---

## Tailwind CSS 4 `@theme` Configuration

```css
@import "tailwindcss";

@theme {
  /* ===== Colors ===== */

  /* Primary - Charleston Blue (Linden) */
  --color-linden-50: oklch(0.96 0.01 240);
  --color-linden-100: oklch(0.91 0.02 240);
  --color-linden-200: oklch(0.83 0.03 240);
  --color-linden-300: oklch(0.74 0.04 240);
  --color-linden-400: oklch(0.56 0.05 240);
  --color-linden-500: oklch(0.42 0.06 240);
  --color-linden-600: oklch(0.34 0.07 245);
  --color-linden-700: oklch(0.30 0.07 245);
  --color-linden-800: oklch(0.25 0.06 245);
  --color-linden-900: oklch(0.19 0.05 245);
  --color-linden-950: oklch(0.14 0.04 245);

  /* Accent - Southern Sand */
  --color-sand-50: oklch(0.98 0.01 60);
  --color-sand-100: oklch(0.95 0.02 60);
  --color-sand-200: oklch(0.91 0.04 55);
  --color-sand-300: oklch(0.84 0.06 50);
  --color-sand-400: oklch(0.74 0.10 55);
  --color-sand-500: oklch(0.67 0.11 55);
  --color-sand-600: oklch(0.57 0.11 55);
  --color-sand-700: oklch(0.48 0.10 55);
  --color-sand-800: oklch(0.40 0.08 55);
  --color-sand-900: oklch(0.32 0.07 55);

  /* CTA - Teal */
  --color-teal-50: oklch(0.98 0.02 180);
  --color-teal-100: oklch(0.95 0.05 175);
  --color-teal-200: oklch(0.91 0.10 175);
  --color-teal-300: oklch(0.85 0.13 175);
  --color-teal-400: oklch(0.78 0.14 175);
  --color-teal-500: oklch(0.70 0.13 175);
  --color-teal-600: oklch(0.62 0.12 200);
  --color-teal-700: oklch(0.52 0.10 200);
  --color-teal-800: oklch(0.44 0.08 200);
  --color-teal-900: oklch(0.38 0.07 200);

  /* Semantic Colors */
  --color-success: oklch(0.58 0.14 160);
  --color-warning: oklch(0.62 0.16 70);
  --color-error: oklch(0.53 0.20 25);
  --color-info: oklch(0.55 0.14 230);

  /* ===== Typography ===== */

  --font-display: 'Playfair Display', Georgia, 'Times New Roman', serif;
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', Consolas, monospace;

  /* Font Sizes */
  --text-xs: 0.75rem;
  --text-xs--line-height: 1.5;
  --text-xs--letter-spacing: 0.02em;

  --text-sm: 0.875rem;
  --text-sm--line-height: 1.5;
  --text-sm--letter-spacing: 0.01em;

  --text-base: 1rem;
  --text-base--line-height: 1.6;
  --text-base--letter-spacing: 0;

  --text-lg: 1.125rem;
  --text-lg--line-height: 1.6;
  --text-lg--letter-spacing: 0;

  --text-xl: 1.25rem;
  --text-xl--line-height: 1.5;
  --text-xl--letter-spacing: -0.01em;

  --text-2xl: 1.5rem;
  --text-2xl--line-height: 1.4;
  --text-2xl--letter-spacing: -0.01em;

  --text-3xl: 1.875rem;
  --text-3xl--line-height: 1.3;
  --text-3xl--letter-spacing: -0.02em;

  --text-4xl: 2.25rem;
  --text-4xl--line-height: 1.2;
  --text-4xl--letter-spacing: -0.02em;

  --text-5xl: 3rem;
  --text-5xl--line-height: 1.1;
  --text-5xl--letter-spacing: -0.03em;

  --text-6xl: 4rem;
  --text-6xl--line-height: 1.0;
  --text-6xl--letter-spacing: -0.03em;

  /* ===== Spacing ===== */

  --spacing-0: 0px;
  --spacing-1: 4px;
  --spacing-2: 8px;
  --spacing-3: 12px;
  --spacing-4: 16px;
  --spacing-5: 20px;
  --spacing-6: 24px;
  --spacing-8: 32px;
  --spacing-10: 40px;
  --spacing-12: 48px;
  --spacing-16: 64px;
  --spacing-20: 80px;
  --spacing-24: 96px;

  /* ===== Shadows ===== */

  --shadow-sm: 0 1px 2px 0 rgba(30, 58, 95, 0.05);
  --shadow: 0 1px 3px 0 rgba(30, 58, 95, 0.10), 0 1px 2px -1px rgba(30, 58, 95, 0.10);
  --shadow-md: 0 4px 6px -1px rgba(30, 58, 95, 0.10), 0 2px 4px -2px rgba(30, 58, 95, 0.10);
  --shadow-lg: 0 10px 15px -3px rgba(30, 58, 95, 0.10), 0 4px 6px -4px rgba(30, 58, 95, 0.10);
  --shadow-xl: 0 20px 25px -5px rgba(30, 58, 95, 0.10), 0 8px 10px -6px rgba(30, 58, 95, 0.10);
  --shadow-2xl: 0 25px 50px -12px rgba(30, 58, 95, 0.25);

  /* ===== Border Radius ===== */

  --radius-none: 0px;
  --radius-sm: 4px;
  --radius: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-2xl: 24px;
  --radius-full: 9999px;

  /* ===== Transitions ===== */

  --transition-fast: 150ms;
  --transition-normal: 250ms;
  --transition-slow: 350ms;
  --transition-slower: 500ms;

  --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);

  /* ===== Z-Index ===== */

  --z-base: 0;
  --z-dropdown: 10;
  --z-sticky: 20;
  --z-fixed: 30;
  --z-overlay: 40;
  --z-modal: 50;
  --z-popover: 60;
  --z-tooltip: 70;
  --z-toast: 80;

  /* ===== Breakpoints ===== */

  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;
}
```

---

## Usage Examples

### Color Application

```html
<!-- Primary brand usage -->
<header class="bg-linden-600 text-white">
<footer class="bg-linden-800 text-linden-100">

<!-- Accent usage -->
<div class="bg-sand-100 border-sand-300">
<span class="text-sand-400">Accent text</span>

<!-- CTA buttons -->
<button class="bg-teal-600 hover:bg-teal-700 text-white">
```

### Typography Application

```html
<!-- Display headline -->
<h1 class="font-display text-6xl font-bold text-linden-800">
  The Linden
</h1>

<!-- Body text -->
<p class="font-body text-base text-linden-500">
  Experience Southern hospitality at its finest.
</p>
```
