# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         SANITY CMS                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Documents:                    Object Types:                   │
│  ├── page                      ├── HeroCtaModule               │
│  ├── licenseClass              ├── LicenseTeaserModule         │
│  └── promoPage                 └── PromoBoxModule              │
│                                                                 │
│  Content Editors create pages with module arrays               │
│                                                                 │
└────────────────────┬────────────────────────────────────────────┘
                     │
                     │ GROQ Query
                     │ (Deep resolves references)
                     ▼
┌─────────────────────────────────────────────────────────────────┐
│                    NEXT.JS SERVER COMPONENT                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Server Component (app/[slug]/page.tsx)                 │  │
│  │  - Fetches page data with ISR                           │  │
│  │  - Generates metadata for SEO                           │  │
│  │  - Passes modules to ModuleRenderer                     │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
└────────────────────┬────────────────────────────────────────────┘
                     │
                     │ modules[]
                     ▼
┌─────────────────────────────────────────────────────────────────┐
│                    MODULE RENDERER (Client)                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  ModuleRenderer.tsx                                     │  │
│  │  - Maps modules array                                   │  │
│  │  - Switches on _type                                    │  │
│  │  - Renders appropriate component                        │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
└────┬──────────────────┬──────────────────┬─────────────────────┘
     │                  │                  │
     ▼                  ▼                  ▼
┌─────────┐      ┌─────────────┐    ┌──────────────┐
│  Hero   │      │   License   │    │  Promo Box   │
│   CTA   │      │   Teaser    │    │              │
│ Module  │      │   Module    │    │   Module     │
└─────────┘      └─────────────┘    └──────────────┘
     │                  │                  │
     └──────────────────┴──────────────────┘
                        │
                        ▼
            ┌───────────────────────┐
            │   RENDERED PAGE       │
            │   - Animations        │
            │   - Responsive        │
            │   - Accessible        │
            └───────────────────────┘
```

## Data Flow

```
1. CONTENT CREATION (Sanity Studio)
   ↓
2. STORAGE (Sanity Cloud)
   ↓
3. FETCH (GROQ Query)
   ↓
4. ISR CACHE (Next.js - 1 hour)
   ↓
5. RENDER (Server Component)
   ↓
6. HYDRATE (Client Component - Framer Motion)
   ↓
7. DISPLAY (Browser)
```

## File Structure

```
fahrschule-rookie/
│
├── app/
│   ├── globals.css              # Tailwind + Brand colors
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Homepage
│   └── [slug]/
│       └── page.tsx             # Dynamic pages
│
├── components/
│   ├── ModuleRenderer.tsx       # Module mapper
│   └── modules/
│       ├── HeroCtaModule.tsx
│       ├── LicenseTeaserModule.tsx
│       └── PromoBoxModule.tsx
│
├── sanity/
│   ├── env.ts                   # Environment config
│   ├── structure.ts             # Studio structure
│   │
│   ├── groq/
│   │   └── landingPage.ts       # Page query
│   │
│   ├── lib/
│   │   ├── client.ts            # Sanity client
│   │   ├── image.ts             # Image builder
│   │   ├── live.ts              # Live queries
│   │   └── queryClient.ts       # Query client
│   │
│   ├── queries/
│   │   └── metadata.ts          # Metadata query
│   │
│   ├── schemas/
│   │   ├── siteMetaData.ts      # Site metadata
│   │   ├── page.ts              # Page document
│   │   ├── licenseClass.ts      # License class document
│   │   ├── promoPage.ts         # Promo page document
│   │   ├── heroCtaModule.ts     # Hero module schema
│   │   ├── licenseTeaserModule.ts
│   │   └── promoBoxModule.ts
│   │
│   ├── schemaTypes/
│   │   └── index.ts             # Schema registry
│   │
│   └── types/
│       ├── siteMetadata.ts
│       └── modules.ts           # Module types
│
├── public/                      # Static assets
│
├── .github/
│   └── copilot-instructions.md  # AI instructions
│
├── QUICKSTART.md                # Setup guide
├── TESTING_CHECKLIST.md         # Testing guide
├── IMPLEMENTATION_SUMMARY.md     # Summary
└── package.json
```

## Module Architecture

### Module Pattern

Each module follows this pattern:

```typescript
// 1. SCHEMA (Sanity)
export const myModule = defineType({
  name: 'MyModule',
  type: 'object',
  fields: [/* ... */],
});

// 2. TYPE (TypeScript)
export interface MyModule {
  _type: 'MyModule';
  _key: string;
  // ... fields
}

// 3. COMPONENT (React)
'use client';
export function MyModule(props: MyModule) {
  // ... render logic
}

// 4. REGISTRATION (ModuleRenderer)
case 'MyModule':
  return <MyModule key={module._key} {...module} />;
