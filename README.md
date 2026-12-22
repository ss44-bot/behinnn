# BEHINTECH

Bilingual Persian/English alloy catalog, interactive 3D weight calculator, and an optional database-backed operations/CMS service.

- **Website:** `behinteck/` — preserve the existing light/navy design, photographs and selection tools.
- **Backend:** `backend/` — Node.js 22, TypeScript, Fastify, PostgreSQL 16; authenticated management panel at `/admin/`.
- **Deployment/runbook:** [راهنمای راه‌اندازی و انتقال به سرور](docs/backend-deployment.md).
- **Review history:** [Engineer feedback](docs/engineer-feedback.md).

## Local full-stack setup (Docker)

```sh
node scripts/setup-env.cjs --local
docker compose up --build -d
# Create an administrator using a private password file, per the runbook.
```

The site/API share `http://localhost:3000`; API calls use relative URLs. PostgreSQL has no published TCP port. The root `.env` generator refuses overwrites and never prints secrets. Production uses the same application/container with a domain, HTTPS and independent generated credentials.

## GitHub Pages

Pages publishes the root of `main`; the root `index.html` forwards to `behinteck/`. This is the static site only: merging code does **not** deploy PostgreSQL or an API. Static pages never fabricate form success when the API is unavailable. Production hosting/domain provisioning, email service, backup storage and operational/legal review remain operator responsibilities.

## Changing site content

- Name and contact details in the footer credit: `OWNER` in `behinteck/js/site.js`.
- After editing text in `behinteck/js/site.js` or catalog data in `behinteck/js/data.js` / `datasets.js`, run `node scripts/export-backend-seed.cjs` so new databases start with the same content.
