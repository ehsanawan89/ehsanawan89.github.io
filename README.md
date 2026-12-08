# Ehsan Bashir — WordPress Developer & Team Lead Portfolio

Professional portfolio and executive cover letter website for **Ehsan Bashir**, a Senior WordPress Developer and Engineering Team Lead based in Istanbul, Türkiye.

**Live Website:** [https://ehsanawan89.github.io/](https://ehsanawan89.github.io/)

## Overview

Since 2012, Ehsan Bashir has built, scaled, and maintained more than 100 WordPress websites and WooCommerce stores while leading engineering teams of up to six developers. This portfolio showcases selected case studies, core engineering capabilities, a printable/copyable executive cover letter, and a searchable archive of live client work across five industry sectors.

## Key Features

- **Hero & Interactive Featured Stage:** Split-screen introduction paired with a live preview switcher across featured client builds.
- **Executive Cover Letter:** Role-focus switcher (*Team Lead & Agency Role* vs. *Senior WordPress & WooCommerce*), one-click clipboard copy, and print-ready PDF styling.
- **Engineering & Leadership Capabilities:** Structured overview of custom WordPress theme/block architecture, WooCommerce & REST API integrations, and engineering team leadership.
- **Featured Work & Case Notes:** Curated showcase cards with accessible modal case notes and direct links to live websites.
- **My Projects Directory:** Searchable and filterable archive of live client websites organized by industry sector (*Stores & food*, *Business & industry*, *Health & education*, *Home & local services*, *Creative, travel & events*).
- **Hiring & Consulting Inquiry Form:** Client-side validated inquiry brief form with accessible error and confirmation states.

## Technologies Used

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8 (`base: '/'` configured for root-level GitHub Pages hosting)
- **Styling:** Tailwind CSS v4 + Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Icons:** Lucide React
- **Testing:** Node.js built-in test runner (`node:test`) via `tsx`
- **Deployment:** GitHub Actions (`.github/workflows/deploy.yml`) → GitHub Pages

## Local Development

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Typecheck
npm run lint

# Run unit tests
npm test

# Build production static bundle (./dist)
npm run build
```

## Deployment

Every push to the `main` branch triggers the GitHub Actions workflow at `.github/workflows/deploy.yml`, which typechecks, runs unit tests, builds the static production bundle into `./dist`, and deploys directly to [https://ehsanawan89.github.io/](https://ehsanawan89.github.io/).
