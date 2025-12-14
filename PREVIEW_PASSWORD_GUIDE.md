# Passwort-Schutz für Preview-Umgebungen

## 🔒 Übersicht

Die Seite kann mit einem einfachen Passwort geschützt werden, um sie Kunden zur Prüfung bereitzustellen, ohne dass sie öffentlich zugänglich ist.

## 🚀 Aktivierung

### Lokale Entwicklung

In `.env.local`:

```env
NEXT_PUBLIC_PREVIEW_MODE=true
NEXT_PUBLIC_PREVIEW_PASSWORD=dein-sicheres-passwort
```

### Vercel Deployment (Preview/Staging)

1. Gehe zu deinem Vercel Projekt → **Settings** → **Environment Variables**

2. Füge hinzu:
   - **Variable:** `NEXT_PUBLIC_PREVIEW_MODE`
   - **Value:** `true`
   - **Environment:** Preview (und optional Development)

3. Füge hinzu:
   - **Variable:** `NEXT_PUBLIC_PREVIEW_PASSWORD`
   - **Value:** `dein-sicheres-passwort`
   - **Environment:** Preview (und optional Development)

4. **Wichtig:** Füge diese Variablen **NICHT** zur Production-Umgebung hinzu!

### Production

In der Production-Umgebung sollten diese Variablen **nicht gesetzt** sein oder `NEXT_PUBLIC_PREVIEW_MODE=false` sein, damit die Seite öffentlich zugänglich ist.

## 📝 Funktionsweise

- **localStorage-basiert:** Das eingegebene Passwort wird im Browser gespeichert
- **Client-side only:** Keine Server-side Authentifizierung
- **Logout-Button:** Unten rechts kann der Zugang wieder beendet werden
- **Automatischer Zugang:** Nach einmaliger Eingabe bleibt der Zugang bestehen

## 🎨 Features

- ✅ Moderne, responsive UI mit Fahrschule Rookie Branding
- ✅ Passwort-Eingabe mit Fehlerbehandlung
- ✅ LocalStorage-Persistenz
- ✅ Logout-Funktion
- ✅ Nur in Preview-Modus aktiv
- ✅ Keine Auswirkung auf Production

## 🔐 Standard-Passwort

Falls kein Passwort gesetzt wird, ist das Standard-Passwort: `rookie2024`

**Wichtig:** Ändere dies für echte Preview-Umgebungen!

## 🎯 Verwendung für Kunden-Preview

1. Deploy auf Vercel (Preview Branch)
2. Setze `NEXT_PUBLIC_PREVIEW_MODE=true`
3. Setze ein sicheres Passwort
4. Sende dem Kunden:
   - Preview-URL
   - Passwort
5. Kunde gibt Passwort ein → Kann Seite prüfen

## 🔄 Deaktivierung

Um den Schutz zu deaktivieren:

- Setze `NEXT_PUBLIC_PREVIEW_MODE=false` oder
- Entferne die Variable komplett

## 📱 Browser-Kompatibilität

Funktioniert in allen modernen Browsern, die localStorage unterstützen.

## ⚠️ Hinweis

Dies ist **kein** hochsicherer Schutz! Es eignet sich für:

- ✅ Kunden-Previews
- ✅ Staging-Umgebungen
- ✅ Interne Prüfungen

**Nicht geeignet für:**

- ❌ Sensible Daten
- ❌ Produktions-Umgebungen
- ❌ Hochsicherheits-Anforderungen

Für echte Sicherheit verwende Vercel's Authentication oder eine richtige Auth-Lösung.
