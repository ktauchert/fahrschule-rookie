# Copilot / AI Agent Instructions

Purpose: Help AI coding agents be immediately productive in this Next.js + Sanity codebase.

## Quick Commands

- **Quick Start (dev):** `npm install` then `npm run dev` (runs `next dev`).
- **Build / Start:** `npm run build` then `npm run start`.
- **Lint:** `npm run lint` (runs `eslint`).
- **Sanity Studio:** Navigate to `/studio` in browser when dev server is running.

## Big Picture

- This is a **Next.js 16 (App Router)** site for "Fahrschule Rookie" (driving school) that sources content from **Sanity v4** CMS.
- The frontend uses **Tailwind CSS 4** for styling and **Framer Motion** for animations.
- The site follows a **Page Builder Pattern** where pages are composed from reusable module components.
- Next app lives in `app/`, Sanity-related code lives under `sanity/` (config, schemas, queries, and lib).
- Data flow: Server Components fetch GROQ queries via `sanity/lib/client.ts` → pass data to Client Components for interactivity/animations.

## Project Structure

```
fahrschule-rookie/
├── app/                           # Next.js App Router
│   ├── layout.tsx                 # Root layout with metadata
│   ├── page.tsx                   # Homepage
│   ├── globals.css                # Tailwind + Brand colors
│   ├── [slug]/                    # Dynamic pages
│   ├── fuehrerschein/[slug]/      # License class pages
│   ├── aktionen/[slug]/           # Promo pages
│   ├── anmeldung/                 # Registration page
│   ├── ueber-uns/                 # About page
│   ├── impressum/                 # Legal: Impressum
│   ├── datenschutz/               # Legal: Privacy
│   ├── agb/                       # Legal: Terms
│   ├── cookie-einstellungen/      # Cookie preferences
│   └── studio/[[...tool]]/        # Sanity Studio
│
├── components/                    # React components
│   ├── Header.tsx                 # Site navigation (client)
│   ├── Footer.tsx                 # Site footer (client)
│   ├── ModuleRenderer.tsx         # Module mapper (client)
│   ├── AnmeldeButton.tsx          # CTA button
│   ├── CookieBanner.tsx           # Cookie consent banner
│   ├── GoogleAnalytics.tsx        # GA4 integration
│   ├── JsonLdSchema.tsx           # Structured data
│   ├── LegalPageContent.tsx       # Legal page renderer
│   └── modules/                   # Page builder modules
│       ├── HeroCtaModule.tsx      # Hero section with CTA
│       ├── LicenseTeaserModule.tsx # License class grid
│       ├── PromoBoxModule.tsx     # Promotional box
│       └── LocationsModule.tsx    # Location grid
│
├── sanity/                        # Sanity CMS
│   ├── env.ts                     # Environment config
│   ├── structure.ts               # Studio structure
│   ├── lib/
│   │   ├── client.ts              # Sanity client
│   │   ├── image.ts               # Image URL builder
│   │   ├── live.ts                # Live queries
│   │   └── queryClient.ts         # Query client
│   ├── groq/                      # GROQ queries
│   │   ├── landingPage.ts         # Page with modules
│   │   ├── licenseClass.ts        # Single license class
│   │   ├── licenseClasses.ts      # All license classes
│   │   ├── locations.ts           # All locations
│   │   ├── promoPage.ts           # Promo page
│   │   ├── legalPage.ts           # Legal page
│   │   ├── hero.ts                # Hero module
│   │   └── cookieConsent.ts       # Cookie settings
│   ├── queries/
│   │   └── metadata.ts            # Site metadata query
│   ├── schemas/                   # Sanity schemas
│   │   ├── siteMetaData.ts        # Site metadata (singleton)
│   │   ├── cookieConsent.ts       # Cookie settings (singleton)
│   │   ├── page.ts                # Page document
│   │   ├── licenseClass.ts        # License class document
│   │   ├── promoPage.ts           # Promo page document
│   │   ├── location.ts            # Location document
│   │   ├── legalPage.ts           # Legal page document
│   │   ├── heroCtaModule.ts       # Hero module schema
│   │   ├── licenseTeaserModule.ts # License teaser schema
│   │   ├── promoBoxModule.ts      # Promo box schema
│   │   └── locationsModule.ts     # Locations schema
│   ├── schemaTypes/
│   │   └── index.ts               # Schema registry
│   └── types/                     # TypeScript types
│       ├── siteMetadata.ts
│       ├── cookieConsent.ts
│       ├── legalPage.ts
│       └── modules.ts
│
├── lib/                           # Utilities
│   └── cookieConsent.ts           # Cookie consent logic
│
└── public/                        # Static assets
```

