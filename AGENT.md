# AGENT.md

Purpose: Short checklist and local verification steps for AI agents and humans making changes in this repository.

Quick commands

```powershell
# Start Next (site + embedded Studio route)
npm install
npm run dev

# Build and serve production
npm run build
npm run start

# Lint
npm run lint
```

Sanity Studio (notes)

- The project embeds Studio UI under `app/studio/[[...tool]]/page.tsx` and the Sanity config lives in `sanity/`.
- `npm run dev` exposes the embedded Studio at `/studio` while Next is running — you do NOT need to run `npx sanity start` for the embedded Studio.

Query helper (recommended)

- A small helper was added at `sanity/lib/queryClient.ts` (`runQuery` and `makeFetcher`) so queries can export focused fetch functions.
- Pattern: export a fetcher from the query file and import only that function where needed.

Example (use this in `app/layout.tsx` instead of importing `sanityClient` + `metadataQuery`):

```powershell
import { fetchMetadata } from '@/sanity/queries/metadata'

const metadata = await fetchMetadata({}, { next: { tags: ['site-metadata'], revalidate: 3600 } })
```

Types

- Shared TypeScript types for Sanity responses live under `sanity/types/`. Example: `sanity/types/siteMetadata.ts` exports `SiteMetadata` used by `app/layout.tsx`.
- Import types with `import type { SiteMetadata } from '@/sanity/types/siteMetadata'` and cast fetch results when needed.

PR Checklist (must verify before opening a PR)

- **Schema changes:** If you modify or add Sanity schemas, update `sanity/schemaTypes/index.ts` and bump the schema version in your PR description. List all schema files changed.
- **Queries:** When changing a Sanity schema, update any GROQ queries in `sanity/queries/` that consume those fields. Prefer projecting only needed fields (avoid `*`).
- **Client config:** Check `sanity/lib/client.ts`. Do NOT flip `useCdn` from `true` → `false` without confirming whether the change is needed for SSG/ISR; document the reason in the PR.
- **Metadata/ISR:** If you change fields used in `generateMetadata()` (see `app/layout.tsx`), ensure queries include those fields and add or update `next` fetch options if revalidation is required.
- **Images:** Use the `sanity/lib/image.ts` helper (`urlFor`) and `next/image` for production images. Ensure `alt` text exists and is projected from Sanity.
- **Framer Motion / Accessibility:** For any animated component:
  - Respect `prefers-reduced-motion`.
  - Avoid layout-shifting animations (no CLS).
  - Provide keyboard focus and accessible labels where applicable.
- **Testing / Local verification:** Run `npm run dev` and verify the page or module visually; test metadata by opening the page source or using a meta inspector extension.
- **Lint & Format:** Run `npm run lint` and fix issues. Keep PRs small and focused.

Local verification steps (recommended)

1. Install and start dev server

```powershell
npm install
npm run dev
```

2. Visit `http://localhost:3000` and the Studio at `http://localhost:3000/studio` (if embedded).
3. If you changed schemas/queries: create or edit a sample document in Studio (or via API) and verify the page renders the new fields.
4. Check HTML metadata (page source) for title, description, robots, and Open Graph images.
5. Test reduced-motion: toggle `prefers-reduced-motion` in your OS and ensure animations are reduced.

Commit message guidance

- Use conventional, concise messages. Example: `sanity(schema): add licenseClass.slug and update queries`.

If something in these steps is unclear or you want this checklist extended (e.g., CI steps, Vercel deployment notes, or a short script to run a smoke test), tell me which area to expand.
