# 🚗 Fahrschule Rookie

> Modern driving school website with headless CMS, built with Next.js 15 and Sanity v4

A high-performance, SEO-optimized website for Fahrschule Rookie, a driving school in Berlin. This project showcases a modern web development approach with server-side rendering, content management, and best practices in accessibility and performance.

## ✨ Key Features

### 🎨 **Page Builder Architecture**

- Modular content blocks (Hero, License Teasers, Locations, Promo Boxes)
- Flexible page composition via Sanity CMS
- Reusable component system

### 🚀 **Performance & SEO**

- Next.js 15 App Router with Server Components
- ISR (Incremental Static Regeneration) with 1-hour revalidation
- Structured data (JSON-LD) for local business SEO
- Optimized images with `next/image`
- Core Web Vitals optimized

### 🎯 **Content Management**

- Sanity v4 headless CMS with Studio integration
- Real-time preview capabilities
- Type-safe GROQ queries
- Custom schemas for driving school content

### 🍪 **GDPR-Compliant Cookie Consent**

- Customizable cookie banner via Sanity
- Google Analytics 4 integration (consent-based)
- Cookie preferences management
- localStorage-based consent tracking

### 🎭 **Modern UI/UX**

- Tailwind CSS 4 for styling
- Framer Motion animations with `prefers-reduced-motion` support
- Responsive design (mobile-first)
- Accessible navigation and forms

## 🛠️ Tech Stack

### Frontend

- **Framework:** Next.js 15 (App Router, React Server Components)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Fonts:** Google Fonts (Poppins, Geist)

### Backend & CMS

- **CMS:** Sanity v4
- **API:** GROQ queries via `next-sanity`
- **Hosting:** Vercel
- **CDN:** Sanity CDN for images

### Analytics & Tracking

- **Analytics:** Google Analytics 4 (consent-based)
- **Consent:** Custom cookie consent banner

### External Integrations

- **Registration:** Fahrschulmanager API
- **Communication:** WhatsApp Business

## 📂 Project Structure

```
fahrschule-rookie/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Homepage
│   ├── [slug]/                  # Dynamic pages
│   ├── fuehrerschein/[slug]/    # License class pages
│   ├── aktionen/[slug]/         # Promo pages
│   └── studio/[[...tool]]/      # Sanity Studio
│
├── components/                   # React components
│   ├── Header.tsx               # Navigation
│   ├── Footer.tsx               # Footer with locations
│   ├── ModuleRenderer.tsx       # Page builder renderer
│   ├── CookieBanner.tsx         # GDPR cookie consent
│   ├── GoogleAnalytics.tsx      # GA4 integration
│   └── modules/                 # Page builder modules
│       ├── HeroCtaModule.tsx
│       ├── LicenseTeaserModule.tsx
│       └── LocationsModule.tsx
│
├── sanity/                       # Sanity CMS
│   ├── lib/
│   │   ├── client.ts            # Sanity client
│   │   └── image.ts             # Image URL builder
│   ├── groq/                    # GROQ queries
│   │   ├── landingPage.ts
│   │   ├── licenseClass.ts
│   │   └── locations.ts
│   ├── schemas/                 # Content schemas
│   │   ├── page.ts
│   │   ├── licenseClass.ts
│   │   ├── heroCtaModule.ts
│   │   └── cookieConsent.ts
│   └── types/                   # TypeScript types
│
└── manuals/                     # Documentation
    ├── ARCHITECTURE.md
    ├── LAUNCH_GUIDE.md
    └── TESTING_CHECKLIST.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Sanity account and project

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/fahrschule-rookie.git
   cd fahrschule-rookie
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file:

   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
   ```

4. **Run development server**

   ```bash
   npm run dev
   ```

5. **Access the application**
   - Website: [http://localhost:3000](http://localhost:3000)
   - Sanity Studio: [http://localhost:3000/studio](http://localhost:3000/studio)

### Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm run start

# Deploy to Vercel
vercel --prod
```

## 📋 Available Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |

## 🎨 Key Components

### Page Builder System

Pages are built from **modules** defined in Sanity:

```typescript
// Example: Landing page with modules
const page = {
  title: "Führerschein in Berlin",
  modules: [
    { _type: "HeroCtaModule", headline: "...", ... },
    { _type: "LicenseTeaserModule", classes: [...] },
    { _type: "LocationsModule", headline: "..." }
  ]
}
```

### GROQ Queries

Efficient data fetching with deep reference resolution:

```typescript
// groq/landingPage.ts
*[_type == "page" && slug.current == $slug][0] {
  _id,
  title,
  modules[] {
    _type,
    _key,
    _type == "LicenseTeaserModule" => {
      classes[]-> { title, "slug": slug.current }
    }
  }
}
```

### Cookie Consent Flow

1. User visits site → Cookie banner appears
2. User accepts/rejects → Preference saved in `localStorage`
3. Google Analytics loads only if consent given
4. User can change preferences at `/cookie-einstellungen`

## 🎯 Features Showcase

### 🏆 **SEO Optimized**

- Dynamic metadata per page
- OpenGraph tags
- Canonical URLs
- Sitemap & robots.txt
- Structured data (LocalBusiness)

### ♿ **Accessible**

- Semantic HTML
- WCAG AA color contrast
- Keyboard navigation
- Alt text for all images
- Screen reader friendly

### ⚡ **Performance**

- Server-side rendering
- Image optimization
- Code splitting
- ISR caching
- Edge CDN delivery

### 📱 **Responsive Design**

- Mobile-first approach
- Touch-friendly UI
- Adaptive layouts
- Optimized for all devices

## 📚 Documentation

Detailed documentation is available in the `/manuals` folder:

- **[ARCHITECTURE.md](manuals/ARCHITECTURE.md)** - System architecture and data flow
- **[LAUNCH_GUIDE.md](manuals/LAUNCH_GUIDE.md)** - Pre-launch checklist
- **[TESTING_CHECKLIST.md](manuals/TESTING_CHECKLIST.md)** - QA scenarios
- **[COOKIE\_\*.md](manuals/)** - Cookie consent implementation

## 🔐 Environment Variables

| Variable                         | Description         | Required |
| -------------------------------- | ------------------- | -------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`  | Sanity project ID   | Yes      |
| `NEXT_PUBLIC_SANITY_DATASET`     | Sanity dataset name | Yes      |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version  | Yes      |

## 🤝 Contributing

This is a client project and not open for contributions. However, feel free to use it as inspiration for your own projects!

## 📄 License

All rights reserved © Fahrschule Rookie

## 👨‍💻 Developer

Built with ❤️ for modern web standards and best practices.

---

**Live Site:** [fahrschule-rookie.de](https://fahrschule-rookie.de)  
**Tech Stack:** Next.js 15 • Sanity v4 • TypeScript • Tailwind CSS 4 • Framer Motion
