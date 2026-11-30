# MoisesHDAndrade.github.io

Online resume of **Moisés Andrade**, built with Vue 3, Vite and Bootstrap 5, and deployed to GitHub Pages.

- **Standard mode** (`/#/`): a conventional, print-friendly resume.
- **Interactive mode** (`/#/play`): a pixel-art version. It's a placeholder for now, and the game is planned.

## Development

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
npm run preview
```

## Editing the resume

All content lives in [`src/data/resume.js`](src/data/resume.js). Both modes read from this file.
Dates use `YYYY-MM`. `end: null` means *Present*, and durations are calculated automatically.

## Theme

Bootstrap is customised through Sass variables at the top of
[`src/assets/styles/main.scss`](src/assets/styles/main.scss). That file also holds the print styles.

## Project structure

```
src/
├── data/resume.js          # single source of truth
├── views/
│   ├── StandardView.vue    # conventional resume
│   └── InteractiveView.vue # pixel mode (lazy-loaded route)
├── components/standard/    # navbar, sidebar, sections, experience items
├── stores/app.js           # shared state (e.g. visited sections for the game)
└── utils/date.js
```

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes `dist/`.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Roadmap: interactive mode

1. Add a game engine (e.g. Phaser 3) under `src/game/`, mounted inside `InteractiveView.vue`.
2. Build a top-down pixel world where each building is a resume section.
3. The game emits events, and Vue shows the content in overlay panels that read from `resume.js`.
4. Add touch controls, sound with a mute toggle, and an achievement for visiting every section.
