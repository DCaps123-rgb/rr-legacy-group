<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# RR Legacy Group — Agent Instructions

This document gives an autonomous coding agent the full context needed to continue work on the **RR Legacy Group premium landing page** without the owner present.

---

## Project Overview

**`rr-legacy-premium/`** is the high-fidelity Next.js version of the RR Legacy Group landing page. It features a dark luxury aesthetic with 3D Three.js visuals, cinematic animations, and smooth scroll behaviour.

**Root-level files** (`index.html`, `styles.css`, `script.js`) are the older plain-HTML landing page. Do not touch them unless explicitly asked.

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| Next.js | 16.2.4 | Framework |
| React | 19.2.4 | UI |
| TypeScript | ^5 | Type safety |
| Tailwind CSS | ^4 | Styling |
| Three.js | ^0.184.0 | 3D graphics |
| @react-three/fiber | ^9.6.0 | React renderer for Three.js |
| @react-three/drei | ^10.7.7 | Three.js helpers |
| Framer Motion | ^12.38.0 | UI animations |
| GSAP | ^3.15.0 | Complex timeline animations |
| Lenis | ^1.3.23 | Smooth scroll |

---

## Commands

Always run these from **`rr-legacy-premium/`**, not the workspace root.

```bash
cd rr-legacy-premium

npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build — must pass before considering work done
npm run lint     # ESLint — fix all errors before finishing
```

**Verify the build passes (`npm run build`) before marking any task complete.**

---

## Folder Structure

```
app/
  layout.tsx          # Root layout, metadata, fonts
  page.tsx            # Page composition — assembles all sections
  globals.css         # Tailwind base + custom CSS variables

components/
  Navbar.tsx
  Footer.tsx
  SmoothScrollProvider.tsx
  sections/
    HeroSection.tsx
    OperatingModelSection.tsx
    FlagshipInitiativesSection.tsx
    PhilosophySection.tsx
    ClosingCTASection.tsx

three/
  components/
    Scene3D.tsx         # Canvas setup, camera, lighting, controls
    CoreObject.tsx      # Central 3D object in hero
    AmbientParticles.tsx

lib/
  constants.ts          # Colours, animation timings, site config
  smoothScroll.ts       # Lenis helpers

public/               # Static assets
```

---

## Design System

### Colour Tokens (defined in `lib/constants.ts` and Tailwind)

| Token | Hex | Usage |
|---|---|---|
| `obsidian` | `#07090D` | Primary background |
| `carbon` | `#0F131A` | Secondary background |
| `slateSteel` | `#1A2230` | Cards, borders |
| `deepEmerald` | `#0D8C6D` | Accent / active |
| `electricBlue` | `#2F80ED` | Accent / CTA |
| `mutedGold` | `#A67C38` | Premium accent |
| `softWhite` | `#F3F5F7` | Primary text |
| `coolGray` | `#A7B0BC` | Secondary text |

Use Tailwind utility classes like `bg-obsidian`, `text-soft-white`, `border-slate-steel`, etc. These are registered in `globals.css` via `@theme`.

### Typography

- Headlines: bold, large (6xl–8xl), gradient text using `bg-clip-text text-transparent`
- Body: `text-cool-gray`, relaxed line-height
- Font: Geist Sans / Geist Mono (loaded via `next/font/google`)

### Animation Conventions

- **Entry animations**: Framer Motion `initial/animate` with `opacity: 0 → 1`, `y: 20–40 → 0`
- **Delays**: stagger children with increments of `0.2s`
- **Easing**: use `EASING.smooth` (`[0.22, 1, 0.36, 1]`) from `lib/constants.ts`
- **3D**: subtle, non-distracting — low rotation speed, no zoom, `opacity-60` overlay

---

## Brand Voice & Content Rules

- **Tone**: premium, authoritative, forward-looking — never casual or playful
- **Tagline**: "Build the future. Operate with precision."
- **Ventures**: HyperFlow AI, AutoIntel, Creative Society (reference these when listing initiatives)
- **No placeholder text** — all copy must be real, on-brand content
- **No Lorem Ipsum** — ever

---

## Code Conventions

- All components are **named exports** (not default)
- `'use client'` directive required on any component using hooks, animations, or browser APIs
- Imports use the `@/` alias (maps to project root)
- Keep Three.js components in `three/` — do not mix them into `components/`
- Animation variants should be defined outside the component render function
- Use `lib/constants.ts` values instead of hardcoding colours or timings

---

## Adding a New Section

1. Create `components/sections/NewSection.tsx` as a named export
2. Add `'use client'` if it uses animations
3. Import and place it in `app/page.tsx` in the correct order
4. Follow the Framer Motion entry-animation pattern used in existing sections
5. Run `npm run build` to verify no TS/lint errors

---

## Known Constraints

- **Next.js 16 / React 19**: APIs differ from older versions. Read `node_modules/next/dist/docs/` before using any Next.js API.
- **Tailwind v4**: config is in `postcss.config.mjs` and CSS `@theme` blocks — not `tailwind.config.js`.
- **@react-three/fiber v9**: uses React 19 concurrent features; avoid legacy render patterns.
- **Lenis**: smooth scroll is provided by `SmoothScrollProvider` — do not initialise a second Lenis instance.

---

## Definition of Done

A task is complete when:
1. The feature/fix is implemented as described
2. `npm run lint` passes with zero errors
3. `npm run build` completes successfully
4. No `any` types introduced without justification
5. All new components follow the conventions above
