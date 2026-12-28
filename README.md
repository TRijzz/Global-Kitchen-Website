# Global Kitchen Center

Responsive Next.js catalog and enquiry website. Product photos are supplied by the business. Names, descriptions and available color choices are draft catalog content in `lib/catalog.js` and should be confirmed before publishing. The GLB models are approximate interpretations of the photos.

## Run locally

Install Node.js 20 or newer, then run:

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Business details

Copy `.env.example` to `.env.local` and fill in the business WhatsApp number with its country code, phone, email and exact map URL. WhatsApp enquiries need the number to reach the business directly. The map defaults to Kathmandu until an exact link is supplied.

The optional `OPENAI_API_KEY` enables the server chat assistant. Without it, the assistant answers from the local catalog with a simple fallback. Product prices and stock are not provided. Add confirmed details to the catalog when available.

## Deployment

Import this folder into Vercel as a Next.js project. Set the environment variables in the project settings and deploy. When importing the parent repository, select `global-kitchen-center` as the root directory.

## Artwork

Photos live in `public/products`. Models live in `public/models` and can be regenerated with `npm run models`. Model profiles are editable in `scripts/models.mjs`. Garden artwork is drawn in `components/Garden.jsx`. The scroll sequence respects reduced motion preferences.
