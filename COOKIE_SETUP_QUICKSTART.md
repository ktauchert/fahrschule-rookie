# Cookie Consent Setup - Quick Start

## ✅ Was wurde implementiert?

### Neue Dateien:

- ✅ `sanity/schemas/cookieConsent.ts` - Sanity Schema für Cookie-Einstellungen
- ✅ `sanity/types/cookieConsent.ts` - TypeScript Types
- ✅ `sanity/groq/cookieConsent.ts` - GROQ Query
- ✅ `lib/cookieConsent.ts` - Consent Management Utilities
- ✅ `components/CookieBanner.tsx` - Cookie Consent Banner (Client Component)
- ✅ `components/GoogleAnalytics.tsx` - GA4 Integration mit Consent-Check
- ✅ `components/CookiePreferences.tsx` - Einstellungen-Seite Komponente
- ✅ `app/cookie-einstellungen/page.tsx` - Cookie-Einstellungen Seite
- ✅ `COOKIE_CONSENT_GUIDE.md` - Ausführliche Dokumentation

### Geänderte Dateien:

- ✅ `sanity/schemaTypes/index.ts` - Schema registriert
- ✅ `app/layout.tsx` - CookieBanner & GoogleAnalytics integriert
- ✅ `app/globals.css` - Slide-up Animation hinzugefügt

## 🚀 Nächste Schritte (in dieser Reihenfolge)

### 1. Sanity Studio Content erstellen

```bash
npm run dev
```

Öffnen Sie: http://localhost:3000/studio

1. Gehen Sie zu **Content** → **Cookie Einstellungen**
2. Klicken Sie auf **"Create"**
3. Lassen Sie alle Standardwerte (diese sind bereits DSGVO-konform)
4. **WICHTIG**: Lassen Sie "Google Analytics Measurement ID" LEER bis Sie die ID vom Kunden haben
5. Klicken Sie auf **"Publish"**

### 2. Testen ohne Google Analytics ID

Die Website funktioniert bereits jetzt:

- Cookie-Banner wird angezeigt
- Benutzer können zustimmen/ablehnen
- Einstellungen werden gespeichert
- Nur Google Analytics wird nicht geladen (da keine ID vorhanden)

Testen Sie:

```
http://localhost:3000
```

**Erwartetes Verhalten:**

- ✅ Cookie-Banner erscheint beim ersten Besuch
- ✅ Nach "Alle akzeptieren" verschwindet der Banner
- ✅ Einstellungen bleiben nach Reload erhalten
- ✅ Cookie-Einstellungen Seite ist erreichbar: `/cookie-einstellungen`

### 3. Wenn Google Analytics ID verfügbar ist

1. Öffnen Sie Sanity Studio
2. Bearbeiten Sie **Cookie Einstellungen**
3. Fügen Sie die Measurement ID ein (Format: `G-XXXXXXXXXX`)
4. Publish

Google Analytics wird dann automatisch geladen wenn Benutzer zustimmen.

### 4. Optional: Footer-Link hinzufügen

Fügen Sie in `components/Footer.tsx` einen Link hinzu:

```tsx
<Link href="/cookie-einstellungen">Cookie-Einstellungen</Link>
```

### 5. Datenschutzerklärung aktualisieren

Ergänzen Sie Ihre Datenschutzerklärung mit:

- Hinweis auf Google Analytics Nutzung
- Zweck der Datenverarbeitung
- Hinweis auf Cookie-Einstellungen
- Widerrufsrecht

## 🧪 Test-Checkliste

- [ ] Banner erscheint beim ersten Besuch
- [ ] "Alle akzeptieren" funktioniert
- [ ] "Nur notwendige" funktioniert
- [ ] Details aufklappen funktioniert
- [ ] Toggle für Analytics funktioniert
- [ ] Einstellungen bleiben nach Reload
- [ ] `/cookie-einstellungen` Seite funktioniert
- [ ] Mobile Ansicht sieht gut aus
- [ ] Tastatur-Navigation funktioniert (Tab, Enter, Space)

## 🔍 Debugging

### Banner erscheint nicht?

```javascript
// Browser Console:
localStorage.removeItem("rookie_cookie_consent");
localStorage.removeItem("rookie_cookie_preferences");
location.reload();
```

### Google Analytics lädt nicht?

1. Prüfen Sie ob Measurement ID in Sanity eingetragen ist
2. Prüfen Sie Console auf Fehler
3. Prüfen Sie Consent-Status:

```javascript
// Browser Console:
localStorage.getItem("rookie_cookie_consent");
localStorage.getItem("rookie_cookie_preferences");
```

### Sanity Schema wird nicht angezeigt?

```bash
# Sanity deployen
npx sanity deploy
```

## 📋 Rechtliche Hinweise

Die Implementierung ist technisch DSGVO/TTDSG-konform:

- ✅ Opt-in basiert (Art. 6 Abs. 1 lit. a DSGVO)
- ✅ Nur notwendige Cookies ohne Consent
- ✅ Anonymisierte IPs
- ✅ Keine Google Signals
- ✅ Widerrufsrecht jederzeit möglich

**Sie müssen noch:**

- [ ] Datenschutzerklärung aktualisieren
- [ ] Auftragsverarbeitungsvertrag mit Google (optional aber empfohlen)
- [ ] Impressum & Datenschutz verlinken

## 📚 Weitere Informationen

Siehe `COOKIE_CONSENT_GUIDE.md` für:

- Detaillierte Komponentenbeschreibung
- Anpassungsmöglichkeiten
- FAQ
- Rechtliche Details

## ❓ Fragen?

Die Implementierung folgt dem vorhandenen Pattern:

- Server Components für Datenfetch
- Client Components für Interaktivität
- Sanity CMS für Content
- Tailwind für Styling
- TypeScript für Type Safety

Alle Texte sind in Sanity editierbar - kein Code-Change nötig für Textanpassungen!
