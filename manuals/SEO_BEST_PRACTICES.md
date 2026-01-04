# SEO Best Practices Guide

## 🎯 SEO-Architektur der Website

Diese Website nutzt ein **Zwei-Ebenen-SEO-System** für maximale Flexibilität:

### 1. Globale SEO-Defaults (`siteMetadata`)

📍 **Sanity Studio:** Einstellungen → Website Metadaten

**Zweck:** Fallback-Werte und technische Metadaten für die gesamte Website

**Felder:**

- ✅ **Title** - Standard-Titel, wenn Seite keinen eigenen hat
- ✅ **Site Name** - Name der Website (z.B. "Fahrschule Rookie")
- ✅ **Canonical URL** - Haupt-Domain (z.B. "https://fahrschule-rookie.de")
- ✅ **Description** - Standard-Beschreibung als Fallback
- 🔷 **Keywords** - Globale Keywords (für alle Seiten)
- 🔷 **Robots** - Standard-Crawling-Verhalten (z.B. "index, follow")
- 🔷 **OG Image** - Fallback Social-Media-Bild
- 🔷 **Apple Touch Icon** - Website-Icon für iOS-Geräte
- 🔷 **Social Links** - Footer-Links (Facebook, Instagram, etc.)

**Wann ausfüllen:**

- Beim initialen Website-Setup
- Bei Rebranding oder Domain-Wechsel
- Icons/Logos aktualisiert

---

### 2. Seiten-spezifische SEO (`seo`-Objekt)

📍 **Sanity Studio:** In jedem Dokument (homePage, page, licenseClass, etc.)

**Zweck:** Individuelle SEO-Optimierung pro Seite

**Felder:**

- ✅ **Meta Title** - Titel in Google-Suchergebnissen (50-60 Zeichen)
- ✅ **Meta Description** - Beschreibung in Google (150-160 Zeichen)
- 🔷 **Focus Keywords** - Haupt-Keywords für diese spezifische Seite
- 🔷 **OG Image** - Seiten-spezifisches Social-Media-Bild
- 🔷 **noIndex** - Seite von Google ausschließen (z.B. Danke-Seiten)

**Wann ausfüllen:**

- **Immer** für wichtige Seiten (Homepage, Leadmagnete, Hauptkategorien)
- **Optional** für Standardseiten (nutzt dann die globalen Defaults)

---

## 🛠️ Wie das System funktioniert

### Prioritäts-Hierarchie:

```
1. Seiten-SEO (aus seo-Objekt)
   ↓ Falls leer ↓
2. Globale Defaults (aus siteMetadata)
   ↓ Falls leer ↓
3. Hardcoded Fallbacks (im Code)
```

### Beispiel:

**Homepage-Metadata:**

- `homePage.seo.metaTitle` = "Führerschein in 3 Wochen | Fahrschule Rookie"
- `homePage.seo.metaDescription` = "Dein Express-Führerschein in Berlin..."

**→ Wird verwendet:** Seiten-spezifische Werte

**Lizenzklassen-Seite ohne SEO:**

- `licenseClass.seo.metaTitle` = _leer_
- `licenseClass.seo.metaDescription` = _leer_

**→ Wird verwendet:** Globale Defaults aus `siteMetadata.title` + `siteMetadata.description`

---

## 📋 SEO-Checkliste für neue Seiten

### Wichtige Seiten (Homepage, Leadmagnete, Kategorien):

- [ ] **Meta Title** ausgefüllt (45-55 Zeichen optimal)
  - Enthält Haupt-Keyword
  - Ist einzigartig (nicht auf anderen Seiten verwendet)
  - Inkludiert Branding am Ende: "... | Fahrschule Rookie"

- [ ] **Meta Description** ausgefüllt (145-155 Zeichen optimal)
  - Enthält Call-to-Action (z.B. "Jetzt anmelden")
  - Beschreibt Nutzen der Seite
  - Enthält 1-2 Keywords natürlich eingebaut

- [ ] **OG Image** hochgeladen (1200×630px)
  - Zeigt Marke/Logo
  - Ist ansprechend für Social Media
  - Hat Alt-Text für Barrierefreiheit

- [ ] **Focus Keywords** definiert (2-5 Keywords)
  - Haupt-Keyword (z.B. "Führerschein Berlin")
  - Sekundäre Keywords (z.B. "Fahrschule Zehlendorf", "Express-Kurs")

### Standard-Seiten:

- [ ] **Meta Title** ausgefüllt (optional)
- [ ] **Meta Description** ausgefüllt (optional)
- [ ] Falls leer: Stelle sicher, dass globale Defaults sinnvoll sind

### Seiten, die NICHT indexiert werden sollen:

- [ ] **noIndex** aktivieren
  - Danke-Seiten nach Formular-Absendung
  - Test-Seiten
  - Duplicate Content

---

## 🔧 Code-Implementierung (für Entwickler)

### 1. In Next.js Page Components:

