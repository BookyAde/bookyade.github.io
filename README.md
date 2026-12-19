# BOOKYADE portfolio

Portfolio of Alabi Winner Ojichukwu (BOOKYADE), built with [Astro](https://astro.build) as a static site for GitHub Pages.

## Develop

```bash
npm ci
npm run dev        # local server at http://localhost:4321
npm run build      # static build into dist/, then copies preserved prototype routes
npm run check:links  # checks internal links, image alt text and sensitive strings in dist/
```

## Structure

```
src/
  assets/work/    sanitised project screenshots (see docs/screenshot-register.md)
  components/     Header, Footer, ProjectCard, Screenshot, Pathways, CtaBand
  data/           site details, projects and experience (content lives here)
  layouts/        BaseLayout with SEO, Open Graph and structured data
  pages/          Home, About, Projects (+ case studies), Services, Research, Writing, Contact, 404
  styles/         design tokens and global styles
public/           favicon, Open Graph image, robots.txt
scripts/          copy-legacy.mjs (preserves /rride/), check-build.mjs
rride/            original ride-hailing prototype, copied unchanged into the build
```

The files from the previous single-page site (`index.html`, `styles.css`, `assets/`, `bsp-admin/`) are kept in the repository untouched but are not part of the new build.

## Deploy

`.github/workflows/deploy.yml` builds and publishes on pushes to `main`. Before the first deploy, set **Settings → Pages → Source** to **GitHub Actions**.
