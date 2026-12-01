# timed

> just a side project

Deployed to GitHub Pages at <https://nathanbland.dev/timed/>. The `base` in
`vite.config.js` is `/timed/` to match; change it if the Pages path changes.

## Requirements

Node 22 or later (see `.nvmrc`).

## Commands

```bash
# development server
npm run dev

# build for production into dist/
npm run build

# serve the built dist/ folder locally (vite preview)
npm run preview

# publish dist/ to the gh-pages branch
npm run deploy
```

## Progressive Web App

The production build is offline-ready. [vite-plugin-pwa](https://vite-pwa-org.netlify.app/)
generates `manifest.webmanifest` and a Workbox service worker; configure both in
`vite.config.js`. Static files such as icons live in `public/`.
