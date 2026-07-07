# Hriday Jain — Portfolio Universe

Not a portfolio website. An interactive digital universe.

Nine handcrafted worlds orbit a living energy core — each one a chapter of the
journey: home, timeline, projects, skills, education, experience, leadership,
achievements and a comm station. Visitors fly between worlds instead of
scrolling through sections.

Built from the design brief in [PROMPT.md](./PROMPT.md).

## Stack

- **Next.js 15 + React + TypeScript**
- **Three.js + React Three Fiber + Drei** — the universe itself
- **@react-three/postprocessing** — bloom, vignette
- **GSAP** — cinematic camera flights
- **TailwindCSS v4** — HUD & holographic panels
- Custom GLSL fresnel shaders for atmospheres and the core halo

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## How to explore

| Action | Result |
| --- | --- |
| `ENTER THE UNIVERSE` | cinematic fly-in from deep space |
| Click a planet (or the nav) | camera lands, holographic panel opens |
| Scroll / wheel | travel to the next world |
| `Esc` or `✕ ORBIT` | return to orbit view |
| Move the mouse | camera parallax |

### Secrets

- Open the developer console.
- Try the Konami code (`↑ ↑ ↓ ↓ ← → ← → B A`).
- Click the core five times.

## Editing content

All copy, projects, skills, timeline and links live in one file:
[`src/data/worlds.ts`](src/data/worlds.ts). Update GitHub/live URLs,
project summaries and identity links there — no scene code changes needed.

Scene architecture:

```
src/components/
├── Experience.tsx        # state machine: boot → intro → explore, HUD + overlays
├── scene/
│   ├── Scene.tsx         # stars, nebula, core, constellation links, post FX
│   ├── Planet.tsx        # 9 procedural planet variants + hover/click
│   ├── CameraRig.tsx     # GSAP intro + focus flights, mouse parallax
│   └── materials.ts      # fresnel glow shader
├── ui/
│   ├── Boot.tsx          # boot sequence + title
│   ├── HUD.tsx           # star-map nav, status bar
│   └── WorldOverlay.tsx  # per-world holographic content panels
└── hooks/useEasterEggs.ts
```
