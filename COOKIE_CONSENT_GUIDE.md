# Cookie Consent & Google Analytics Setup

## Übersicht

Ein DSGVO/TTDSG-konformes Cookie Consent System für die Fahrschule Rookie Website mit Google Analytics 4 Integration.

## Features

✅ **DSGVO-konform**: Opt-in-basiert gemäß Art. 6 Abs. 1 lit. a DSGVO  
✅ **TTDSG-konform**: Erfüllt §25 TTDSG Anforderungen  
✅ **Deutsche Sprache**: Vollständig auf Deutsch  
✅ **Sanity CMS Integration**: Alle Texte sind im CMS editierbar  
✅ **Privacy-First**: Anonymisierte IP, keine Google Signals  
✅ **Barrierearm**: Semantisches HTML, ARIA-Labels, Tastaturnavigation  
✅ **Responsive Design**: Funktioniert auf allen Geräten

## Installation & Setup

### 1. Sanity Studio konfigurieren

Das Cookie Consent Schema wurde bereits zu Sanity hinzugefügt. Starten Sie Sanity Studio:

\`\`\`bash
npm run dev
\`\`\`

Öffnen Sie `http://localhost:3000/studio` und:

1. Gehen Sie zu **Content** → **Cookie Einstellungen**
2. Erstellen Sie ein neues Dokument (es sollte nur eines geben - Singleton)
3. Fügen Sie die **Google Analytics Measurement ID** ein (Format: `G-XXXXXXXXXX`)
4. Passen Sie bei Bedarf die Texte an (Standardwerte sind bereits gesetzt)
5. Klicken Sie auf **Publish**

### 2. Google Analytics 4 Property erstellen

Falls noch nicht vorhanden:

