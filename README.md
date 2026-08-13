# Izzy Way Elite Car Rental

Locally owned car rental website for the Florida Gulf Coast (Bradenton · Tampa).
Customers browse the real fleet with posted daily rates and request bookings
online; the owner manages inventory and booking requests from a built-in portal.

Built with React, Vite, and Tailwind CSS v4.

## Features

**Public site**
- Hero with animated Gulf Coast styling (sun, waves, license-plate price tags)
- Fleet grid (10 seed vehicles) with type + location filters and real daily rates;
  each car gets an illustrated Gulf Coast picture until a real photo URL is set
  in the owner portal
- Coverage options: three insurance tiers, selectable in the booking flow and
  included in the live price total
- Reviews section — **the seeded testimonials are sample placeholders; replace
  them with real customer reviews in `REVIEWS` in `src/App.jsx`**
- Booking modal with date picker, coverage selector, and live price total
- Locations, FAQ, and SEO-friendly copy for the Bradenton–Tampa market

**Owner portal** (click "Owner portal" · demo passcode: `1234`)
- Add / edit / remove vehicles; toggle Available / Rented
- AI "Auto-fill details": enter a VIN or year/make/model and Claude fills in
  specs, features, and a listing description (optional — needs an API key)
- Booking request inbox: confirm or remove incoming requests

## Development

```bash
npm install
npm run dev
```

## AI auto-fill setup (optional)

Copy `.env.example` to `.env` and set `VITE_ANTHROPIC_API_KEY`. Without a key,
the button shows a friendly message and everything else works normally.

> **Security note:** a `VITE_` key is embedded in the public JS bundle, so
> anyone can extract it from a deployed site. Use a key you're willing to
> expose (low spend limit), or route the call through a small backend/serverless
> function for production.

## Data & auth notes

- Fleet and bookings are stored in the browser's **localStorage** — data is
  per-browser and per-device. For a real multi-device business flow, wire
  `loadKey`/`saveKey` in `src/App.jsx` to a backend or hosted database.
- The owner portal passcode (`1234`) is a client-side demo gate, not real
  security. Change it in `src/App.jsx` and add real auth before relying on it.
- The address, phone number, and email in the footer are placeholders — swap in
  the real business details.

## Production build

```bash
npm run build
npm run preview
```

`dist/` is a static site deployable to Vercel, Netlify, GitHub Pages, etc.
