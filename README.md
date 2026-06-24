# Propelis Ticket UI

Static prototype for enterprise client ticket management and support analytics.

## Run locally

Open `prototype/index.html` in a browser, or serve the folder:

```bash
cd prototype
npx serve .
```

## Deploy on Vercel

1. Import this repository in [Vercel](https://vercel.com/new).
2. Set **Root Directory** to `prototype`.
3. Leave **Build Command** and **Output Directory** empty (static site).
4. Deploy.

### Logo.dev (optional)

For live brand logos, add environment variables in Vercel and map them in `js/config.js`, or create a local `js/config.local.js` (gitignored) with your Logo.dev publishable key (`pk_...`).

## Stack

- HTML / CSS / Vanilla JavaScript
- GSAP (animations)
- Three.js (background)
- Logo.dev (optional brand logos)
