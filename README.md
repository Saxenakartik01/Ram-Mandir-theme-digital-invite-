# Akash & Drashti Wedding Invitation (React)

A React + TypeScript + Vite + Tailwind CSS v4 conversion of the supplied HTML invitation.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Project structure

```text
wedding-invitation-react/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   └── cloudscape.tsx
│   │   ├── BroomBride.tsx
│   │   ├── Events.tsx
│   │   ├── Footer.tsx
│   │   ├── Gallery.tsx
│   │   ├── Hero.tsx
│   │   ├── Patrika.tsx
│   │   ├── RSVP.tsx
│   │   └── Venue.tsx
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── postcss.config.js
```

## Add your local images

The original HTML referenced Framer-hosted image URLs. Those URLs are kept in the components so the design can display immediately. To use your own optimized images, put them in `public/images/` and replace the relevant `src` values with paths such as `/images/hero-bg.webp`, `/images/patrika-bg.webp`, `/images/events-bg.webp`, `/images/bride.webp`, `/images/groom.webp`, `/images/broom-bride-bg.webp`, `/images/gallery/image-1.webp`, `/images/venue-bg.webp`, and `/images/rsvp-bg.webp`.

## Configure RSVP

Open `src/components/RSVP.tsx` and set `WHATSAPP_NUMBER` to the WhatsApp number including country code, without a plus sign or spaces. The form will then open WhatsApp with the guest's RSVP details.

## Content to verify

The source HTML contained placeholder venue text and generic location labels, so these are preserved. Confirm the venue address, map coordinates, family details, event date and event timings before publishing. The event date in the source is 29 August 2026.
# Kartik.1
