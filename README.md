# Signature Tattooz

Official website, portfolio gallery, tattoo school, and admin CMS for **Signature Tattooz** — a custom tattoo studio in Hoshiarpur, Punjab (`signaturetattooz.com`).

## Overview

The project is built as a multi-entry Vite + React + TypeScript application backed by Firebase (Authentication, Firestore, Storage, and Analytics):

- **Main Studio Site (`index.html`)** — Studio showcase featuring Hero, About, Services, Gallery preview, Artist Spotlight, Values, Google Reviews / Testimonials, Contact & Booking submission form, and WhatsApp CTA.
- **Full Gallery (`ourgallery/index.html`)** — Dedicated portfolio gallery view with category filtering.
- **Tattoo School (`school.html`)** — Dedicated page for tattoo training and school information, editable via the CMS.
- **Admin Dashboard (`admin.html`)** — Protected studio dashboard (`HashRouter`) for managing bookings, contact submissions, gallery items, Google reviews, services, artists, tattoo school content, analytics, and site settings.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, React Router DOM
- **Styling & Animation:** Tailwind CSS, Framer Motion, `clsx`, `tailwind-merge`
- **Icons & Charts:** Lucide React, Tabler Icons, Recharts
- **Backend & Hosting Services:** Firebase (Auth, Firestore, Storage, Analytics), GitHub Pages

## Project Structure

```text
.
├── .github/workflows/deploy.yml  # GitHub Pages CI/CD workflow
├── public/                       # Static assets, CNAME, robots.txt, sitemap.xml
├── ourgallery/index.html         # Gallery page entry
├── index.html                    # Main studio page entry
├── school.html                   # Tattoo school page entry
├── admin.html                    # Admin dashboard entry
├── firebase.json                 # Firestore & Storage rules configuration
├── firestore.rules               # Firestore security rules
├── storage.rules                 # Firebase Storage security rules
├── FIREBASE_SECURITY.md          # Admin allowlist & security documentation
└── src/
    ├── App.tsx                   # Main studio site
    ├── GalleryApp.tsx            # Full gallery page
    ├── SchoolApp.tsx             # Tattoo school page
    ├── admin/                    # Admin dashboard pages, layout, hooks, providers
    ├── components/               # Shared layout, UI, gallery, and page sections
    ├── data/                     # Static studio content and CMS defaults
    ├── firebase/                 # Firebase initialization, public reads, form submissions
    └── lib/                      # Theme palettes, path helpers, utilities
```

## Getting Started

### Prerequisites

- Node.js 22+ (matches `.github/workflows/deploy.yml`)
- npm

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file from the template:

```bash
cp .env.example .env
```

Populate the `VITE_FIREBASE_*` values in `.env`:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

> **Note:** `src/firebase/config.ts` includes a fallback Firebase web config if `.env` variables are omitted, which is intended for client-side Firebase configuration (not server secrets).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |

## Firebase Security & Admin Access

Public visitors can submit `bookings` and `contactSubmissions` (validated by field allowlists, length checks, and a `website` honeypot field in `firestore.rules`) and read public CMS/gallery/review collections.

Admin dashboard writes and protected reads require an allowlisted admin account:

1. Enable **Email/Password** sign-in in Firebase Authentication.
2. Create an `admins/<firebase-auth-uid>` document in Firestore with `role = "admin"`.
3. Deploy the security rules:

```bash
firebase deploy --only firestore:rules
firebase deploy --only storage
```

See [FIREBASE_SECURITY.md](./FIREBASE_SECURITY.md) for complete setup details.

## Deployment

Pushing to `main` (or running the workflow manually via `workflow_dispatch`) triggers `.github/workflows/deploy.yml`, which:

1. Installs dependencies with `npm ci`
2. Builds the multi-page bundle with `npm run build`
3. Copies `dist/index.html` to `dist/404.html`
4. Deploys `dist/` to GitHub Pages (configured with `public/CNAME` for `signaturetattooz.com`)