```

### Rendering Flow

```
Page Document
    ↓
modules: [
    { _type: 'HeroCtaModule', ... },
    { _type: 'LicenseTeaserModule', ... },
    { _type: 'PromoBoxModule', ... }
]
    ↓
ModuleRenderer maps array
    ↓
Switch on _type
    ↓
Render corresponding component
    ↓
Component applies:
    - Styling (Tailwind)
    - Animation (Framer Motion)
    - Interactivity (React)
```

## URL Structure

```
Domain: fahrschule-rookie.de

Pages:
├── /                           → Home (page with slug: "home")
├── /[slug]                     → Dynamic pages
├── /fuehrerschein/[slug]       → License classes
│   ├── /fuehrerschein/b
│   ├── /fuehrerschein/a
│   └── /fuehrerschein/a1
├── /aktionen/[slug]            → Promo pages
│   ├── /aktionen/intensivkurs
│   └── /aktionen/sommer-special
└── /studio                     → Sanity Studio

API:
└── /api/revalidate             → Revalidation endpoint (webhook)
```

## Component Types

```
┌──────────────────────────────────────────────────┐
│              SERVER COMPONENTS                   │
├──────────────────────────────────────────────────┤
│ - Data fetching                                  │
│ - SEO metadata generation                        │
│ - No client-side JavaScript                      │
│                                                  │
│ Examples:                                        │
│ • app/[slug]/page.tsx                           │
│ • app/layout.tsx                                │
└──────────────────────────────────────────────────┘
                    │
                    │ Passes data
                    ▼
┌──────────────────────────────────────────────────┐
│              CLIENT COMPONENTS                   │
├──────────────────────────────────────────────────┤
│ - Interactivity (useState, useEffect)           │
│ - Animations (Framer Motion)                     │
│ - Event handlers                                 │
│                                                  │
│ Examples:                                        │
│ • ModuleRenderer.tsx                            │
│ • HeroCtaModule.tsx                             │
│ • LicenseTeaserModule.tsx                       │
│ • PromoBoxModule.tsx                            │
└──────────────────────────────────────────────────┘
```

## Performance Strategy

```
┌────────────────────────────────────────────────────────┐
│                  CACHING LAYERS                        │
├────────────────────────────────────────────────────────┤
│                                                        │
│  1. CDN Cache (Vercel/Cloudflare)                    │
│     └─> Static assets (images, CSS, JS)              │
│                                                        │
│  2. Next.js ISR Cache (1 hour)                       │
│     └─> Page data from Sanity                        │
│                                                        │
│  3. Sanity CDN (if useCdn: true)                     │
│     └─> Published documents                           │
│                                                        │
│  4. Browser Cache                                     │
│     └─> Static resources                              │
│                                                        │
└────────────────────────────────────────────────────────┘

Revalidation:
• Time-based: Every 1 hour (ISR)
• On-demand: Via webhook (Sanity → Next.js)
• Manual: Via API endpoint
```

## Design System

```
┌─────────────────────────────────────────────────────┐
│                 BRAND COLORS                        │
├─────────────────────────────────────────────────────┤
│                                                     │
│  rookie-blue    #007AFF   ███████  Primary/Brand   │
│  rookie-orange  #FF4500   ███████  Accent/CTA      │
│  rookie-dark    #1F2937   ███████  Dark/Background │
│                                                     │
└─────────────────────────────────────────────────────┘

Typography:
├── Headings: font-bold, responsive sizing
├── Body: Leading-relaxed, readable line height
└── CTA: font-semibold, prominent sizing

Spacing:
├── Container: mx-auto, px-4 md:px-6
├── Sections: py-16 md:py-24
├── Cards: p-6 or p-8
└── Gaps: gap-6 md:gap-8

Animations:
├── Fade-in: opacity 0 → 1
├── Fade-in-up: opacity 0 + y 30 → opacity 1 + y 0
├── Duration: 0.5-0.8s
├── Easing: easeOut
└── Trigger: On scroll (useInView)
```

## Security & Best Practices

```
✓ Environment variables for API keys
✓ Server Components for data fetching (no client exposure)
✓ Input validation in Sanity schemas
✓ Image optimization (Next.js Image)
✓ HTTPS only (enforced)
✓ Content Security Policy (recommended)
✓ No inline scripts
✓ TypeScript strict mode
```

## Monitoring Points

```
Performance:
├── Core Web Vitals (LCP, FID, CLS)
├── Page load time
├── Image load time
└── Animation frame rate

SEO:
├── Indexed pages
├── Meta tags presence
├── Structured data
└── Crawl errors

Sanity:
├── API requests/month
├── Asset bandwidth
├── Query performance
└── Dataset size

User Experience:
├── Bounce rate
├── Time on page
├── Conversion rate (CTA clicks)
└── Mobile vs desktop usage
```
