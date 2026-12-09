# Aryan Maheshwari — Portfolio

A React + TypeScript portfolio with a cozy interactive 3D room and a comic-style website. Built with Vite, Three.js, React Three Fiber, and Drei.

## Development

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Click the monitor to approach the screen, zoom uniformly into the page, and smoothly fit the browser's aspect ratio. Back to room or Escape reverses the transition. The 3D render loop pauses while the portfolio is full-screen. Reduced-motion preferences skip the animations.

The room includes bounded camera navigation, a sleeping cat, animated steam, warm lighting, and a modeled Manhattan-inspired skyline. It uses procedural geometry and textures; Blender is not required. The model-export control generates a GLB from the live scene. A current optional snapshot is included in `public/models/studio-desk-album.glb`.

## Production

```sh
npm run build
npm run preview
```

The build type-checks the project, bundles the client, pre-renders `/portfolio/` into HTML, and runs site checks. Cloudflare Pages deploys `dist`; Node 22 is specified. See [SEO.md](SEO.md) for indexing and domain details.

The direct `/portfolio/` route renders the same website without loading the 3D bundle. It is usable without JavaScript and supplies crawlable content and social metadata. Returning to the room loads `/`.

## Main source files

- `src/App.tsx`: room-to-portfolio transition and camera/DOM handoff.
- `src/scene/`: room, camera, models, city, cat, coffee, and lighting.
- `src/portfolio/Portfolio.tsx`: portfolio structure and navigation.
- `src/portfolio/IsthmusFeature.tsx`, `BigScreenFeature.tsx`, and `RacingFeature.tsx`: project features.
- `src/portfolio/Experience.tsx`: one comic card per employer, grouped roles, and term badges.
- `src/desktop/resumeData.ts`: resume-derived work and project details.
- `src/portfolio/StaticPortfolio.tsx` and `src/entry-portfolio.tsx`: static/hydrated route.
- `scripts/prerender.mjs`, `site-config.mjs`, and `check-site.mjs`: HTML, metadata, sitemap, and build validation.

## Assets

Images are stored locally as optimized WebP files. Asset notes in `public/comic`, `public/isthmus`, `public/big-screen`, and `public/racing` document the supplied photos, generated artwork, and font license. Only current release assets are deployed; the earlier local reference artwork and historical models are not required.

`npm run prepare:assets` creates web versions from any original PNGs present in those folders and generates favicon sizes and the social card. Original source PNGs are retained in the development workspace; committed WebP files are ready to use without reprocessing.

`npm run lint` runs Oxlint. Existing Three.js mutation warnings are advisory. `npm run check:site` validates a completed production build.
