# On-Demand Revalidation Setup

## Übersicht

Statt alle 10 Sekunden zu prüfen ob Content sich geändert hat (= viele ISR writes), nutzen wir **On-Demand Revalidation**:

```
Content ändert sich in Sanity
        ↓
Sanity schickt Webhook an /api/revalidate
        ↓
Next.js invalidiert nur die betroffenen Cache-Tags
        ↓
Nächster Request → Seite wird neu generiert
```

**Ergebnis:** ISR Writes sinken um 90%+, Content ist trotzdem sofort aktuell.

---

## Setup: Sanity Webhook

### 1. Secret generieren

Erstelle ein sicheres Secret (z.B. mit `openssl rand -base64 32`):

```
SANITY_REVALIDATE_SECRET=dein-geheimes-token-hier
```

Füge es zu deinen Environment Variables hinzu:
- Lokal: `.env.local`
- Vercel: Project Settings → Environment Variables

### 2. Webhook in Sanity erstellen

1. Gehe zu [sanity.io/manage](https://sanity.io/manage)
2. Wähle dein Projekt
3. Klicke auf **Webhooks** → **Create Webhook**

**Konfiguration:**

| Feld | Wert |
|------|------|
| **Name** | `Next.js Revalidation` |
| **URL** | `https://deine-domain.de/api/revalidate` |
| **Dataset** | `production` (oder dein Dataset) |
| **Trigger on** | ✅ Create, ✅ Update, ✅ Delete |
| **Filter** | Leer lassen (alle Dokumente) |
| **Projection** | `{_type, slug}` |
| **Secret** | Dein `SANITY_REVALIDATE_SECRET` |
| **HTTP method** | `POST` |

### 3. Webhook testen

Nach dem Speichern eines Dokuments in Sanity:

1. Prüfe Vercel Logs (Functions → `/api/revalidate`)
2. Erwartete Response:
   ```json
   {
     "revalidated": true,
     "tags": ["license-classes", "license:klasse-b"],
     "now": 1234567890
   }
   ```

---

## Cache-Tag-Mapping

Der Webhook invalidiert je nach Dokumenttyp verschiedene Tags:

| Document Type | Cache Tags |
|---------------|------------|
| `siteMetadata` | `site-metadata` |
| `cookieConsent` | `cookie-consent` |
| `homePage` | `homepage` |
| `themeSettings` | `theme-settings` |
| `page` | `pages`, `page:{slug}` |
| `legalPage` | `legal-pages`, `legal:{slug}` |
| `licenseClass` | `license-classes`, `license:{slug}` |
| `promoPage` | `promos`, `promo:{slug}` |
| `expressCoursePage` | `express-course` |
| `location` | `locations` |

---

## Fallback-Strategie

Falls der Webhook fehlschlägt, greift die Zeit-basierte Revalidation:

- **Production:** 24 Stunden (`SANITY_REVALIDATE_TIME = 86400`)
- **Development:** 10 Minuten (`SANITY_REVALIDATE_TIME_DEV = 600`)

Das ist ein Sicherheitsnetz, nicht die primäre Strategie.

---

## Vercel-Limits optimiert

Mit dieser Strategie:

| Metrik | Vorher (10s) | Nachher (On-Demand) |
|--------|--------------|---------------------|
| ISR Writes | ~80K/Monat | ~1K/Monat |
| Function Invocations | Hoch | Nur bei Content-Änderungen |
| CPU Time | Hoch | Minimal |

---

## Entwicklung & Debugging

### Manuell testen (ohne Sanity)

```bash
curl -X POST https://localhost:3000/api/revalidate \
  -H "Content-Type: application/json" \
  -d '{"_type": "licenseClass", "slug": {"current": "klasse-b"}}'
```

### Status prüfen

```bash
curl https://deine-domain.de/api/revalidate
# Response: { "status": "ok", "hasSecret": true }
```

### Logs in Vercel

1. Vercel Dashboard → Project → Logs
2. Filter: `api/revalidate`
3. Jeder Webhook-Call wird geloggt mit Type, Slug, und invalidated Tags

---

## Troubleshooting

**Webhook kommt nicht an:**
- Prüfe Sanity Webhook Logs unter sanity.io/manage
- Stelle sicher dass die URL korrekt ist (https, keine Redirects)

**401 Invalid Signature:**
- `SANITY_REVALIDATE_SECRET` stimmt nicht mit Sanity Webhook Secret überein

**Content nicht aktualisiert:**
- Prüfe ob der richtige Cache-Tag in der Query verwendet wird
- Vergleiche Tag-Namen in `/api/revalidate/route.ts` mit den Queries

---

## Referenz

- [Next.js On-Demand Revalidation](https://nextjs.org/docs/app/building-your-application/data-fetching/incremental-static-regeneration)
- [Sanity Webhooks](https://www.sanity.io/docs/webhooks)
- [next-sanity Webhook Helper](https://github.com/sanity-io/next-sanity#webhook-helpers)