```tsx
import { generatePageMetadata } from "@/lib/seo";
import { fetchMetadata } from "@/sanity/queries/metadata";
import type { SiteMetadata } from "@/sanity/types/siteMetadata";

export async function generateMetadata(): Promise<Metadata> {
  const [globalMeta, pageData] = await Promise.all([
    fetchMetadata(
      {},
      { next: { tags: ["site-metadata"], revalidate: 3600 } }
    ) as Promise<SiteMetadata>,
    sanityClient.fetch(YOUR_PAGE_QUERY, { slug }),
  ]);

  return generatePageMetadata(globalMeta, {
    metaTitle: pageData?.seo?.metaTitle,
    metaDescription: pageData?.seo?.metaDescription,
    ogImage: pageData?.seo?.ogImage,
    noIndex: pageData?.seo?.noIndex,
    canonicalUrl: `${globalMeta?.canonicalUrl}/your-page-slug`,
  });
}
```

### 2. In Sanity Schemas:

```typescript
import { defineType, defineField } from "sanity";

export const myPageSchema = defineType({
  name: "myPage",
  type: "document",
  fields: [
    // ... andere Felder ...

    defineField({
      name: "seo",
      title: "SEO Metadaten",
      type: "seoMetadata", // ← Wiederverwendbares Schema-Fragment
      description: "Leer lassen für Standard-Werte aus Website Metadaten",
    }),
  ],
});
```

---

## 📊 SEO-Monitoring

### Regelmäßig prüfen:

1. **Google Search Console**
   - Welche Seiten werden indexiert?
   - Gibt es Crawling-Fehler?
   - Welche Meta Titles/Descriptions werden angezeigt?

2. **Sanity Studio**
   - Sind alle Meta Titles unter 60 Zeichen?
   - Sind alle Meta Descriptions unter 160 Zeichen?
   - Gibt es doppelte Titles/Descriptions?

3. **Social Media Preview Tools**
   - Facebook Debugger: https://developers.facebook.com/tools/debug/
   - LinkedIn Post Inspector: https://www.linkedin.com/post-inspector/
   - Twitter Card Validator: https://cards-dev.twitter.com/validator

---

## 🎓 SEO-Tipps

### Meta Title Best Practices:

✅ **Gut:** "Führerschein Klasse B Berlin | Express in 3 Wochen | Fahrschule Rookie"

- Enthält Keywords (Führerschein, Berlin, Express)
- Zeigt USP (in 3 Wochen)
- Branding am Ende

❌ **Schlecht:** "Fahrschule Rookie - Willkommen"

- Keine Keywords
- Kein USP
- Nicht einzigartig

### Meta Description Best Practices:

✅ **Gut:** "Mach deinen Führerschein in nur 3 Wochen bei Fahrschule Rookie in Berlin Zehlendorf. Moderne Fahrzeuge, erfahrene Fahrlehrer & flexible Kurse. Jetzt anmelden!"

- Enthält Keywords natürlich
- Zeigt Vorteile
- Call-to-Action am Ende
- 154 Zeichen (optimal)

❌ **Schlecht:** "Hier kannst du deinen Führerschein machen."

- Zu kurz
- Keine Details
- Kein CTA

### Keyword-Strategie:

**Homepage:**

- Primär: "Fahrschule Berlin"
- Sekundär: "Führerschein Berlin", "Express-Kurs", "Zehlendorf"

**Lizenzklassen:**

- Primär: "Führerschein Klasse B Berlin"
- Sekundär: "Autoführerschein", "PKW-Führerschein"

**Express-Kurs:**

- Primär: "Intensivkurs Führerschein Berlin"
- Sekundär: "Schnellkurs", "Ferienkurs", "3 Wochen"

---

## 🚨 Häufige Fehler vermeiden

❌ **Duplicate Content:**

- Jede Seite braucht einen **einzigartigen** Meta Title
- Jede Seite braucht eine **einzigartige** Meta Description
- NICHT einfach kopieren!

❌ **Keyword Stuffing:**

- NICHT: "Führerschein Berlin Führerschein Zehlendorf Führerschein Express Führerschein Fahrschule"
- ✅ Besser: "Führerschein in Berlin Zehlendorf | Express-Kurs in 3 Wochen"

❌ **Zu lange Texte:**

- Google schneidet ab ca. 60 Zeichen (Title) und 160 Zeichen (Description) ab
- Wichtigste Info **vorne** platzieren

❌ **Vergessene noIndex-Flags:**

- Test-Seiten ohne noIndex = Google indexiert Müll
- Duplicate Pages ohne noIndex = Duplicate Content Penalty

---

## 📞 Support

Bei Fragen zur SEO-Strategie:

- Siehe `manuals/SANITY_SEO_METADATA.md` (dieses Dokument)
- Siehe `lib/seo.ts` (Code-Implementierung)
- Google Search Console: https://search.google.com/search-console

Bei technischen Problemen mit Sanity:

- Siehe `manuals/SANITY_INTEGRATION.md`
- Siehe `sanity/README.md`
