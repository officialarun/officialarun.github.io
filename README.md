# Portfolio

React + Vite + Framer Motion.

```bash
npm install
npm run dev       # local development
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Editing content

- All text, links, projects, services and experience: `src/content.js`
- Images: put them in `public/` and reference them by file name in `src/content.js`
- Portrait: use a transparent-background PNG or WebP. The two portrait images must be the same size and aligned.
- Colours and layout: `src/styles.css`

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages (see `.github/workflows/deploy.yml`).
