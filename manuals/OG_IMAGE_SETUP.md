# Open Graph (OG) Image Setup für Bing & Social Media

## Überblick

Open Graph Images werden von Social Media Plattformen (Facebook, LinkedIn, Twitter/X) und Suchmaschinen (Bing) verwendet, um visuelle Vorschaubilder anzuzeigen, wenn deine Website geteilt wird.

**Empfohlene Bildgröße:** 1200×630 Pixel (1.91:1 Verhältnis)

---

## Hierarchie der OG-Bilder

Das System verwendet eine **Fallback-Hierarchie**:

1. **Seitenspezifisches OG-Bild** (falls vorhanden)
2. **Globales OG-Bild** (als Fallback)

---

## 1. Globales OG-Bild (Standard für alle Seiten)

### So konfigurierst du es:

1. Öffne Sanity Studio: `http://localhost:3000/studio`
2. Navigiere zu **"Site Metadata"** (Singleton-Dokument)
3. Scrolle zum Feld **"Open Graph Image"**
4. Lade ein Bild hoch:
   - **Größe:** 1200×630px
   - **Format:** JPG oder PNG
   - **Inhalt:** Logo + Tagline wie:
     - "Fahrschule Rookie Berlin"
     - "Dein Führerschein in 3 Wochen"
5. **Alt-Text** hinzufügen (z.B. "Fahrschule Rookie Logo")
6. **Publish** klicken

### Verwendete Seiten:

- Homepage
- Über Uns
- Anmeldung
- Alle Seiten ohne eigenes OG-Bild

---

## 2. Seitenspezifische OG-Bilder

### A) Führerscheinklassen (`/fuehrerschein/[slug]`)

**Beispiel:** Ein Bild speziell für "Führerschein Klasse B"

1. Öffne Sanity Studio → **"License Classes"**
2. Wähle eine Führerscheinklasse (z.B. "Klasse B")
3. Scrolle zu **"SEO Settings"**
4. Erweitere das **"Open Graph Image"** Feld
5. Lade ein klassenspezifisches Bild hoch:
   - Zeige z.B. ein Auto für Klasse B, Motorrad für Klasse A
   - Füge Text hinzu: "Führerschein Klasse B - Fahrschule Rookie"
6. Alt-Text hinzufügen
7. **Publish**

**Vorteil:** Jede Klasse hat ein visuell passendes Bild für Social Shares.

---

### B) Promo-Seiten (`/aktionen/[slug]`)

**Beispiel:** Sommer-Aktion, Rabatt-Angebote

1. Sanity Studio → **"Promo Pages"**
2. Wähle oder erstelle eine Promo-Seite
3. **"SEO Settings"** → **"Open Graph Image"**
4. Lade ein werbewirksames Bild hoch:
   - Rabatt-Badge, Countdown-Timer, etc.
   - Text: "Sommer-Aktion 2026 - 20% Rabatt"
5. **Publish**

---

### C) Express Ausbildung Seite (`/express-ausbildung`)

1. Sanity Studio → **"Express Ausbildung Seite"** (Singleton)
2. **"SEO Einstellungen"** → **"Open Graph Image"**
3. Lade ein dynamisches Bild hoch:
   - Zeige z.B. einen Kalender mit "3 Wochen" Markierung
   - Text: "Führerschein in 3 Wochen - Express Ausbildung"
4. **Publish**

---

### D) Normale Pages (`/[slug]`)

**Beispiel:** Über Uns, Kontakt, etc.

1. Sanity Studio → **"Pages"**
2. Wähle eine Seite
3. **"SEO"** → **"Open Graph Image"**
4. Lade ein passendes Bild hoch
5. **Publish**

---

## 3. Implementierungs-Details (für Entwickler)

### Schema-Struktur

Alle relevanten Schemas haben jetzt ein `ogImage` Feld im `seo`-Objekt:

