# Pranjali Dimri — interactive 3D portfolio

React + Three.js (react-three-fiber) + Vite + Tailwind.

## Run it
```bash
npm install
npm run dev        # local preview
npm run build      # production build in dist/
```
Deploy the contents of `dist/` to any static host (Netlify, Vercel, Bolt hosting, GitHub Pages…).

## Where things live
- `src/components/About.tsx`  – About Me page (your details; portrait is `public/pranjali-portrait.jpg`)
- `src/data/portfolio.ts`     – planets, project data, orbit layout
- `src/three/`                – 3D scene: camera + launch transition (Scene), planets, starfield, ship, nebula
