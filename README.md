# DFSIN Newsletter

Static HTML archive and publishing workspace for **The OC Voice** newsletter.

## Requirements

- Node.js 20.19 or newer
- npm

## Develop

```bash
npm install
npm start
```

The site is served at `http://127.0.0.1:8080`. Newsletter files live in `public/`, for example `http://127.0.0.1:8080/2026/12-dec.html`.

`npm start` watches the HTML files and rebuilds `public/build/tailwind.css` as classes change.

## Production CSS

```bash
npm run production
```

The compiled stylesheet is committed at `public/build/tailwind.css` so the static archive can be deployed without a Node build step.

Tailwind CSS v4 is configured in `public/tailwind.css`. The brand palette, legacy blue aliases, print rules, and the newsletter-specific gradient live there.

## Export a PDF

Start the local server first, then pass a newsletter path relative to `public/`:

```bash
npm run pdf -- 2026/12-dec.html
```

The PDF is written to `screenshots/12-dec.pdf`. Pass an output path as the second argument and optional page ranges as the third:

```bash
npm run pdf -- 2026/12-dec.html screenshots/december-2026.pdf 1-3
```
