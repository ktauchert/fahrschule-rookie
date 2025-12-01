# Copilot / AI Agent Instructions

Purpose: Help AI coding agents be immediately productive in this Next.js + Sanity codebase.

- **Quick Start (dev):** `npm install` then `npm run dev` (runs `next dev`).
- **Build / Start:** `npm run build` then `npm run start`.
- **Lint:** `npm run lint` (runs `eslint`).

**Big Picture**

- The repository is a Next.js (App Router) site that sources content from a Sanity backend. The Next app lives in `app/`. Sanity-related code lives under `sanity/` (config, schemas, queries, and a small `lib/`).
- Data flow: the frontend uses the Sanity client (`sanity/lib/client.ts`) to fetch GROQ queries in `sanity/queries/*` and renders content under `app/*`. Metadata is fetched in `app/layout.tsx` via `generateMetadata()`.

**Key Files & Examples**

- `app/layout.tsx`: shows how metadata is fetched with `sanityClient.fetch(metadataQuery, {}, { next: { tags: ['site-metadata'], revalidate: 3600 } })` — follow this pattern when fetching data intended for Next metadata or ISR.
- `sanity/lib/client.ts`: central Sanity client configuration. Note the comment `useCdn: true // Set to false if statically generating pages, using ISR or tag-based revalidation` — change `useCdn` appropriately when implementing SSG/ISR.
- `sanity/lib/image.ts`: use `urlFor(source)` to build Sanity image URLs.
- `sanity/schemas/*.ts`: Sanity schema definitions use `defineType` from `sanity`. Example: `sanity/schemas/siteMetaData.ts` defines the `siteMetadata` document with `title`, `description`, `ogImage`, and `social`.

**Environment & Secrets**

- Required env vars (refer to `sanity/env.ts`):
  - `NEXT_PUBLIC_SANITY_PROJECT_ID`
  - `NEXT_PUBLIC_SANITY_DATASET`
  - `NEXT_PUBLIC_SANITY_API_VERSION` (optional default present)
- `sanity/env.ts` throws if these are missing; ensure any code that runs in CI or locally sets them.

**Conventions & Patterns**

- Project uses TypeScript and the Next App Router. Keep components under `app/` and use async server components for data fetching where possible.
- Prefer fetching from `sanity/lib/client.ts` and store reusable GROQ queries in `sanity/queries/` (see `sanity/queries/metadata.ts`).
- Sanity schema style: use `defineType({ name: '...', title: '...', type: 'document', fields: [...] })` and keep small object types inline for simple arrays (see `siteMetaData.ts`).
- Metadata & ISR: When fetching data used for Next metadata or revalidation, use the `{ next: { tags: [...], revalidate: <seconds> } }` fetch options as in `app/layout.tsx`.

**Types**

- Put shared TypeScript types for Sanity responses under `sanity/types/`. Example: `sanity/types/siteMetadata.ts` exports the `SiteMetadata` type used by `app/layout.tsx`.
- Keep types colocated with Sanity when they describe query results; import them in app code with `import type { SiteMetadata } from '@/sanity/types/siteMetadata'`.

**Dependencies & Tooling Notes**

- Next version: `16.x` (App Router); React `19.x`.
- Sanity packages are present; the Sanity Studio code is embedded under `app/studio/[[...tool]]/page.tsx` and additional Sanity tooling/config lives in the `sanity/` folder.
- Styling: `styled-components` is in dependencies; `tailwindcss` dev dependency is present — confirm which approach is used in `globals.css`.

**What agents should avoid or confirm**

- Don't change `useCdn` without checking whether data is used for SSG/ISR; changing it can silently break stale data behaviour.
- Validate that any changes to Sanity schemas have matching updates to `sanity/schemaTypes/index.ts` and to queries that consume those fields.
- Do not assume presence of a top-level `lib/` folder — Sanity's `lib/` lives under `sanity/lib/`.

**When in doubt**

- Inspect `app/layout.tsx`, `sanity/lib/client.ts`, and `sanity/schemas/*` for the canonical patterns.
- If you need to add a new query, put it in `sanity/queries/` and reference it from `app/*` via `sanityClient.fetch()`.

---

If anything here is unclear or you'd like me to surface examples for another area (components, styles, or CI), tell me which files or flows to analyze and I'll iterate.

## Project Context & Rules (Deutsch)

Du bist ein Senior Frontend Architekt und Sanity CMS Experte. Hilf beim Relaunch der Website "Fahrschule Rookie".
Ziel: hochperformante, barrierefreie und SEO-optimierte Seite als Ersatz für eine alte WordPress-Seite.

- Tech Stack: Next.js (App Router, Server Components), Sanity v4, TypeScript, Tailwind CSS, Framer Motion, `next-sanity`.
- Architektur & Sanity-Strategie:
  - Page Builder Pattern: Seiten bestehen aus einem `modules`-Array in einem `page`-Dokument — keine hardgecodeten Templates.
  - Daten-Trennung: `page` (SEO + `modules`), `licenseClass` (SEO-Silos), `instructor`, `vehicle`, `location` als referenzierte Dokumente.
  - Metadaten: Nutze `siteMetaData` für globale SEO-Tags (siehe `sanity/schemas/siteMetaData.ts`).

- Coding Guidelines (Kurz):
  - Server Components für Datenfetch (GROQ). Verwende Client Components (`'use client'`) nur für interaktive UI/Framer Motion.
  - Verwende `next/image` für Bilder; für Sanity-Bilder nutze `urlFor` / `urlForImage`.
  - Schreibe effiziente GROQ-Queries: projiziere nur benötigte Felder und löse Referenzen in der Query.
  - Framer Motion: dezent & performant; respektiere `prefers-reduced-motion` und vermeide CLS.
  - A11y: semantische Elemente, `alt`-Texte aus Sanity, Tastaturnavigation und Farbkontraste.

## Project Context & Rules (English)

You act as a Senior Frontend Architect and Sanity CMS expert for the "Fahrschule Rookie" relaunch.
Goal: deliver a high-performance, accessible, SEO-optimized site that replaces an old WordPress site.

- Tech stack: Next.js (App Router, Server Components), Sanity v4, TypeScript, Tailwind CSS, Framer Motion, `next-sanity`.
- Architecture & Sanity strategy:
  - Page Builder Pattern: pages are built from a `modules` array on a `page` document — avoid hard-coded templates.
  - Data separation: `page` (SEO + `modules`), `licenseClass` (SEO silos), `instructor`, `vehicle`, `location` as referenced structured documents.
  - Metadata: use the `siteMetaData` schema for global SEO tags (see `sanity/schemas/siteMetaData.ts`).

- Coding Guidelines (short):
  - Use Server Components for data fetching (GROQ). Use Client Components (`'use client'`) only where interactivity or Framer Motion is required.
  - Use `next/image` for all images; for Sanity images, use the `urlFor` / `urlForImage` helper.
  - Write efficient GROQ queries: always project only required fields and resolve references in the query.
  - Framer Motion: keep animations subtle and performant; respect `prefers-reduced-motion` and avoid CLS.
  - A11y: semantic HTML, `alt` text sourced from Sanity, keyboard navigation, and color contrast.

If you'd like, I can also add a short `AGENT.md` template with a PR checklist (schema changes, query updates, local verification steps) and commands for running Sanity Studio locally.
