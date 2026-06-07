# Urban Bites Restaurant Website Template

Urban Bites is a complete, reusable restaurant website template built with Next.js App Router, TypeScript, Tailwind CSS, Lucide React, optimized imagery, local data files, and localStorage demo flows.

It is designed to be sellable to restaurants, cafes, burger shops, pizza places, bakeries, BBQ restaurants, desi restaurants, Mexican restaurants, fast-food shops, fine casual brands, and multi-location food businesses.

## Local Setup

1. `npm install`
2. `npm run dev`
3. Open `http://localhost:3000`

## Features

- Mobile-first homepage with announcement bar, sticky header, location selector, hero, best sellers, offers, rewards, reviews, catering, mock social feed, locations, newsletter, and footer
- Interactive menu with categories, search, filters, sort, price range, customizations, and add-to-cart
- Local cart with quantity changes, clear cart, tax, delivery fee, tips, promo codes, pickup/delivery, cart drawer, cart page, checkout, and confirmation receipt
- Reservations, catering inquiries, contact forms, franchise inquiries, rewards signup, and newsletter signup saved to localStorage
- Demo admin dashboard at `/admin` with totals, tables, clear data, and JSON export
- SEO metadata on all major pages plus Restaurant structured data in the root layout
- Central rebranding through `src/data/siteConfig.ts`

## Pages Included

- `/`
- `/menu`
- `/cart`
- `/checkout`
- `/order-confirmation`
- `/reserve`
- `/catering`
- `/locations`
- `/about`
- `/contact`
- `/offers`
- `/rewards`
- `/franchise`
- `/admin`

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- React components
- Lucide React icons
- Local TypeScript data files
- localStorage for demo state

## Folder Structure

- `src/app` - App Router pages and metadata
- `src/components` - Header, footer, shared UI, route-level page components
- `src/context` - Cart, location, and toast providers
- `src/data` - Site config, menu, locations, reviews, offers, FAQs, catering, social feed
- `src/lib` - Formatting, storage, and utility helpers
- `src/types` - Shared TypeScript types

## Customization Guide

Change restaurant name, tagline, contact details, colors, tax, delivery fee, reward rate, ordering links, reservation link, and social links in:

`src/data/siteConfig.ts`

Edit menu items and categories in:

`src/data/menu.ts`

Edit locations in:

`src/data/locations.ts`

Edit offers, reviews, FAQs, catering packages, and mock social feed in:

- `src/data/offers.ts`
- `src/data/reviews.ts`
- `src/data/faqs.ts`
- `src/data/catering.ts`
- `src/data/socialFeed.ts`

## Environment Variables

Copy `.env.example` to `.env.local` when connecting real services. The template works without these values.

## Future Production Integrations

- Stripe checkout
- Toast, Square, ChowNow, or custom ordering
- Google Maps
- WhatsApp ordering
- Email sending
- Instagram feed
- Google reviews
- Supabase, Firebase, Prisma, or another database

## Demo Admin Note

`/admin` is password-free and reads localStorage only. It is a sales/demo panel, not a secure production admin. Connect a real database and authentication before using it with live customer data.

## Deployment

This app can be deployed to Vercel or any Next.js-compatible host. Configure real environment variables in the host dashboard before connecting payments, maps, email, or database providers.

## Final Checklist

- Central restaurant config
- 45 demo menu items
- 5 locations
- 10 reviews
- 8 FAQs
- 6 offers
- 4 catering packages
- 6 mock social cards
- Local cart and checkout
- Local reservations, rewards, catering, contact, newsletter, and franchise forms
- Demo admin dashboard
- Responsive mobile bottom action bar
- SEO metadata and structured data

## Troubleshooting

- If dependencies are missing, run `npm install`.
- If port 3000 is busy, run `npm run dev -- -p 3001`.
- If local demo data looks stale, open `/admin` and use **Clear demo data**.
