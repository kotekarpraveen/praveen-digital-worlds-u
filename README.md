# Praveen / Digital Worlds

An experimental portfolio for Praveen Kotekar — an editorial, spatial showcase of products, engineering, and creative technology.

## Stack
- React + TypeScript + Vite
- Custom responsive CSS
- Lucide icons
- Three.js for the progressive WebGL hero sculpture
- GSAP + ScrollTrigger for scroll-based reveals

## Development
```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Current implementation
- Editorial hero with a Three.js orbital sculpture and pointer response.
- Progressive enhancement: the page content remains available if WebGL cannot initialize.
- Reduced-motion handling for the hero and CSS interactions.
- Keyboard-operable project tabs (arrow keys, Home, End) with animated project portal panels.
- Capabilities, about, and contact sections with responsive layouts.
- GitHub Actions runs TypeScript checks and a production build on pushes and pull requests to `main`.

## Content accuracy and launch checklist
Project summaries and status labels are working descriptions, not independently verified case studies. Confirm each project's public status, the user's role, architecture, dates, evidence, and public URL before publishing detailed claims. Replace the placeholder contact email and generic LinkedIn destination with confirmed details before launch.

## Verification status
The latest recorded GitHub Actions run passed the configured typecheck and production build. This does not replace browser-based desktop/mobile QA, accessibility review, or deployment verification.
