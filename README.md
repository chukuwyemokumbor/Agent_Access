# Benin City Property Agent Website

A fast, mobile-friendly landing page for a property agent in Benin City, Edo State. Visitors can browse homes, land and shops for rent or sale, filter by area and type, view each listing with a photo gallery, and get in touch through an enquiry form, a phone call or WhatsApp.

Built with Next.js and TypeScript.

![Home page](docs/screenshots/home.png)

| Listings with filters | Property page |
| --- | --- |
| ![Listings with rent/sale tabs and filters](docs/screenshots/listings.png) | ![Property page with gallery and enquiry box](docs/screenshots/property.png) |

<p align="center">
  <img src="docs/screenshots/mobile.png" alt="The site on a phone" width="280" />
</p>

## Features

- **Quick search in the hero:** rent or buy, property type and area. It works even before JavaScript loads.
- **Listings with filters:** For rent / For sale tabs, type, area and price sorting. Filters live in the URL, so a filtered view can be shared as a link.
- **Prices in naira:** rent shown per year, as is usual in Benin City.
- **A page for every property:** a photo gallery with thumbnails and arrow-key support, key facts, features, and an enquiry box with WhatsApp and call buttons. Each page is built ahead of time, so it loads fast.
- **Areas covered:** GRA, Ugbowo, Sapele Road, Airport Road, Ikpoba Hill, Uselu, Ekenwan Road and Upper Sakponba. Each links to its listings.
- **Services and how it works, plus testimonials.**
- **Enquiry form:** validated on the server, including Nigerian phone numbers. It uses a Next.js Server Action with a spam honeypot and works without JavaScript.
- **WhatsApp everywhere:** pre-filled messages that name the property, plus a floating chat button.
- **SEO:**
  - page titles and descriptions
  - social preview images generated for every listing, which show when a link is shared on WhatsApp
  - a sitemap and robots.txt
  - schema.org data (`RealEstateAgent`, `RealEstateListing`)
- **Mobile first and accessible:**
  - a mobile menu
  - colour contrast checked against WCAG AA
  - a skip link and full keyboard support
  - respects `prefers-reduced-motion`

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, Server Actions, static generation, `next/og` images)
- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- Plain CSS with custom properties, and SVG illustrations (no UI library)

## Getting started

You need [Node.js](https://nodejs.org/) 20.9 or newer.

```bash
git clone https://github.com/chukuwyemokumbor/Agent_Access.git
cd Agent_Access
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds for production |
| `npm start` | Runs the production build |
| `npm run lint` | Runs ESLint |

## Before going live

This repo ships with **placeholder content**. Replace it with the agency's real details:

| What | Where |
| --- | --- |
| Agency name, phone, WhatsApp number, email, address, hours, website URL | [`src/data/site.ts`](src/data/site.ts) |
| Property listings | [`src/data/properties.ts`](src/data/properties.ts) |
| Testimonials (the included ones are **samples**; use only real reviews, with permission) | [`src/data/testimonials.ts`](src/data/testimonials.ts) |
| Areas covered | [`src/data/options.ts`](src/data/options.ts) |

**Photos:** listings use drawn illustrations so the repo contains no images it doesn't have the rights to. To use real photos, add them under `public/` and render them with `next/image` in [`src/components/SceneArt.tsx`](src/components/SceneArt.tsx).

**Enquiries:** when running locally, each enquiry is saved as a line in `data/enquiries.jsonl` (ignored by git) and logged to the console. On a host like Vercel the file can't be written, so connect an email or database service in [`src/lib/server/enquiries.ts`](src/lib/server/enquiries.ts).

## Project structure

```
src/
├── app/
│   ├── actions/enquiry.ts      Server Action for the enquiry form
│   ├── properties/[slug]/      Property pages and their social preview images
│   ├── layout.tsx              Site-wide metadata, skip link, WhatsApp button
│   ├── page.tsx                The landing page
│   ├── opengraph-image.tsx     Social preview for the home page
│   ├── sitemap.ts, robots.ts
│   └── globals.css             Colours and all styles
├── components/                 Header, hero, listings, filters, gallery, services, areas, contact…
├── data/                       Agency details, listings, areas, testimonials
└── lib/                        Price formatting, enquiry validation, preview-image layout
```