## Key Concepts & Patterns

### Page Builder Architecture

Pages are built from **modules** (reusable content blocks):

1. **Sanity Schemas**: Define module types as objects (e.g., `HeroCtaModule`)
2. **Page Documents**: Have a `modules[]` array that references these module types
3. **GROQ Queries**: Deep-resolve module references (see `sanity/groq/landingPage.ts`)
4. **ModuleRenderer**: Maps module `_type` to React components (`components/ModuleRenderer.tsx`)
5. **Module Components**: Render individual modules (`components/modules/*.tsx`)

### Data Flow Pattern

```
Sanity CMS (Content)
    ↓
GROQ Query (Deep resolve references)
    ↓
Server Component (Fetch data, ISR cache)
    ↓
ModuleRenderer (Client Component)
    ↓
Module Components (Framer Motion animations)
```

### Key Files & Examples

**Metadata Fetching** (`app/layout.tsx`):

```typescript
const metadata = await sanityClient.fetch(
  metadataQuery,
  {},
  { next: { tags: ["site-metadata"], revalidate: 3600 } }
);
```

**GROQ Query Pattern** (`sanity/groq/landingPage.ts`):

```groq
*[_type == "page" && slug.current == $slug][0] {
  _id,
  title,
  modules[] {
    _type,
    _key,
    _type == "LicenseTeaserModule" => {
      headline,
      classes[]-> {
        title,
        "slug": slug.current
      }
    }
  }
}
```

**Module Registration** (`components/ModuleRenderer.tsx`):

```typescript
switch (module._type) {
  case "HeroCtaModule":
    return <HeroCtaModule key={module._key} {...module} />;
  // ... other modules
}
```

**Image URLs** (`sanity/lib/image.ts`):

```typescript
import { urlFor } from "@/sanity/lib/image";
const imageUrl = urlFor(image.asset).width(800).url();
```

## Environment Variables

Required env vars (see `sanity/env.ts`):

- `NEXT_PUBLIC_SANITY_PROJECT_ID` - Your Sanity project ID
- `NEXT_PUBLIC_SANITY_DATASET` - Dataset name (e.g., "production")
- `NEXT_PUBLIC_SANITY_API_VERSION` - API version (default: "2024-01-01")

Optional:

- `NEXT_PUBLIC_GA_MEASUREMENT_ID` - Google Analytics 4 ID (managed in Sanity Studio)

## Styling & Design System

**Approach**: Tailwind CSS 4 with custom brand colors (no styled-components in active use).

**Brand Colors** (see `app/globals.css`):