```typescript
seo: {
  metaTitle: string;
  metaDescription: string;
  ogImage: {
    asset: {
      url: string;
      metadata: {
        dimensions: {
          width: number;
          height: number;
        }
      }
    }
    alt: string;
  }
}
```

### GROQ Queries

Alle Queries holen das OG-Bild:

```groq
seo {
  metaTitle,
  metaDescription,
  ogImage {
    asset-> {
      url,
      metadata {
        dimensions {
          width,
          height
        }
      }
    },
    alt
  }
}
```

### Metadata Generation

Beispiel aus `licenseClass` Page:

```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const licenseClass = await fetchData(params.slug);

  return {
    title: licenseClass.seo?.metaTitle || licenseClass.title,
    description: licenseClass.seo?.metaDescription,
    openGraph: {
      title: licenseClass.seo?.metaTitle,
      description: licenseClass.seo?.metaDescription,
      locale: "de_DE",
      type: "website",
      // Seitenspezifisches OG-Bild, falls vorhanden
      images: licenseClass.seo?.ogImage?.asset?.url
        ? [
            {
              url: licenseClass.seo.ogImage.asset.url,
              width:
                licenseClass.seo.ogImage.asset.metadata?.dimensions?.width ||
                1200,
              height:
                licenseClass.seo.ogImage.asset.metadata?.dimensions?.height ||
                630,
              alt: licenseClass.seo.ogImage.alt || licenseClass.title,
            },
          ]
        : [], // Falls leer, greift das globale OG-Bild aus layout.tsx
    },
  };
}
```

---

## 4. Best Practices für OG-Bilder

### Bilddesign

