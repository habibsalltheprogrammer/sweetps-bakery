# Sweet P's Bakery — Website

A complete, mobile-friendly website built for **Sweet P's Bakery** (23 Syke Street, Freetown, Sierra Leone), a custom cake and baked goods business that currently only has Facebook/Instagram pages.

## What's included
A proper multi-page site, sharing one stylesheet and script:
- `index.html` — Home: hero, story teaser, creations teaser, ordering process, CTA
- `about.html` — Our Story: full bakery story + values
- `menu.html` — Creations: full menu broken into categories
- `gallery.html` — Gallery: full photo grid
- `reviews.html` — Reviews: customer testimonials
- `contact.html` — Contact &amp; Order: contact details + WhatsApp order form
- `styles.css` — all styling (no build step required)
- `script.js` — mobile nav toggle + WhatsApp order form handoff
- `netlify.toml` — Netlify config

No frameworks, no build process — pure HTML/CSS/JS, so it's instantly deployable. Every page shares the same header, footer and design system, with the active page highlighted in the nav.

## Real business details already wired in
- Address: 23 Syke Street, Freetown
- Phone / WhatsApp: +232 75 132238
- Email: sweetpsbakerysl@gmail.com
- Instagram: @sweetpsbakery_sl
- Facebook: facebook.com/sweetpsbakerysl

The "Order a Cake" form and floating WhatsApp button pre-fill a WhatsApp message with the customer's details — no backend/server needed.

## ⚠️ Before going live, swap the placeholder photos
The hero, gallery and menu currently use **stock photos from Unsplash** (clearly generic cakes) since I don't have access to the bakery's real product photos. Replace the `img src` and `background-image` URLs in `index.html` with real photos of Sweet P's actual cakes (from their Instagram/Facebook) for an authentic result.

## Deploy to Netlify (easiest — drag & drop, ~2 minutes)
1. Go to https://app.netlify.com/drop
2. Drag the whole `sweetps-bakery` folder into the browser window
3. Netlify gives you a live URL immediately (e.g. `random-name.netlify.app`)
4. Optional: In Site settings → Domain management, add a custom domain like `sweetpsbakery.com`

## Deploy to Vercel
1. Install the CLI: `npm i -g vercel`
2. From inside this folder, run: `vercel --prod`
3. Follow the prompts (no build command needed — it's static)

## Deploy via GitHub (recommended for future updates)
1. Push this folder to a new GitHub repository
2. In Netlify or Vercel, choose "Import from Git" and select the repo
3. Leave the build command empty and set the publish directory to `.`
4. Every future `git push` automatically redeploys the site

## Suggested next steps
- Swap in real photos (see above)
- Add Google Maps embed for the Syke Street location
- Add a simple online payment/deposit link if taking pre-orders
- Set up a custom domain (e.g. sweetpsbakery.sl or .com)
