# Style Guide - The Linden Hotel

Brand voice, layout principles, image guidelines, and accessibility standards for "The Linden" boutique hotel website.

---

## Brand Voice

### Personality

The Linden speaks with the voice of a gracious Southern host—elegant but never pretentious, warm but refined, story-driven yet concise.

| Trait | Description | Example |
|-------|-------------|---------|
| **Elegant** | Sophisticated without being stuffy | "A carefully curated retreat" not "A fancy place" |
| **Approachable** | Warm and welcoming | "Come as you are" not "Dress code required" |
| **Story-driven** | Rich in history and narrative | "Built in 1890..." not "Historic property" |
| **Sensory** | Evokes textures, scents, sounds | "Morning light through magnolia leaves" |

### Tone Guidelines

**DO:**
- Use sensory language that evokes place
- Reference Charleston's history and culture
- Speak in second person ("your retreat")
- Use active voice
- Include specific, evocative details

**DON'T:**
- Use generic hospitality clichés
- Overuse superlatives (best, finest, most)
- Sound corporate or impersonal
- Use jargon or industry speak
- Be overly formal or stiff

### Writing Examples

| Context | Not This | This |
|---------|----------|------|
| Hero tagline | "Luxury accommodations in Charleston" | "Where history whispers and comfort speaks" |
| Room description | "Large room with nice view" | "Sun-drenched corners with harbor views through original sash windows" |
| CTA button | "Book Now" | "Reserve Your Stay" |
| Experience | "Restaurant on-site" | "Rooftop dining beneath the stars" |

### Voice by Context

| Page/Section | Tone | Length |
|--------------|------|--------|
| Hero | Poetic, evocative | 8-12 words |
| Room descriptions | Sensory, specific | 15-25 words |
| Experience section | Inviting, story-driven | 20-30 words |
| About page | Narrative, personal | Long-form paragraphs |
| CTAs | Warm, action-oriented | 2-4 words |

---

## Layout Principles

### Grid System

| Property | Value | Notes |
|----------|-------|-------|
| Columns | 12 | Desktop grid |
| Max width | 1280px | Content container |
| Gutter | 24px (desktop), 16px (mobile) | Space between columns |
| Margin | 32px (desktop), 16px (mobile) | Page edge spacing |

### Container Widths

