# Testing Checklist

## Pre-Launch Verification for Fahrschule Rookie Page Builder

### ✅ Installation Verification

- [x] `framer-motion` is installed (v12.23.24)
- [ ] Dev server runs without errors (`npm run dev`)
- [ ] Sanity Studio accessible at `/studio`
- [ ] Environment variables are set

### 🎨 Design & Styling

- [ ] Brand colors render correctly:
  - [ ] `rookie-blue` (#007AFF)
  - [ ] `rookie-orange` (#FF4500)
  - [ ] `rookie-dark` (#1F2937)
- [ ] Hover effects work on all interactive elements
- [ ] Animations trigger on scroll
- [ ] `prefers-reduced-motion` is respected

### 📱 Responsiveness

- [ ] Desktop (1920px+)
- [ ] Laptop (1280px)
- [ ] Tablet (768px)
- [ ] Mobile (375px)
- [ ] Components reflow correctly
- [ ] Text is readable at all sizes
- [ ] Touch targets are at least 44x44px

### 🧩 Module Testing

#### HeroCtaModule

- [ ] Headline renders correctly
- [ ] Subheadline displays
- [ ] CTA button links to correct URL
- [ ] Background image loads
- [ ] Dark overlay visible
- [ ] Responsive text sizing
- [ ] Fade-in animation plays

#### LicenseTeaserModule

- [ ] Headline and description render
- [ ] Grid layout works (1-3 columns)
- [ ] License classes load from references
- [ ] Icons display correctly
- [ ] Prices format correctly (German locale)
- [ ] Links to `/fuehrerschein/[slug]` work
- [ ] Staggered animations play
- [ ] Hover effects work

#### PromoBoxModule

- [ ] Headline and description render
- [ ] Image loads (if provided)
- [ ] Gradient overlay visible
- [ ] Accent color applies correctly
- [ ] Links to `/aktionen/[slug]` work
- [ ] CTA text displays
- [ ] Arrow icon animates on hover
- [ ] Fade-in-up animation plays
- [ ] Card scales on hover

### 🔗 Dynamic Linking

- [ ] License class links resolve: `/fuehrerschein/[slug]`
- [ ] Promo page links resolve: `/aktionen/[slug]`
- [ ] Slugs are correctly extracted from references
- [ ] 404 handling for missing pages

### 📊 Data Fetching

- [ ] GROQ query executes without errors
- [ ] All module types are resolved
- [ ] References are deep-resolved (slug, title)
- [ ] Images have necessary data (asset, alt)
- [ ] ISR revalidation works (1 hour)
- [ ] Cache tags are applied correctly

### ♿ Accessibility

- [ ] All images have alt text
- [ ] Semantic HTML used (`<section>`, `<h1>`, `<nav>`)
- [ ] Keyboard navigation works:
  - [ ] Tab through all links
  - [ ] Enter activates links
  - [ ] Focus visible on all elements
- [ ] Color contrast meets WCAG AA:
  - [ ] Text on backgrounds
  - [ ] Links and buttons
- [ ] Screen reader friendly:
  - [ ] Meaningful link text
  - [ ] Proper heading hierarchy
  - [ ] No empty links

### ⚡ Performance

- [ ] Lighthouse score > 90:
  - [ ] Performance
  - [ ] Accessibility
  - [ ] Best Practices
  - [ ] SEO
- [ ] Images are optimized (Next.js Image)
- [ ] No layout shift (CLS < 0.1)
- [ ] First Contentful Paint < 2s
- [ ] Time to Interactive < 3s
- [ ] Bundle size is reasonable

### 🔍 SEO

- [ ] Meta title present and unique per page
- [ ] Meta description present (150-160 chars)
- [ ] Open Graph image set
- [ ] Proper heading hierarchy (H1 → H6)
- [ ] Semantic URL structure
- [ ] `robots.txt` configured
- [ ] Sitemap generated

### 🧪 Content Testing

#### In Sanity Studio

- [ ] Create a license class document
- [ ] Create a promo page document
- [ ] Create a page with all 3 module types
- [ ] Publish all documents
- [ ] Verify preview works

#### On Frontend

- [ ] Navigate to test page
- [ ] All modules render
- [ ] Content matches Sanity
- [ ] Update content in Sanity
- [ ] Wait for revalidation (or trigger manually)
- [ ] Verify content updates on frontend

### 🌐 Browser Testing

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### 🐛 Error Handling

- [ ] Invalid slug returns 404
- [ ] Missing modules array doesn't crash
- [ ] Empty modules array renders nothing
- [ ] Missing images don't break layout
- [ ] Missing reference doesn't crash (targetPage, classes)
- [ ] Console has no errors
- [ ] No TypeScript errors in build

### 📝 Code Quality

- [ ] TypeScript compiles without errors
- [ ] ESLint passes with no warnings
- [ ] No console.log statements in production code
- [ ] All imports resolve correctly
- [ ] No unused variables or imports
- [ ] Code is properly formatted

### 🚀 Build & Deployment

- [ ] `npm run build` succeeds
- [ ] `npm run start` works
- [ ] Static pages generated correctly
- [ ] ISR pages revalidate
- [ ] Environment variables are set in production
- [ ] CDN serves static assets

### 📚 Documentation

- [ ] README is complete
- [ ] QUICKSTART guide is accurate
- [ ] Code has inline comments
- [ ] Schema descriptions are clear
- [ ] TypeScript types are documented

## Testing Scenarios

### Scenario 1: Homepage with All Modules

1. Create page with slug "home"
2. Add HeroCtaModule
3. Add LicenseTeaserModule with 3 license classes
4. Add PromoBoxModule linking to promo page
5. Publish
6. Visit `/home`
7. Verify all modules render correctly

### Scenario 2: Empty Page

1. Create page with no modules
2. Publish
3. Visit page
4. Verify no crash, graceful empty state

### Scenario 3: Content Update Flow

1. Create and publish page
2. Visit page in browser
3. Update content in Sanity
4. Publish changes
5. Wait for revalidation (1 hour or trigger)
6. Refresh browser
7. Verify changes appear

### Scenario 4: Mobile User Journey

1. Open site on mobile device
2. Scroll through page
3. Observe animations
4. Tap on license class card
5. Navigate to license class page
6. Use back button
7. Verify navigation works smoothly

### Scenario 5: Accessibility Flow

1. Disable CSS
2. Verify content still makes sense
3. Enable screen reader
4. Navigate page with keyboard only
5. Verify all content is accessible
6. Check color contrast with tools

## Post-Launch Monitoring

- [ ] Monitor error logs
- [ ] Check Core Web Vitals
- [ ] Review user analytics
- [ ] Gather feedback
- [ ] Monitor Sanity API usage
- [ ] Check CDN cache hit rate

## Notes

**Date Tested**: ******\_\_\_******

**Tested By**: ******\_\_\_******

**Environment**: ☐ Development ☐ Staging ☐ Production

**Issues Found**:

---

---

---
