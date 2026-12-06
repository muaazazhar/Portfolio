# Muaaz Azhar — Portfolio

Single-page portfolio built with Create React App, deployed to GitHub Pages at
<https://muaazazhar.github.io/Portfolio/>.

## Run locally

```bash
npm ci
npm start            # dev server on http://localhost:3000
```

Production build (identical to what CI runs; lint warnings fail the build):

```bash
CI=true npm run build
```

To preview the build under the same `/Portfolio/` sub-path GitHub Pages uses:

```bash
mkdir -p /tmp/pages && ln -sfn "$PWD/build" /tmp/pages/Portfolio
python3 -m http.server 5050 --directory /tmp/pages   # open http://localhost:5050/Portfolio/
```

## Deploy

GitHub Pages serves the `gh-pages` branch. `npm run deploy` builds and pushes `build/` to it:

```bash
npm run deploy
```

## Configuration decisions

- **Base path** comes from `homepage` in `package.json`; CRA prefixes every asset with
  `/Portfolio/`. There is no client-side router (sections are `#` anchors), so no 404
  fallback or HashRouter is needed.
- **Fonts** are self-hosted (`@fontsource-variable/archivo`, width + weight axes) and
  bundled by webpack, so they resolve under the sub-path with no third-party request.
- **Animation** uses [Motion](https://motion.dev) (`motion/react`) with `LazyMotion`;
  the animation features load as a separate chunk after first paint (`src/motionFeatures.js`).
  `MotionConfig reducedMotion="user"` plus explicit `useReducedMotion` checks turn off
  parallax, scroll-scrubbed entrances, the hero request loop and the screenshot autoplay.
- **Contact form** sends through EmailJS from the browser. The EmailJS key in
  `Contact.jsx` is a *public* key meant for client code; restrict allowed origins in the
  EmailJS dashboard.
- **Content** lives in the `constants.js` / `*Data.js` file next to each section
  (`Projects/constants.js`, `Experience/experienceData.js`, `Skils/constants.js`,
  `About/constants.js`, `Contact/contactData.js`). Years of experience are computed from
  the start date in `About/getExperience.js`.

## Design system

Tokens are in `src/index.css`: lichen paper `#E7EAE2`, ink `#121614`, teal accent, and a
signal amber reserved for the "request" motif (hero diagram, timeline rail, scroll
progress, active thumbnails). One typeface, Archivo, used at 125% width for display and
100% for text.