```
┌─────────────────────────────────────────────────────────────┐
│                        1536px (2xl)                         │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                    1280px (xl) - max                  │  │
│  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  │              1024px (lg) - content               │  │  │
│  │  └─────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Breakpoints

| Breakpoint | Width | Columns | Gutter | Behavior |
|------------|-------|---------|--------|----------|
| Mobile | < 640px | 4 | 16px | Stack layouts |
| sm | 640px+ | 6 | 16px | Two-up cards |
| md | 768px+ | 8 | 20px | Side nav appears |
| lg | 1024px+ | 12 | 24px | Full desktop |
| xl | 1280px+ | 12 | 24px | Max container |
| 2xl | 1536px+ | 12 | 24px | Centered content |

### Section Spacing

| Between | Desktop | Tablet | Mobile |
|---------|---------|--------|--------|
| Major sections | 120px | 80px | 64px |
| Subsections | 64px | 48px | 40px |
| Content blocks | 48px | 32px | 24px |
| Inline elements | 24px | 20px | 16px |

### Common Layouts

**Hero Section:**
```
┌────────────────────────────────────────────┐
│                                            │
│             [Full-bleed image]             │
│                                            │
│      ┌─────────────────────────────┐       │
│      │    Centered headline        │       │
│      │    Centered subhead         │       │
│      │         [CTA]               │       │
│      └─────────────────────────────┘       │
│                                            │
└────────────────────────────────────────────┘
```

**Room Cards (3-column):**
```
┌──────────────┬──────────────┬──────────────┐
│   [image]    │   [image]    │   [image]    │
│   Title      │   Title      │   Title      │
│   Desc       │   Desc       │   Desc       │
│   $XXX       │   $XXX       │   $XXX       │
└──────────────┴──────────────┴──────────────┘
```

**Content + Image (Split):**
```
┌──────────────────────┬────────────────────┐
│                      │                    │
│   Headline           │                    │
│   Body text          │      [Image]       │
│   Body text          │                    │
│        [CTA]         │                    │
│                      │                    │
└──────────────────────┴────────────────────┘
```

---

## Image Guidelines

### Style Direction

| Aspect | Guideline |
|--------|-----------|
| Lighting | Warm, natural light; golden hour preferred |
| Mood | Inviting, intimate, lived-in luxury |
| Color | Warm tones; avoid cool/clinical |
| Composition | Human scale; show context |
| Focus | Soft focus backgrounds; sharp subjects |

### Aspect Ratios

| Usage | Ratio | Dimensions (examples) |
|-------|-------|----------------------|
| Hero | 16:9 | 1920×1080, 2560×1440 |
| Room cards | 3:2 | 600×400, 900×600 |
| Gallery | 4:3 | 800×600, 1200×900 |
| Thumbnails | 1:1 | 200×200, 400×400 |
| Portrait | 2:3 | 400×600, 600×900 |

### Image Treatments

| Type | Treatment |
|------|-----------|
| Hero | Gradient overlay: `linear-gradient(to bottom, rgba(30, 58, 95, 0.4), rgba(30, 58, 95, 0.7))` |
| Cards | Subtle warm filter; slight desaturation |
| Gallery | Consistent white balance across set |
| Hover | Scale 1.02-1.05 with ease-out transition |

### Image Performance

| Context | Max File Size | Format |
|---------|---------------|--------|
| Hero | 300KB | WebP with JPEG fallback |
| Cards | 80KB | WebP |
| Gallery | 150KB | WebP |
| Thumbnails | 20KB | WebP |

### Photography Direction

**Room Photography:**
- Show morning light streaming through windows
- Include lifestyle elements (book, coffee cup, flowers)
- Shoot from guest perspective, not brochure angles
- Capture unique architectural details

**Experience Photography:**
- People enjoying spaces (not posed)
- Food/drinks styled naturally
- Rooftop views at golden hour
- Detail shots of art collection

**About Page Photography:**
- James & Clara in candid moments
- Restoration process (archival feel)
- Architectural details of mansion
- Charleston neighborhood context

---

## Accessibility Standards

### Color Contrast

| Element | Minimum Ratio | Standard |
|---------|---------------|----------|
| Body text | 4.5:1 | WCAG AA |
| Large text (24px+) | 3:1 | WCAG AA |
| UI components | 3:1 | WCAG AA |
| Decorative | No requirement | — |

### Verified Contrast Pairs

| Foreground | Background | Ratio | Pass |
|------------|------------|-------|------|
| `linden-800` (#102A43) | `white` | 14.5:1 | AAA |
| `linden-600` (#1E3A5F) | `white` | 9.5:1 | AAA |
| `linden-500` (#334E68) | `white` | 6.8:1 | AA |
| `white` | `teal-600` (#0891B2) | 4.6:1 | AA |
| `white` | `linden-600` (#1E3A5F) | 9.5:1 | AAA |
| `sand-800` (#6F4A30) | `sand-100` (#FAF0E6) | 5.2:1 | AA |

### Interactive Elements

| Requirement | Specification |
|-------------|---------------|
| Touch target | Minimum 44×44px |
| Click target | Minimum 44×44px |
| Focus ring | 2px solid with 2px offset |
| Focus visible | `outline: 2px solid var(--color-teal-600); outline-offset: 2px;` |
| Hover state | Visual change within 150ms |

### Keyboard Navigation

| Key | Action |
|-----|--------|
| Tab | Move to next focusable element |
| Shift+Tab | Move to previous focusable element |
| Enter | Activate buttons, links |
| Space | Activate buttons, checkboxes |
| Escape | Close modals, dropdowns |
| Arrow keys | Navigate within menus, carousels |

### Screen Reader Support

| Element | Requirement |
|---------|-------------|
| Images | Descriptive `alt` text (< 125 chars) |
| Icons | `aria-label` or hidden if decorative |
| Buttons | Clear, action-oriented labels |
| Forms | Associated `<label>` elements |
| Errors | `aria-live="polite"` announcements |
| Modals | `role="dialog"`, `aria-modal="true"` |

### Motion & Animation

| Preference | Behavior |
|------------|----------|
| Default | Smooth transitions (250ms) |
| `prefers-reduced-motion` | Instant transitions, no parallax |
| Parallax | Disabled when reduced motion |
| Auto-play | Never auto-play video with sound |

### Semantic Structure

```html
<!-- Page structure -->
<header role="banner">
  <nav role="navigation" aria-label="Main">

<main role="main">
  <section aria-labelledby="section-heading">

<footer role="contentinfo">
```

### Heading Hierarchy

| Level | Usage |
|-------|-------|
| `h1` | One per page, main title |
| `h2` | Section titles |
| `h3` | Subsection titles |
| `h4` | Card/component titles |

---

## Component Patterns

### State Indicators

| State | Visual Change |
|-------|---------------|
| Default | Base styling |
| Hover | Background shift, shadow elevation |
| Focus | Teal outline ring |
| Active | Darker background, inset shadow |
| Disabled | 50% opacity, no pointer events |
| Loading | Pulse animation, spinner |

### Error States

| Type | Color | Icon | Message Format |
|------|-------|------|----------------|
| Validation | `error` (#DC2626) | Circle exclamation | "Please [action]" |
| System | `error` (#DC2626) | Triangle warning | "Unable to [action]" |
| Success | `success` (#059669) | Checkmark | "[Action] complete" |

### Loading States

| Context | Indicator |
|---------|-----------|
| Page load | Full-screen spinner with logo |
| Section | Skeleton placeholders |
| Button | Inline spinner, disabled state |
| Image | Blur-up placeholder |

---

## Responsive Behavior Summary

| Component | Mobile | Tablet | Desktop |
|-----------|--------|--------|---------|
| Navigation | Hamburger | Hamburger | Full nav |
| Hero | Shorter (70vh) | Full (100vh) | Full (100vh) |
| Room cards | 1 column | 2 columns | 3 columns |
| Footer | Stacked | 2 columns | 4 columns |
| Booking form | Full-width modal | Centered modal | Slide-in panel |
