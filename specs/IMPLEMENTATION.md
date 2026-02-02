# Implementation Plan - The Linden Hotel Website

## Overview

Phased implementation plan for "The Linden" boutique hotel website. Each phase must pass `npm run build` before proceeding.

---

## Phase 0: Project Setup

### Tasks
1. Configure Tailwind CSS 4 `@theme` in `src/app/globals.css`
   - Copy complete `@theme` block from `docs/design/design-tokens.md`
   - Add Google Fonts imports (Playfair Display, Inter)
2. Create directory structure:
   ```
   src/
     app/
       page.tsx           # Home
       rooms/page.tsx     # Rooms
       about/page.tsx     # About
       globals.css        # Tailwind @theme
     components/
       layout/            # Navigation, Footer
       ui/                # Button, Card, Modal
       sections/          # Hero, RoomHighlights, Experiences
   public/
     images/
       hero/              # Hero background images
       rooms/             # Room photos
       gallery/           # About page gallery
       experiences/       # Experience section images
   data/
     rooms.csv            # Room data
   ```
3. Create `data/rooms.csv` with room data

### Verification
```bash
npm run build
```

---

## Phase 1: Layout Components

### Tasks
1. **Navigation** - See `docs/design/component-specs.md#navigation`
   - File: `src/components/layout/Navigation.tsx`
   - Desktop: Logo + nav links + CTA button
   - Mobile: Hamburger menu with slide-out panel
   - Transparent variant for hero overlay

2. **Footer** - See `docs/design/component-specs.md#footer`
   - File: `src/components/layout/Footer.tsx`
   - 4-column grid (Brand, Links, Contact, Social)
   - Responsive: stacked on mobile

3. **RootLayout Update**
   - File: `src/app/layout.tsx`
   - Add Navigation and Footer
   - Configure fonts (Playfair Display, Inter)

### Verification
```bash
npm run build
```

---

## Phase 2: UI Components

### Tasks
1. **Button** - See `docs/design/component-specs.md#buttons`
   - File: `src/components/ui/Button.tsx`
   - Variants: Primary, Secondary, Ghost, Sand
   - Sizes: Small, Medium, Large

2. **RoomCard** - See `docs/design/component-specs.md#room-card`
   - File: `src/components/ui/RoomCard.tsx`
   - Props: image, title, category, description, price, badge
   - Badge variants: Signature, Most Popular, New

3. **ExperienceCard** - See `docs/design/component-specs.md#experience-card`
   - File: `src/components/ui/ExperienceCard.tsx`
   - Props: icon, title, description

4. **BookingModal** - See `docs/design/component-specs.md#booking-modal`
   - File: `src/components/ui/BookingModal.tsx`
   - Form fields: name, check-in, check-out, guests, room preference
   - Slide-in animation

### Verification
```bash
npm run build
```

---

## Phase 3: Home Page

### Tasks
1. **Hero Section** - See `docs/design/component-specs.md#hero-section`
   - File: `src/components/sections/Hero.tsx`
   - Full viewport height, gradient overlay
   - Centered content with CTA

2. **Room Highlights Section**
   - File: `src/components/sections/RoomHighlights.tsx`
   - Display 3 signature rooms (from CSV)
   - Use RoomCard component

3. **Experiences Section**
   - File: `src/components/sections/Experiences.tsx`
   - 3 cards: Rooftop Bar, Art Tours, Private Dining
   - Use ExperienceCard component

4. **Reviews Section**
   - File: `src/components/sections/Reviews.tsx`
   - Guest testimonials with star ratings

5. **Assemble Home Page**
   - File: `src/app/page.tsx`
   - Compose all sections
   - Add BookingModal trigger

### Verification
```bash
npm run build
```

---

## Phase 4: Rooms Page

### Tasks
1. **CSV Data Loader**
   - File: `src/lib/rooms.ts`
   - Parse `data/rooms.csv`
   - TypeScript interface for Room type

2. **Category Filter**
   - File: `src/components/ui/CategoryFilter.tsx`
   - Buttons: All, Suite, Deluxe, Standard
   - Client-side filtering

3. **Pagination**
   - File: `src/components/ui/Pagination.tsx`
   - 6 rooms per page

4. **Rooms Page**
   - File: `src/app/rooms/page.tsx`
   - Grid layout: 1 col mobile, 2 col tablet, 3 col desktop
   - Filter + RoomCard grid + Pagination

### Verification
```bash
npm run build
```

---

## Phase 5: About Page

### Tasks
1. **Story Section**
   - James & Clara Mitchell narrative
   - Hotel philosophy

