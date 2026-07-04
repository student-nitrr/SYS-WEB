# SYSTEM DESIGN COHORT Website

A premium, no-scroll, multi-page website for **SYSTEM DESIGN COHORT**, mentored by **PRADEEP KUMAR**.

## Pages

- `index.html` — Home and educator overview
- `dsa.html` — DSA resources and interactive learning dashboard
- `cohort.html` — Cohort promotions and live-class gallery
- `mentorship.html` — 1:1 mentorship program
- `reviews.html` — Student reviews and outcome previews
- `testimonials.html` — Full success testimonials

## Run locally

### Simple method
Open `index.html` in a modern browser.

### Recommended method
From the project folder, run:

```bash
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

## Customize

- Replace images in `assets/images/` while keeping the same filenames.
- Edit text inside the HTML files.
- Update colors and layout variables in `css/styles.css`.
- The inquiry forms are front-end demos. Connect them to Formspree, a custom API, Firebase, or another backend before deployment.

## Deploy

The folder can be deployed directly to GitHub Pages, Netlify, Vercel, or any static web host.
