# The Teuila Tables — Website

Luxury dessert & brunch catering website for **The Teuila Tables (Teuilabits)**, Nevada · [@theteuila_tables](https://www.instagram.com/theteuila_tables)

Designed & developed by [Nexora Digital LLC](https://www.nexoradigital.live).

## Stack

Fast static site (HTML, CSS and vanilla JS, no build step) plus one Vercel serverless function for email.

```
index.html            Single-page site: hero, about, founder, services, events, menu, how-it-works,
                      packages, gallery, reviews, booking wizard, policies, Instagram, contact
privacy.html, terms.html, 404.html
assets/js/content.js  ← ALL editable content (menu, packages, gallery, policies, reviews, contact info)
assets/js/main.js     Interactions (menu filters, wishlist, gallery lightbox, 5-step booking wizard…)
assets/css/styles.css Design system (blush / ivory / champagne gold / berry / espresso)
api/inquiry.js        POST /api/inquiry → emails owner + customer confirmation via Resend
vercel.json, robots.txt, sitemap.xml
```

## Deploy (Vercel)

1. Import `theteuila_tables` in Vercel. Framework preset: **Other**. No build command or output directory is needed.
2. Add the environment variables below to turn on email. Without them the site runs in **demo mode**: forms validate, and visitors are offered "Copy my request" plus an Instagram DM instead.

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | API key from resend.com |
| `OWNER_EMAIL` | Owner's inbox for new inquiries |
| `FROM_EMAIL` | Verified sender, e.g. `The Teuila Tables <hello@domain.com>` |

3. When a custom domain is connected, replace `https://theteuila-tables.vercel.app` in `index.html` (canonical, OG tags, JSON-LD), `robots.txt` and `sitemap.xml`.

## Before going live (owner approval needed)

- [ ] Owner email, phone and business hours → `content.js › business`
- [ ] Founder photo and bio → `content.js › founder` (put the photo in `assets/img/`)
- [ ] Package names, inclusions, guest capacity and prices → `content.js › packages`
- [ ] Booking policies wording → `content.js › policies`
- [ ] Real customer reviews only → `content.js › reviews`, plus `googleReviewUrl`
- [ ] Confirm Reno/Sparks service area before adding city-specific SEO
- [ ] Set `demoMode: false` in `content.js` to remove the preview ribbon
- [ ] Review the privacy and terms drafts

Bookings are never auto-confirmed. Every inquiry is emailed to the owner for approval.

## Roadmap (phase 2)

Customer portal, owner dashboard and Stripe deposits (Supabase auth + database, Stripe Checkout). Live payments stay disabled until the owner approves pricing and policies.
