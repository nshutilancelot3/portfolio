# Portfolio

Personal portfolio of Nshuti Lancelot, a software engineering student and full-stack developer in Kigali, Rwanda.

**Live:** https://portfolio.lancewreal.tech/

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/nshutilancelot3/portfolio)

Plain HTML, CSS and JavaScript with no build step and no dependencies.

## Features

- Responsive layout with a mobile menu (closes on Escape or outside click)
- Project filters (full-stack, offline-first, front-end, infra, hackathon)
- Active section highlighting in the nav, scroll progress bar, back-to-top button
- Animated hero stats and rotating role text
- Accessible: skip link, focus styles, ARIA states, `prefers-reduced-motion` respected
- Works without JavaScript; custom 404 page

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploy

Every push to `main` is copied to the `gh-pages` branch by `.github/workflows/pages.yml`, and GitHub Pages serves that branch at the custom domain in `CNAME` (`portfolio.lancewreal.tech`). DNS: a `CNAME` record for `portfolio` pointing to `nshutilancelot3.github.io`.

### Render

`render.yaml` is a Render Blueprint for a free static site with no build step. Click the **Deploy to Render** button above, or in Render choose **New → Blueprint** and pick this repo. Render then redeploys on every push to `main`.