✅ **Text lesbar halten** - Große Schrift (min. 60px), hoher Kontrast  
✅ **Safe Zone beachten** - Wichtige Elemente 10% vom Rand weg  
✅ **Logo platzieren** - Top-left oder Top-right für Branding  
✅ **Call-to-Action** - "Jetzt anmelden", "Mehr erfahren"  
✅ **Brand-Farben** - rookie-blue (#007AFF), rookie-orange (#FF4500)

### Technische Anforderungen

- **Größe:** 1200×630px (1.91:1)
- **Dateigröße:** < 8 MB (idealerweise < 1 MB)
- **Format:** JPG (für Fotos), PNG (für Grafiken mit Text)
- **Auflösung:** 72 DPI für Web

### Text-Overlay Tipps

```
[Logo]               Fahrschule Rookie

         Führerschein Klasse B
       Deine Freiheit auf 4 Rädern

                              [CTA Button]
```

---

## 5. Testing & Validation

### Social Media Debugger Tools

Nach dem Hochladen und Veröffentlichen teste deine OG-Bilder:

**Facebook/Meta Debugger:**
https://developers.facebook.com/tools/debug/

**LinkedIn Post Inspector:**
https://www.linkedin.com/post-inspector/

**Twitter Card Validator:**
https://cards-dev.twitter.com/validator

**Bing Webmaster Tools:**
https://www.bing.com/webmasters/

### Testen im Browser

Inspiziere den HTML `<head>` auf deiner Seite:

```html
<meta property="og:image" content="https://cdn.sanity.io/.../image.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta
  property="og:image:alt"
  content="Führerschein Klasse B - Fahrschule Rookie"
/>
```

---

## 6. Checklist: Launch-Ready OG-Images

- [ ] Globales OG-Bild in Site Metadata hochgeladen
- [ ] Klasse B, A, A1, A2 haben eigene OG-Bilder
- [ ] Express-Seite hat ein OG-Bild
- [ ] Alle Bilder sind 1200×630px
- [ ] Alle Bilder haben Alt-Text
- [ ] Mit Facebook Debugger getestet
- [ ] Mit LinkedIn Inspector getestet
- [ ] Mit Bing Webmaster Tools getestet

---

## 7. Fallback-Logik

**Was passiert, wenn kein OG-Bild vorhanden ist?**

1. **Seitenspezifische Seite** (z.B. `/fuehrerschein/klasse-b`):
   - Prüft `licenseClass.seo.ogImage`
   - Falls leer → Greift auf das **globale OG-Bild** aus `Site Metadata` zurück
2. **Homepage & andere Seiten:**
   - Verwenden immer das **globale OG-Bild** aus `layout.tsx`

**Code-Beispiel:**

```typescript
// layout.tsx (global)
openGraph: {
  images: metadata?.ogImage?.asset?.url
    ? [{ url: metadata.ogImage.asset.url, ... }]
    : [],
}

// Seitenspezifisch (z.B. licenseClass)
openGraph: {
  images: licenseClass.seo?.ogImage?.asset?.url
    ? [{ url: licenseClass.seo.ogImage.asset.url, ... }]
    : [], // Hier greift dann das globale Bild aus layout.tsx
}
```

---

## 8. Beispiel-Workflow

**Szenario:** Du willst für "Führerschein Klasse B" ein eigenes OG-Bild erstellen.

### Schritt 1: Bild erstellen

Tool: Canva, Figma, Photoshop

**Design:**

```
┌─────────────────────────────────────┐
│  [Rookie Logo]     1200×630px       │
│                                     │
│      Führerschein Klasse B          │
│   Deine Freiheit auf 4 Rädern      │
│                                     │
│   [Auto-Bild]                       │
│                                     │
│          [Jetzt anmelden ›]         │
└─────────────────────────────────────┘
```

### Schritt 2: Bild hochladen

1. Sanity Studio → License Classes → Klasse B
2. SEO Settings → Open Graph Image
3. Upload `klasse-b-og.jpg`
4. Alt-Text: "Führerschein Klasse B - Fahrschule Rookie Berlin"
5. Publish

### Schritt 3: Testen

```bash
# URL kopieren:
https://fahrschule-rookie.de/fuehrerschein/klasse-b

# Facebook Debugger öffnen:
https://developers.facebook.com/tools/debug/

# URL einfügen und "Scrape Again" klicken
```

**Erwartetes Ergebnis:**

- Bild wird angezeigt
- Titel: "Führerschein Klasse B | Fahrschule Rookie"
- Beschreibung: SEO-Meta-Description

---

## 9. Troubleshooting

### Problem: Bild wird nicht angezeigt

**Lösung 1:** Cache löschen

- Facebook Debugger: "Scrape Again"
- LinkedIn: "Post Inspector" nutzen

**Lösung 2:** Bild-URL prüfen

```typescript
console.log(licenseClass.seo?.ogImage?.asset?.url);
// Sollte eine CDN-URL sein: https://cdn.sanity.io/...
```

**Lösung 3:** GROQ Query prüfen

```groq
// Stelle sicher, dass das Query ogImage holt:
seo {
  ogImage {
    asset-> { url }
  }
}
```

### Problem: Falsches Bild wird angezeigt

**Ursache:** Social Media Plattformen cachen OG-Bilder aggressiv.

**Lösung:**

1. Bild in Sanity ersetzen
2. Publish
3. Facebook Debugger: "Scrape Again"
4. Warte 24h für vollständige Aktualisierung

---

## 10. Zusammenfassung

✅ **Globales OG-Bild** in Site Metadata ist das Basis-Fallback  
✅ **Seitenspezifische OG-Bilder** überschreiben das globale Bild  
✅ **Alle Schemas erweitert:** licenseClass, promoPage, expressCoursePage  
✅ **GROQ Queries aktualisiert:** Holen ogImage-Daten  
✅ **Metadata Functions aktualisiert:** Verwenden seitenspezifische OG-Bilder

**Next Steps:**

1. Globales OG-Bild in Sanity hochladen
2. Wichtigste Seiten mit eigenen OG-Bildern versehen (Klasse B, Express)
3. Mit Facebook/Bing Debugger testen
4. Bei Launch alle Seiten durchgehen

---

**Fragen?** Siehe [SEO_BEST_PRACTICES.md](./SEO_BEST_PRACTICES.md) für weitere SEO-Tipps.
