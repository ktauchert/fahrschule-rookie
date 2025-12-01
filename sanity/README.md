# Fahrschule Rookie Page Builder

## Overview

This implementation provides a complete Page Builder system for Fahrschule Rookie using Next.js 15/16 App Router, Sanity V4, TypeScript, Tailwind CSS, and Framer Motion.

## Architecture

### Design System

**Brand Colors** (defined in `app/globals.css`):

- `rookie-blue`: #007AFF (Primary/Brand color for buttons and accents)
- `rookie-orange`: #FF4500 (Accent/CTA for express actions and emphasis)
- `rookie-dark`: #1F2937 (Dark anthracite for backgrounds)

### File Structure

```
sanity/
├── groq/
│   └── landingPage.ts          # GROQ query for page builder data
├── schemas/
│   ├── page.ts                 # Page document with modules array
│   ├── licenseClass.ts         # License class document (SEO silo)
│   ├── promoPage.ts            # Promo page document
│   ├── heroCtaModule.ts        # Hero module schema
│   ├── licenseTeaserModule.ts  # License teaser module schema
│   └── promoBoxModule.ts       # Promo box module schema
├── types/
│   └── modules.ts              # TypeScript type definitions
└── schemaTypes/
    └── index.ts                # Schema registry

components/
├── ModuleRenderer.tsx          # Main module mapper component
└── modules/
    ├── HeroCtaModule.tsx       # Hero section component
    ├── LicenseTeaserModule.tsx # License grid component
    └── PromoBoxModule.tsx      # Promo box component

app/
├── globals.css                 # Tailwind config with brand colors
└── [slug]/
    └── page.tsx                # Example dynamic page implementation
```

## Modules

### 1. HeroCtaModule

Large hero section with headline, subheadline, CTA button, and background image.

**Features:**

- Full-width hero with background image
- Dark overlay for text readability
- Prominent CTA button with hover effects
- Responsive text sizing

**Usage in Sanity Studio:**

- Add to any page's modules array
- Configure headline, subheadline, CTA text/link
- Upload background image with alt text

### 2. LicenseTeaserModule

Grid display of license classes with references to `licenseClass` documents.

**Features:**

- Responsive grid (1-3 columns)
- Staggered fade-in animations on scroll
- Links to `/fuehrerschein/[slug]`
- Displays icon, title, description, and price

**Usage in Sanity Studio:**

- Select license classes from references
- Add headline and description
- Classes are deep-resolved in GROQ query

### 3. PromoBoxModule

Promotional box with dynamic linking to `promoPage` documents.

**Features:**

- Links to `/aktionen/[slug]`
- Background with `rookie-dark`
- Accent color options (orange/blue)
- Optional image with gradient overlay
- Fade-in-up animation on scroll

**Usage in Sanity Studio:**

- Reference a promo page for dynamic linking
- Add headline, description, CTA text
- Upload optional image
- Choose accent color

## GROQ Query

The `GET_LANDING_PAGE_QUERY` deep-resolves all module references:

```groq
*[_type == "page" && slug.current == $slug][0] {
  // ... page fields
  modules[] {
    // Resolves targetPage slug for PromoBoxModule
    targetPage-> { title, "slug": slug.current }

    // Resolves class references for LicenseTeaserModule
    classes[]-> { title, "slug": slug.current, ... }
  }
}
```

## Dynamic Linking

- **License Classes**: `/fuehrerschein/[licenseClass.slug]`
- **Promo Pages**: `/aktionen/[promoPage.slug]`

## Usage Example

```tsx
import { sanityClient } from "@/sanity/lib/client";
import { GET_LANDING_PAGE_QUERY } from "@/sanity/groq/landingPage";
import { ModuleRenderer } from "@/components/ModuleRenderer";

export default async function Page({ params }) {
  const pageData = await sanityClient.fetch(
    GET_LANDING_PAGE_QUERY,
    { slug: params.slug },
    { next: { tags: [`page:${params.slug}`], revalidate: 3600 } }
  );

  return <ModuleRenderer modules={pageData.modules} />;
}
```

## Accessibility

- Semantic HTML elements
- Alt text for all images (required in Sanity)
- Keyboard navigation support
- `prefers-reduced-motion` media query support
- Color contrast compliance

## Performance

- Server Components for data fetching
- Client Components only for interactive UI
- Framer Motion animations are subtle and performant
- ISR with 1-hour revalidation
- Next.js Image optimization
- Efficient GROQ queries (project only needed fields)

## Adding New Modules

1. Create schema in `sanity/schemas/[moduleName].ts`
2. Create component in `components/modules/[ModuleName].tsx`
3. Add type definition in `sanity/types/modules.ts`
4. Add to schema registry in `sanity/schemaTypes/index.ts`
5. Add case in `components/ModuleRenderer.tsx`
6. Update GROQ query if module has references

## Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

## Notes

- All modules support `prefers-reduced-motion`
- Colors are accessible via CSS custom properties
- Module animations trigger on scroll (using `useInView`)
- All external links should open in new tab
- Images use Next.js Image component for optimization
