# Unspent

*Didn't spend it, See it, Save it.*

Unspent is a mobile application that helps people recognise, record and benefit from purchases they have consciously chosen not to make, or where they have chosen a lower-cost alternative.

Unspent never holds customer funds.

## Project status

This repository has the RSD bootstrap structure, shared packages, Expo mobile app, Next.js web app, Jest tests and CI workflow. Product requirements remain a draft pending owner approval. Feature development is blocked until that baseline is approved and the applicable decisions are resolved.

See:

- [docs/unspent_PRODUCT_DESCRIPTION.md](docs/unspent_PRODUCT_DESCRIPTION.md)
- [docs/unspent_BRAND_GUIDELINES.md](docs/unspent_BRAND_GUIDELINES.md)
- [docs/unspent_PRODUCT_REQUIREMENTS.md](docs/unspent_PRODUCT_REQUIREMENTS.md)
- [docs/unspent_PROJECT_STATUS_TRACKER.md](docs/unspent_PROJECT_STATUS_TRACKER.md)

## Repository structure

This project follows the Proffyn RSD layout:

```
/
├─ docs/                 Governance and product documentation
├─ apps/
│  ├─ web/               Next.js web application (Netlify target)
│  └─ mobile/            Expo mobile application (iOS / Android)
├─ packages/
│  ├─ ui/                Shared UI tokens and design system
│  ├─ data/              Data-access layer (Supabase wrappers)
│  └─ utils/             Pure utilities and helpers
├─ supabase/
│  ├─ migrations/        Authoritative schema migrations
│  └─ seed/              Non-production seed data
├─ .cursorrules
├─ AGENTS.md
└─ README.md
```

Shared logic belongs in `packages/`. UI code must not call Supabase directly.

## Architecture baseline

- Modular monolith
- Shared packages for web, iOS and Android
- Expo for iOS and Android
- Next.js for web
- Supabase for authentication, Postgres, RLS and storage
- Netlify for web hosting
- GitHub for source control and CI/CD
- Jest-based testing

Supabase, Netlify and other external services are not provisioned yet.

## Getting started

```bash
npm install
npm run dev:web
npm run dev:mobile
```

Quality checks:

```bash
npm run lint
npm test
npm run typecheck
npm run build:web
```

Copy `.env.example` to a local env file only after a development Supabase project exists. Use public anon keys in client apps. Never commit secrets or service-role keys.

Do not begin feature implementation until the product owner approves the requirements baseline and authorises the next delivery step.
