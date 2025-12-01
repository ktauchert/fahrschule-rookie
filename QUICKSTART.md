# Quick Start: Fahrschule Rookie Page Builder

## Installation & Setup

### 1. Install Required Dependencies

```bash
npm install framer-motion
```

The following dependencies should already be in your project:

- `next`
- `react`
- `sanity`
- `next-sanity`
- `@sanity/image-url`
- `tailwindcss`

### 2. Verify Environment Variables

Ensure these are set in your `.env.local`:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
```

### 3. Start Sanity Studio

```bash
npm run dev
```

Navigate to `http://localhost:3000/studio` to access Sanity Studio.

## Creating Your First Page

### Step 1: Create License Classes (Optional)

1. In Sanity Studio, click "License Class"
2. Add details:
   - Title: "Führerschein Klasse B"
   - Slug: Generate from title
   - Short Description: Brief overview
   - Icon: 🚗 (emoji)
   - Price From: 2500
3. Publish the document

### Step 2: Create a Promo Page (Optional)

1. In Sanity Studio, click "Promo Page"
2. Add details:
   - Title: "Intensivkurs Sommer 2024"
   - Slug: "intensivkurs-sommer-2024"
   - SEO settings (optional)
3. Add modules (Hero, License Teaser, etc.)
4. Publish the document

### Step 3: Create Your Landing Page

1. In Sanity Studio, click "Page"
2. Add page details:
   - Title: "Home"
   - Slug: "home"
   - SEO Settings: Add meta title and description

3. Add modules to build your page:

   **Add Hero CTA Module:**
   - Headline: "Dein Führerschein in Rekordzeit!"
   - Subheadline: "Intensivkurse für alle Klassen – modern, schnell, elektrisch"
   - CTA Text: "Jetzt anmelden"
   - CTA Link: "/kontakt"
   - Background Image: Upload an image

   **Add License Teaser Module:**
   - Headline: "Unsere Führerscheinklassen"
   - Description: "Wähle die passende Klasse für dich"
   - Select your created license classes

   **Add Promo Box Module:**
   - Headline: "Intensivkurs Special"
   - Description: "Führerschein in nur 2 Wochen!"
   - CTA Text: "Mehr erfahren"
   - Target Page: Select your promo page
   - Accent Color: Orange
   - Image: Upload promotional image

4. Publish the page

## Using the Page in Next.js

### Option 1: Update Homepage (app/page.tsx)

```tsx
import { sanityClient } from "@/sanity/lib/client";
import { GET_LANDING_PAGE_QUERY } from "@/sanity/groq/landingPage";
import { ModuleRenderer } from "@/components/ModuleRenderer";

export default async function HomePage() {
  const pageData = await sanityClient.fetch(
    GET_LANDING_PAGE_QUERY,
    { slug: "home" },
    { next: { tags: ["page:home"], revalidate: 3600 } }
  );

  if (!pageData) {
    return <div>Page not found</div>;
  }

  return (
    <main>
      <ModuleRenderer modules={pageData.modules || []} />
    </main>
  );
}
```

### Option 2: Create Dynamic Routes

The example dynamic route is already created at `app/[slug]/page.tsx`.

To use it, just visit:

- `http://localhost:3000/home`
- `http://localhost:3000/your-slug`

## Customization

### Adding Custom Colors

Edit `app/globals.css` to add more brand colors:

```css
:root {
  --rookie-green: #10b981;
  --rookie-purple: #8b5cf6;
}

@theme inline {
  --color-rookie-green: var(--rookie-green);
  --color-rookie-purple: var(--rookie-purple);
}
```

Then use in components: `className="bg-rookie-green"`

### Creating a New Module

1. **Create Schema** (`sanity/schemas/yourModule.ts`):

```ts
export const yourModule = defineType({
  name: "YourModule",
  title: "Your Module",
  type: "object",
  fields: [
    // ... your fields
  ],
});
```

2. **Add to Registry** (`sanity/schemaTypes/index.ts`):

```ts
import { yourModule } from "../schemas/yourModule";
// ... add to types array
```

3. **Create Component** (`components/modules/YourModule.tsx`):

```tsx
"use client";
export function YourModule(props) {
  return <div>Your module content</div>;
}
```

4. **Add to ModuleRenderer** (`components/ModuleRenderer.tsx`):

```tsx
case 'YourModule':
  return <YourModule key={module._key} {...module} />;
```

5. **Update GROQ Query** if needed (`sanity/groq/landingPage.ts`)

## Testing

1. Create test content in Sanity Studio
2. Publish all documents
3. Visit the page in your browser
4. Test animations by scrolling
5. Test responsive design on mobile

## Troubleshooting

### Modules not appearing?

- Check that documents are published in Sanity
- Verify slug matches the URL
- Check browser console for errors

### Images not loading?

- Verify Sanity environment variables
- Check that alt text is added to images
- Ensure images are uploaded and published

### Animations not working?

- Check that `framer-motion` is installed
- Verify Client Component directive (`'use client'`)
- Check browser console for errors

### Colors not working?

- Verify `globals.css` has custom properties
- Check Tailwind configuration
- Use browser DevTools to inspect CSS variables

## Next Steps

- Add more license classes
- Create multiple promo pages
- Customize module designs
- Add SEO metadata to all pages
- Create `/fuehrerschein/[slug]` routes
- Create `/aktionen/[slug]` routes
- Add navigation component
- Add footer component
- Configure Sanity webhooks for revalidation

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Sanity Documentation](https://www.sanity.io/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
