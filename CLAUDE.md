# The Linden Hotel - Project Guidelines

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **UI**: React 19, Tailwind CSS 4
- **Language**: TypeScript 5
- **Fonts**: Playfair Display (display), Inter (body)

## Commands
```bash
npm run dev      # Development server (localhost:3000)
npm run build    # Production build
npm run lint     # ESLint check
```

## Design System (IMPORTANT - YOU MUST READ BEFORE CODING)
| Document | Path | Purpose |
|----------|------|---------|
| Tokens | `docs/design/design-tokens.md` | Colors, typography, spacing, Tailwind @theme |
| Style Guide | `docs/design/style-guide.md` | Brand voice, layout, accessibility |
| Components | `docs/design/component-specs.md` | UI component specifications |

## Project Structure
```
src/app/           # Next.js App Router pages
  page.tsx         # Home page
  rooms/page.tsx   # Rooms page
  about/page.tsx   # About page
  globals.css      # Tailwind @theme configuration
data/rooms.csv     # Room data source
```

## Code Style (ALWAYS FOLLOW)
- ALWAYS use design tokens from `design-tokens.md` - NEVER hardcode colors/spacing
- ALWAYS use `font-display` for headlines, `font-body` for text
- ALWAYS ensure 44x44px minimum touch targets
- ALWAYS add `alt` text to images
- NEVER use dark mode - this is a light-theme-only site
- NEVER skip hover/focus states on interactive elements

## Color Quick Reference
| Usage | Tailwind Class |
|-------|----------------|
| Brand primary | `bg-linden-600`, `text-linden-600` |
| Footer bg | `bg-linden-800` |
| Accent | `text-sand-400`, `bg-sand-100` |
| CTA buttons | `bg-teal-600` |

## Component Checklist
- [ ] Navigation: 80px height, sticky, transparent on hero
- [ ] Buttons: Primary (teal), Secondary, Ghost, Sand variants
- [ ] Room Cards: 3:2 image ratio, badge overlay, hover shadow
- [ ] Booking Modal: 480px max-width, slide-in animation
- [ ] Footer: 4-column layout, linden-800 background

## Critical Rules
1. YOU MUST copy the `@theme` block from `design-tokens.md` into `globals.css`
2. YOU MUST use semantic HTML (`<header>`, `<main>`, `<footer>`, `<nav>`)
3. NEVER use inline styles - use Tailwind classes only
4. ALWAYS test responsive breakpoints: sm(640), md(768), lg(1024), xl(1280)