2. **Gallery** - See `docs/design/component-specs.md#gallery`
   - File: `src/components/ui/Gallery.tsx`
   - Masonry/grid layout
   - Lightbox on click

3. **About Page**
   - File: `src/app/about/page.tsx`
   - Story + restoration journey + gallery

### Verification
```bash
npm run build
```

---

## Phase 6: Polish & Optimization

### Tasks
1. Responsive testing at all breakpoints
2. Accessibility audit (contrast, focus states, alt text)
3. Image optimization (next/image, WebP)
4. Loading states and skeleton placeholders
5. SEO metadata for all pages
6. Final `npm run build` and Lighthouse audit

### Verification
```bash
npm run build
npm run lint
```

---

## Room Data Structure (CSV)

### File: `data/rooms.csv`

```csv
category,room_name,description,price_per_night,capacity,size_sqft,badge,image
Suite,The Charleston Suite,Panoramic harbor view with private balcony and clawfoot tub,450,2,850,Signature,charleston-suite.jpg
Suite,The Garden Suite,Ground floor suite with private garden terrace,380,2,720,,garden-suite.jpg
Deluxe,The Magnolia Room,King bed with restored fireplace and bay window,280,2,550,Most Popular,magnolia-room.jpg
Deluxe,The Azalea Room,Queen bed with courtyard view and reading nook,240,2,480,,azalea-room.jpg
Deluxe,The Palmetto Room,King bed with rooftop access and city view,300,2,520,New,palmetto-room.jpg
Standard,The Jasmine Room,Cozy queen room with garden view,180,2,380,,jasmine-room.jpg
Standard,The Ivy Room,Twin beds with courtyard view,160,2,350,,ivy-room.jpg
Standard,The Wisteria Room,Queen bed with street view and writing desk,190,2,400,,wisteria-room.jpg
```

### TypeScript Interface

```typescript
interface Room {
  category: 'Suite' | 'Deluxe' | 'Standard';
  room_name: string;
  description: string;
  price_per_night: number;
  capacity: number;
  size_sqft: number;
  badge: 'Signature' | 'Most Popular' | 'New' | '';
  image: string;
}
```

---

## Image Requirements

### Source
All images from [Pexels](https://www.pexels.com/) (free stock photos)

### Search Terms
- `boutique hotel room luxury`
- `hotel lobby elegant`
- `rooftop bar night`
- `charleston architecture historic`
- `hotel balcony view`
- `luxury bathroom clawfoot tub`

### Storage Structure
```
public/images/
  hero/
    hero-main.jpg          # 1920x1080, hero background
  rooms/
    charleston-suite.jpg   # 900x600 (3:2 ratio)
    garden-suite.jpg
    magnolia-room.jpg
    azalea-room.jpg
    palmetto-room.jpg
    jasmine-room.jpg
    ivy-room.jpg
    wisteria-room.jpg
  experiences/
    rooftop-bar.jpg        # 800x600 (4:3 ratio)
    art-tour.jpg
    private-dining.jpg
  gallery/
    exterior-1.jpg         # 1200x900 (4:3 ratio)
    lobby-1.jpg
    restoration-1.jpg
    detail-1.jpg
```

### Image Optimization
- Use `next/image` component for automatic optimization
- Provide `width`, `height`, and `alt` props
- Use `priority` for above-fold images (hero)

---

## File Checklist

### Phase 0
- [ ] `src/app/globals.css` - Updated with @theme
- [ ] `data/rooms.csv` - Room data

### Phase 1
- [ ] `src/components/layout/Navigation.tsx`
- [ ] `src/components/layout/Footer.tsx`
- [ ] `src/app/layout.tsx` - Updated

### Phase 2
- [ ] `src/components/ui/Button.tsx`
- [ ] `src/components/ui/RoomCard.tsx`
- [ ] `src/components/ui/ExperienceCard.tsx`
- [ ] `src/components/ui/BookingModal.tsx`

### Phase 3
- [ ] `src/components/sections/Hero.tsx`
- [ ] `src/components/sections/RoomHighlights.tsx`
- [ ] `src/components/sections/Experiences.tsx`
- [ ] `src/components/sections/Reviews.tsx`
- [ ] `src/app/page.tsx` - Complete

### Phase 4
- [ ] `src/lib/rooms.ts`
- [ ] `src/components/ui/CategoryFilter.tsx`
- [ ] `src/components/ui/Pagination.tsx`
- [ ] `src/app/rooms/page.tsx`

### Phase 5
- [ ] `src/components/ui/Gallery.tsx`
- [ ] `src/app/about/page.tsx`

### Phase 6
- [ ] All pages responsive
- [ ] Accessibility verified
- [ ] Images optimized
- [ ] SEO metadata added
