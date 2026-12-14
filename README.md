# Portfolio

Personal portfolio of Nshuti Lancelot, a software engineering student and full-stack developer in Kigali, Rwanda.

**Live:** https://nshutilancelot3.github.io/nshuti-portfolio/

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

Every push to `main` deploys to GitHub Pages through `.github/workflows/pages.yml`.
In the repo settings, set **Pages → Source** to **GitHub Actions** once.
