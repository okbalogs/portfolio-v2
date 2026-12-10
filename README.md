# portfolio-v2

Personal portfolio of Balogun Oyinkansola ([okbalogs.tech](https://okbalogs.tech)), designed as an exam paper: each section is a question, with red-pen annotations drawn on scroll.

Built with React 19, Vite and GSAP.

## Scripts

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the built site
npm run lint
npm run cv       # rebuild the CV PDF (needs pdflatex)
```

## How the build works

`npm run build` runs three steps:

1. `vite build`: the client bundle, into `dist/`.
2. `vite build --ssr src/entry-server.jsx`: a server build of the same app, into `dist-ssr/`.
3. `scripts/prerender.mjs`: renders the app to HTML, puts it in place of `<!--app-html-->` in `dist/index.html`, stamps today's date into `dist/sitemap.xml`, then deletes `dist-ssr/`.

The page ships as real HTML (for crawlers and link previews) and React hydrates it in the browser. Anything rendered must therefore give the same output at build time and in the browser. The copyright year, for example, comes from `__BUILD_YEAR__`, defined in `vite.config.js`. Rebuild once a year to update it.

## CV

The downloadable CV is written in LaTeX, based on [Jake's resume template](https://github.com/jakegut/resume), in `cv/resume.tex`. Run `npm run cv` to compile it and copy it to `public/cv.pdf`, then commit the PDF too. Hosts that build the site, such as Vercel, don't have LaTeX, so the site serves the committed PDF. The Contact section links to it.

## Where things live

- `src/data/content.js`: all text and project data.
- `src/components/`: one component per section, plus the pen annotations (`Pen.jsx`).
- `src/lib/motion.js`: scroll-driven reveals and pen strokes.
- `cv/resume.tex`: the CV source.
- `index.html`: meta tags, structured data, and the inline script that sets the theme and skips the preloader before first paint.