- `rookie-blue` (#007AFF) - Primary/brand color, trust
- `rookie-orange` (#FF4500) - Accent/CTA color, energy
- `rookie-dark` (#1F2937) - Dark anthracite, backgrounds

**Typography**:

- Primary font: `Poppins` (loaded in `layout.tsx` as `--font-poppins`)
- Usage: `font-display` class for headings

**Tailwind Usage**:

```jsx
<button className="bg-rookie-orange text-white hover:bg-rookie-orange/90">
  CTA Button
</button>
```

## Available Schemas & Documents

### Singleton Documents (only one per dataset)

- `siteMetadata` - Global SEO metadata
- `cookieConsent` - Cookie banner settings & GA ID

### Content Documents

- `page` - Pages with modules array (e.g., homepage, about)
- `licenseClass` - Driving license classes (Klasse B, A, etc.)
- `promoPage` - Promotional pages with modules (e.g., intensive course)
- `location` - Physical locations (Zehlendorf, Steglitz, Lichterfelde)
- `legalPage` - Legal pages (Impressum, Datenschutz, AGB) with rich text

### Module Types (used in page.modules[])

- `HeroCtaModule` - Hero section with headline, CTA, background image
- `LicenseTeaserModule` - Grid of license class cards (references licenseClass)
- `PromoBoxModule` - Promotional box (references promoPage)
- `LocationsModule` - Grid of locations (references location)

## Animation Conventions

- Use **Framer Motion** for scroll animations (`motion.div` with `useInView`)
- Respect `prefers-reduced-motion` media query
- Typical pattern: fade-in-up on scroll
  ```tsx
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={inView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.6 }}
  >
  ```
- Keep animations subtle and performant (avoid CLS)

## Code Conventions & Best Practices

### Component Guidelines

- **Server Components** by default (no `'use client'`)
- **Client Components** (`'use client'`) only when needed:
  - Interactive UI (state, events)
  - Framer Motion animations
  - Browser APIs (localStorage, window)
- Use `async/await` in Server Components for data fetching
- Colocate types with components when possible

### GROQ Query Best Practices

- Store reusable queries in `sanity/groq/` (not inline in components)
- Always project only required fields (don't fetch entire documents)
- Deep-resolve references in the query using `->` operator
- Use `| order(position asc)` for sortable lists
- Extract slugs with `"slug": slug.current`

### Sanity Schema Patterns

- Use `defineType()` and `defineField()` from `sanity`
- Add `validation: (Rule) => Rule.required()` for required fields
- Include `description` for editor guidance
- Add `preview` for better Studio UX
- Register all schemas in `sanity/schemaTypes/index.ts`

### ISR & Caching

- Use 1-hour revalidation for most content: `{ next: { revalidate: 3600 } }`
- Add cache tags for on-demand revalidation: `{ next: { tags: ['page:home'] } }`
- Consider `useCdn: false` in `sanity/lib/client.ts` when using ISR

### Accessibility (A11y)

- Use semantic HTML (`<header>`, `<main>`, `<section>`, `<nav>`)
- All images must have `alt` text (sourced from Sanity `image.alt`)
- Proper heading hierarchy (H1 → H2 → H3)
- Keyboard navigation (tab order, focus styles)
- Color contrast WCAG AA compliance
- Skip links for navigation

### SEO Best Practices

- Unique `metaTitle` and `metaDescription` per page (via Sanity `seo` object)
- Use `generateMetadata()` in page components
- Structured data via `JsonLdSchema` component (LocalBusiness)
- Semantic URL structure (`/fuehrerschein/klasse-b`)
- Image optimization with `next/image`

## Common Tasks

### Adding a New Module

1. **Create Schema** (`sanity/schemas/myModule.ts`):

   ```typescript
   export const myModule = defineType({
     name: "MyModule",
     type: "object",
     fields: [
       /* ... */
     ],
   });
   ```

2. **Register Schema** (`sanity/schemaTypes/index.ts`):

   ```typescript
   import { myModule } from '../schemas/myModule';
   export const schema = { types: [..., myModule] };
   ```

3. **Add to Page Schema** (`sanity/schemas/page.ts`):

   ```typescript
   modules: {
     of: [..., { type: 'MyModule' }]
   }
   ```

4. **Update GROQ Query** (`sanity/groq/landingPage.ts`):

   ```groq
   _type == "MyModule" => { field1, field2 }
   ```

5. **Create Component** (`components/modules/MyModule.tsx`):

   ```tsx
   "use client";
   export function MyModule(props) {
     /* ... */
   }
   ```

6. **Register in Renderer** (`components/ModuleRenderer.tsx`):
   ```typescript
   case 'MyModule':
     return <MyModule key={module._key} {...module} />;
   ```

### Adding a New Page Route

1. Create directory in `app/` (e.g., `app/kontakt/`)
2. Add `page.tsx` with Server Component
3. Fetch data from Sanity if needed
4. Use `generateMetadata()` for SEO
5. Add link in `Header.tsx` and `Footer.tsx`

### Modifying Existing Schema

1. Update schema in `sanity/schemas/`
2. Update GROQ queries that use the schema
3. Update TypeScript types if needed
4. Test in Sanity Studio (may need to redeploy)
5. Update components that consume the data

## Missing Features & TODOs

The following features are **mentioned in architecture docs but not yet implemented**:

### Missing Schemas

- **`instructor`** - Fahrlehrer/instructors (referenced in architecture, team page exists in footer)
- **`vehicle`** - Fahrzeuge/vehicles (referenced in architecture)

### Missing Pages

- **`/team`** - Team page (linked in Footer but not implemented)
- **`/kontakt`** - Contact page
- **`/preise`** - Pricing page
- **`/faq`** - FAQ page

### Missing Content

- Real images (currently using mock data/placeholders)
- Actual prices for license classes
- Team photos and instructor bios
- Vehicle photos and specs
- Legal texts (Impressum, Datenschutz, AGB - schemas exist but need content)

## Important Notes

### Styling

- **Active styling**: Tailwind CSS 4 (see `app/globals.css`)
- **Not actively used**: `styled-components` (present in package.json but not in use)
- Always use Tailwind classes, not styled-components

### GROQ Queries Location

- **Reusable queries**: `sanity/groq/*.ts` (landingPage, licenseClass, etc.)
- **Metadata query only**: `sanity/queries/metadata.ts`
- Prefer `sanity/groq/` for new queries

### Client vs Server Components

- **Server Components** (no directive): Data fetching, SEO metadata
- **Client Components** (`'use client'`):
  - `components/Header.tsx` - Navigation with state
  - `components/Footer.tsx` - Interactive elements
  - `components/ModuleRenderer.tsx` - Wraps module components
  - `components/modules/*.tsx` - All use Framer Motion
  - `components/CookieBanner.tsx` - Browser APIs
  - `components/GoogleAnalytics.tsx` - Client-side analytics

### Cookie Consent & Analytics

- Cookie consent managed via Sanity (`cookieConsent` schema)
- Google Analytics 4 ID configured in Sanity Studio (not env var)
- Cookie preferences stored in localStorage
- Cookie banner shown on first visit

## Troubleshooting

**"Module not found" errors**:

- Check `sanity/schemaTypes/index.ts` - all schemas must be registered
- Verify import paths use `@/` alias

**GROQ query returns undefined**:

- Check field projections match schema
- Verify references are resolved with `->`
- Test query in Sanity Vision tool (`/studio`)

**Images not loading**:

- Verify `asset->` in GROQ query
- Check `urlFor()` usage in component
- Ensure `next.config.ts` allows Sanity image domain

**TypeScript errors**:

- Update types in `sanity/types/` to match schema changes
- Check module type definitions in `ModuleRenderer.tsx`

**Animations not working**:

- Verify component has `'use client'` directive
- Check Framer Motion is imported correctly
- Test with `prefers-reduced-motion: no-preference`

---

## Reference Documents

For more detailed information, see:

- `ARCHITECTURE.md` - System architecture and data flow
- `LAUNCH_GUIDE.md` - Launch checklist and next steps
- `TESTING_CHECKLIST.md` - QA and testing scenarios
- `COOKIE_*.md` - Cookie consent implementation details
- `QUICKSTART.md` - Quick setup guide
- `AGENT.md` - AI agent workflow guide

---

If anything here is unclear or you need examples for specific flows (adding modules, creating pages, updating schemas), refer to the existing code patterns in the repository.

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
