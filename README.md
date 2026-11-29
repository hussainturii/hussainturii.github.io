# Hussain Raza — portfolio

A responsive, static portfolio for computer vision, embedded AI, agent systems, and coastal change research.

**Live site:** https://hussainturii.github.io

## Run locally

Node.js 22 or later is sufficient. No package installation or external runtime services are required.

```sh
npm run build
npm run check
npm run dev
```

Open http://127.0.0.1:4173. Re-run the build after editing source files, then refresh the browser.

## Edit the content

- `content/projects.json`: project summaries, technology lists, source links, case-study text, and scope.
- `content/research.json`: verified publication citation, progress date, and reported alignment/model comparison values.
- `scripts/research.mjs`: publication display, homepage research updates, and the detailed coastal research case study.
- `scripts/build.mjs`: homepage, coastal research page, shared navigation/footer, metadata, sitemap, and generated case studies.
- `styles.css`: typography, responsive layout, visual system, and system illustrations.
- `main.js`: accessible navigation, project filters, email copying, and section navigation state.
- `assets/`: local images and font assets. See `assets/SOURCES.md` for provenance.

Generated pages are written to `_site/`, which is ignored in Git. Do not edit generated files directly.

## Deployment

The workflow in `.github/workflows/pages.yml` builds and validates the site, then deploys `_site/` using GitHub Pages. In repository **Settings → Pages**, the build source must be **GitHub Actions**. Push to `main` to deploy. The repository should be named `hussainturii.github.io` for the root user-site address.

The site has no analytics, cookies, server database, third-party scripts, or contact-form service. Contact links open email, GitHub, or LinkedIn. Fonts and images are served locally.

## Content boundaries

The coastal page distinguishes the earlier co-authored publication from the later ongoing Siamese-UNet extension. Illustrative diagrams are labeled as illustrations. PunkOS's screenshot is a recorded historical replay; Gaussian and coastal figures are real notebook outputs. The case studies describe prototype scope rather than claiming clinical validation, production readiness, or unsupported accuracy.