1. Gehen Sie zu [Google Analytics](https://analytics.google.com/)
2. Erstellen Sie eine neue Property für die Website
3. Wählen Sie **Web** als Platform
4. Kopieren Sie die **Measurement ID** (beginnt mit `G-`)
5. Fügen Sie diese in Sanity unter "Cookie Einstellungen" ein

### 3. Testen

1. Starten Sie den Dev-Server: `npm run dev`
2. Öffnen Sie die Website
3. Das Cookie-Banner sollte erscheinen
4. Testen Sie beide Optionen:
   - "Alle akzeptieren" → Google Analytics wird geladen
   - "Nur notwendige" → Google Analytics wird NICHT geladen

### 4. Consent überprüfen

In den Browser Developer Tools:

\`\`\`javascript
// Prüfen Sie localStorage
localStorage.getItem('rookie_cookie_consent')
localStorage.getItem('rookie_cookie_preferences')

// Prüfen Sie ob GA geladen wurde
console.log(typeof window.gtag !== 'undefined')
\`\`\`

## Komponenten

### 1. CookieBanner (`components/CookieBanner.tsx`)

Der Haupt-Cookie-Consent-Banner mit:

- Transparenter Erklärung der Cookie-Nutzung
- Detailansicht mit Toggle für Analyse-Cookies
- Drei Aktionen: Details anzeigen, Nur notwendige, Alle akzeptieren
- Backdrop zur Hervorhebung
- Slide-up Animation

### 2. GoogleAnalytics (`components/GoogleAnalytics.tsx`)

Lädt Google Analytics nur bei Zustimmung:

- Prüft Consent-Status bei Mount
- Hört auf Consent-Änderungen
- Anonymisierte IP (`anonymize_ip: true`)
- Keine Google Signals
- Keine Werbe-Personalisierung
- Cookie-Cleanup bei Widerruf

### 3. CookiePreferences (`components/CookiePreferences.tsx`)

Standalone-Komponente für eine Datenschutz-/Cookie-Seite:

- Zeigt aktuelle Einstellungen
- Ermöglicht Änderung der Präferenzen
- Zurücksetzen-Funktion
- Rechtliche Informationen zu DSGVO/TTDSG

### 4. Cookie Utilities (`lib/cookieConsent.ts`)

Helper-Funktionen für Consent-Management:

- `getConsentStatus()` - Aktuellen Status abrufen
- `getCookiePreferences()` - Präferenzen abrufen
- `saveConsent()` - Consent speichern
- `acceptAllCookies()` - Alle akzeptieren
- `acceptNecessaryCookies()` - Nur notwendige
- `resetConsent()` - Zurücksetzen
- `isAnalyticsAllowed()` - Prüfen ob Analytics erlaubt

## Rechtliche Aspekte

### DSGVO Compliance

- ✅ **Art. 6 Abs. 1 lit. a**: Einwilligung als Rechtsgrundlage
- ✅ **Art. 7**: Nachweis der Einwilligung (localStorage)
- ✅ **Art. 13**: Transparente Information
- ✅ **Art. 21**: Widerspruchsrecht (jederzeit änderbar)

### TTDSG Compliance

- ✅ **§25 Abs. 1**: Einwilligung vor Cookie-Speicherung
- ✅ Nur technisch notwendige Cookies ohne Einwilligung
- ✅ Klare Trennung zwischen notwendigen und analytischen Cookies

### Empfehlungen

1. **Datenschutzerklärung aktualisieren**:
   - Google Analytics Nutzung erwähnen
   - Zweck der Datenverarbeitung
   - Datenübermittlung in die USA (Google)
   - Widerrufsrecht erklären
   - Link zur Cookie-Einstellungsseite

2. **Cookie-Einstellungen Seite erstellen**:

   ```tsx
   // app/cookie-einstellungen/page.tsx
   import { CookiePreferences } from "@/components/CookiePreferences";
   import { sanityClient } from "@/sanity/lib/client";
   import { GET_COOKIE_CONSENT_QUERY } from "@/sanity/groq/cookieConsent";

   export default async function CookieSettingsPage() {
     const settings = await sanityClient.fetch(GET_COOKIE_CONSENT_QUERY);

     return (
       <div className="container mx-auto py-12 px-4">
         <CookiePreferences settings={settings} />
       </div>
     );
   }
   ```

3. **Footer Link hinzufügen**:
   ```tsx
   <Link href="/cookie-einstellungen">Cookie-Einstellungen</Link>
   ```

## Anpassungen

### Texte ändern

Alle Texte sind in Sanity editierbar unter **Cookie Einstellungen**:

- Banner Titel & Text
- Button-Beschriftungen
- Cookie-Kategorie Beschreibungen
- Datenschutz-Link

### Styling anpassen

Die Komponenten verwenden Tailwind CSS Klassen:

- `rookie-orange` - Primärfarbe für Buttons
- `rookie-navy` - Textfarbe für Überschriften
- Passen Sie diese in den Komponenten an

### Weitere Cookie-Kategorien

Um zusätzliche Kategorien (z.B. Marketing) hinzuzufügen:

1. Erweitern Sie das Schema in `sanity/schemas/cookieConsent.ts`
2. Aktualisieren Sie `CookiePreferences` Type
3. Erweitern Sie die UI-Komponenten
4. Passen Sie die Consent-Logik an

## Häufige Fragen

**Q: Wird Google Analytics auf jeder Seite geladen?**  
A: Ja, die `GoogleAnalytics` Komponente ist im Root Layout, prüft aber den Consent-Status.

**Q: Was passiert bei Page-Wechseln?**  
A: Google Analytics trackt automatisch alle Routen-Änderungen in Next.js.

**Q: Wie kann ich Consent zurücksetzen (für Tests)?**  
A: Öffnen Sie Developer Tools Console:
\`\`\`javascript
localStorage.removeItem('rookie_cookie_consent');
localStorage.removeItem('rookie_cookie_preferences');
location.reload();
\`\`\`

**Q: Werden alte Cookies gelöscht bei Widerruf?**  
A: Ja, die `GoogleAnalytics` Komponente löscht GA-Cookies wenn Consent widerrufen wird.

**Q: Ist das DSGVO-konform?**  
A: Die technische Implementierung ist konform. Sie müssen jedoch:

- Eine aktuelle Datenschutzerklärung haben
- Google Analytics in Ihrer Datenschutzerklärung erwähnen
- Ggf. einen Auftragsverarbeitungsvertrag mit Google abschließen

## Support & Wartung

### Sanity Schema Version

Falls Sie das Schema später ändern müssen:
\`\`\`bash

# Schema in Sanity Studio deployen

npx sanity deploy
\`\`\`

### TypeScript Types aktualisieren

Bei Schema-Änderungen passen Sie auch an:

- `sanity/types/cookieConsent.ts`
- `sanity/groq/cookieConsent.ts`

### Testing Checklist

- [ ] Banner erscheint beim ersten Besuch
- [ ] "Alle akzeptieren" aktiviert Google Analytics
- [ ] "Nur notwendige" verhindert Google Analytics
- [ ] Details können aufgeklappt werden
- [ ] Toggle funktioniert für Analyse-Cookies
- [ ] "Einstellungen speichern" speichert korrekt
- [ ] Consent bleibt nach Page-Reload erhalten
- [ ] Widerruf löscht GA-Cookies
- [ ] Mobile Ansicht funktioniert
- [ ] Tastaturnavigation funktioniert
- [ ] ARIA-Labels sind vorhanden

## Nächste Schritte

1. ✅ Implementierung abgeschlossen
2. ⏳ Google Analytics Measurement ID vom Kunden erhalten
3. ⏳ ID in Sanity Studio eintragen
4. ⏳ Datenschutzerklärung aktualisieren
5. ⏳ Cookie-Einstellungen Seite erstellen
6. ⏳ Footer-Link zu Cookie-Einstellungen hinzufügen
7. ⏳ Testing durchführen
8. ⏳ Live deployment

---

**Version:** 1.0.0  
**Letzte Aktualisierung:** Dezember 2024  
**Autor:** GitHub Copilot
