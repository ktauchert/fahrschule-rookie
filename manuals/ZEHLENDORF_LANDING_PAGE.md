# Landingpage "Fahrschule Zehlendorf" – Content-Anleitung

## Übersicht

Die neue SEO-Landingpage `/fahrschule-zehlendorf` wurde erstellt, um bei Suchanfragen wie "Fahrschule Zehlendorf" besser gefunden zu werden.

**Technische Details:**

- **URL:** `/fahrschule-zehlendorf`
- **Slug in Sanity:** `fahrschule-zehlendorf`
- **Meta Title:** Fahrschule Berlin Zehlendorf – Express-Ausbildung | Rookie
- **Meta Description:** Moderne Fahrschule in Berlin Zehlendorf. Express-Ausbildung, schnelle Termine, erfahrene Fahrlehrer. Jetzt Führerschein in Rekordzeit starten.

---

## Inhalte in Sanity Studio erstellen

### 1. Neue Page erstellen

1. Öffne Sanity Studio: `http://localhost:3000/studio`
2. Gehe zu **Pages** → **Create** → **Page**
3. Fülle die Felder aus:
   - **Page Title:** "Fahrschule Zehlendorf"
   - **Slug:** `fahrschule-zehlendorf` (genau so!)
   - **SEO Settings:**
     - **Meta Title:** `Fahrschule Berlin Zehlendorf – Express-Ausbildung | Rookie`
     - **Meta Description:** `Moderne Fahrschule in Berlin Zehlendorf. Express-Ausbildung, schnelle Termine, erfahrene Fahrlehrer. Jetzt Führerschein in Rekordzeit starten.`

---

## Module-Struktur (von oben nach unten)

### Modul 1: Hero-Bereich (HeroCtaModule)

**Zweck:** Starker erster Eindruck mit klarer Botschaft

- **Headline:** `Fahrschule in Berlin Zehlendorf – Express-Ausbildung für deinen Führerschein`
- **Subheadline:** `Deine moderne Fahrschule in Berlin Zehlendorf. Express-Ausbildung mit persönlicher Betreuung, digitaler Terminplanung und modernen Fahrzeugen.`
- **CTA Text:** `Jetzt anmelden`
- **CTA Link:** `/anmeldung`
- **Background Image:** Helles Bild vom Standort oder Fahrzeug (ohne erkennbare Personen)
  - **Alt-Text:** `Fahrschule Rookie Standort in Berlin Zehlendorf mit modernen Fahrschulfahrzeugen`
- **Text Theme:** `Dark` (dunkler Text für helle Bilder) oder `Light` (weißer Text für dunkle Bilder)
  - **Für helle Bilder (Gebäude, Tageslicht):** Wähle `Dark`
  - **Für dunkle Bilder (Nacht, Innenräume):** Wähle `Light`
  - **Mobile-Optimierung:** Bild sollte maximal 40-50% der Höhe einnehmen

---

### Modul 2: Social Proof / Bewertungen (TextContentModule)

**Zweck:** Vertrauen durch echte Kundenbewertungen aufbauen

**Konfiguration:**

- **Headline:** `Warum so viele Schüler Rookie empfehlen`
- **Headline Tag:** `h2`
- **Background Color:** `Light Gray`
- **Max Width:** `Medium`
- **Image:** Kleines Bild (z.B. Schulungsraum oder Auto)
- **Image Position:** `Right` (Desktop) / automatisch unten (Mobile)

**Content (Rich Text):**

```
Über 100 öffentliche Bewertungen zeigen ein klares Bild: Rookie steht für eine moderne, zuverlässige und menschliche Fahrausbildung. Viele Fahrschüler berichten, dass sie sich von Anfang an gut aufgehoben fühlten – egal ob beim Autoführerschein, Motorradführerschein oder bei Erweiterungen wie A2 auf A.

**Besonders häufig gelobt werden:**

- die ruhige, geduldige Art der Fahrlehrer
- die klare Struktur im Ablauf
- die freundliche Unterstützung im Büro
- die moderne, schnelle Organisation
```

---

### Modul 3: Persönliche Betreuung (TextContentModule)

**Konfiguration:**

- **Headline:** `Persönliche Betreuung & erfahrene Fahrlehrer`
- **Headline Tag:** `h2`
- **Background Color:** `White`
- **Max Width:** `Medium`
- **Image:** Optional (z.B. Fahrlehrer-Situation, ohne erkennbare Gesichter)
- **Image Position:** `Left`

**Content:**

```
Viele Fahrschüler erwähnen, dass sie sich sicher und gut begleitet fühlten – selbst in stressigen Situationen oder bei Prüfungsangst. Die Fahrlehrer werden als geduldig, humorvoll, motivierend und professionell beschrieben.

Auch Schüler, die mehrere Führerscheine bei Rookie gemacht haben, betonen die konstant hohe Qualität.
```

---

### Modul 4: Organisation & Termine (TextContentModule)

**Konfiguration:**

- **Headline:** `Schnelle Terminvergabe & klare Organisation`
- **Headline Tag:** `h2`
- **Background Color:** `Light Gray`
- **Max Width:** `Medium`

**Content:**

```
Die Terminvergabe wird häufig als schnell und unkompliziert beschrieben – oft sogar kurzfristig.

Die Kommunikation über Telefon oder WhatsApp wird als zuverlässig und angenehm wahrgenommen.

Einige wünschen sich mehr Struktur, aber der überwiegende Teil lobt die klare Anleitung und die gute Organisation.
```

---

### Modul 5: Moderne Ausbildung (UspFeaturesModule)

**Zweck:** Konkrete Vorteile hervorheben

**Konfiguration:**

- **Headline:** `Moderne Ausbildung – von Theorie bis Praxis`
- **Subheadline:** (leer lassen)
- **Background Color:** `White`

**Features:**

1. **Icon:** `zap` | **Title:** `Kompakte Theorie` | **Description:** `Oft in wenigen Tagen abgeschlossen`
2. **Icon:** `car` | **Title:** `Moderne Fahrzeuge` | **Description:** `Inkl. E-Autos für umweltfreundliches Lernen`
3. **Icon:** `users` | **Title:** `Ruhige Lernatmosphäre` | **Description:** `Individuelle Anpassung an dein Lerntempo`
4. **Icon:** `check` | **Title:** `Klare Lernstruktur` | **Description:** `Schnelle Fortschritte durch strukturiertes Training`

---

### Modul 6: Express-Ausbildung (TextContentModule)

**Konfiguration:**

- **Headline:** `Express-Ausbildung – Schnell & effizient`
- **Headline Tag:** `h2`
- **Background Color:** `Light Blue`
- **Max Width:** `Medium`

**Content:**

```
Mit unserer Express-Ausbildung kannst du deinen Führerschein besonders schnell abschließen.

**Ideal für:**

- Berufstätige
- Studierende
- Menschen mit wenig Zeit
- alle, die schnell Ergebnisse wollen
```

---

### Modul 7: Führerscheinklassen (LicenseTeaserModule)

**Konfiguration:**

- **Headline:** `Führerscheinklassen in Zehlendorf`
- **Description:** `Alle Klassen von Auto bis Motorrad`
- **Show All Classes:** Nein
- **Selected Classes:** B, B197, BF17, A1, A2, A

---

### Modul 8: Erfolgsquote (TextContentModule)

**Konfiguration:**

- **Headline:** `Hohe Erfolgsquote & positive Prüfungserfahrungen`
- **Headline Tag:** `h2`
- **Background Color:** `White`
- **Max Width:** `Medium`

**Content:**

```
Viele Fahrschüler berichten, dass sie ihre Prüfung direkt beim ersten Versuch bestanden haben.

**Gründe, die häufig genannt werden:**

- realistische Übungsfahrten
- klare Kommunikation
- gute Vorbereitung
- ruhige, motivierende Fahrlehrer
```

---

### Modul 9: Standort Zehlendorf (ContactQuickInfoModule)

**Konfiguration:**

- **Headline:** `Dein Standort in Berlin Zehlendorf`
- **Subheadline:** `Sehr gut erreichbar aus Zehlendorf, Steglitz, Lichterfelde, Teltow und Kleinmachnow`
- **Background Color:** `Blue`
- **Show Online Booking Highlight:** Ja

**Contact Methods:**

1. **Type:** `online`
   - **Label:** `Online-Anmeldung`
   - **Value:** `/anmeldung`
   - **Button Text:** `Jetzt anmelden →`
   - **Additional Info:** `Schnelle Terminbuchung direkt online`

2. **Type:** `phone`
   - **Label:** `Telefon`
   - **Value:** `+49 30 123456` (echte Nummer einfügen!)

3. **Type:** `whatsapp`
   - **Label:** `WhatsApp`
   - **Value:** `+49 30 123456` (echte Nummer einfügen!)

---

### Modul 10: Adresse & Bild (TextContentModule)

**Konfiguration:**

- **Headline:** (leer lassen oder "Unser Standort")
- **Background Color:** `Light Gray`
- **Max Width:** `Medium`
- **Image:** Standortfoto (Außenansicht oder Eingang)
- **Image Position:** `Below`

**Content:**

```
**Adresse:**
Mühlenstraße 8a
14167 Berlin

Moderne Schulungsräume
Flexible Theorie- und Praxiszeiten
```

---

### Modul 11: Vorteile (UspFeaturesModule)

**Konfiguration:**

- **Headline:** `Vorteile unserer Fahrschule`
- **Background Color:** `White`

**Features:**

1. **Icon:** `leaf` | **Title:** `Moderne E-Fahrzeuge` | **Description:** `Umweltfreundlich lernen`
2. **Icon:** `users` | **Title:** `Persönliche Fahrlehrer-Zuordnung` | **Description:** `Dein fester Ansprechpartner`
3. **Icon:** `smartphone` | **Title:** `Digitale Terminbuchung` | **Description:** `Einfach und schnell online`
4. **Icon:** `clock` | **Title:** `Schnelle Prüfungsanmeldung` | **Description:** `Keine langen Wartezeiten`
5. **Icon:** `star` | **Title:** `Hohe Erfolgsquote` | **Description:** `Über 100 positive Bewertungen`
6. **Icon:** `heart` | **Title:** `Freundliches Team` | **Description:** `Angenehme Atmosphäre`

---

### Modul 12: Abschluss-CTA (ValuesModule)

**Konfiguration:**

- **Headline:** `Jetzt in Zehlendorf starten`
- **Lead Text:** `Ob Auto oder Motorrad – Rookie bringt dich sicher, schnell und mit viel Erfahrung zum Führerschein. Die Kombination aus moderner Ausbildung, freundlichem Team und klarer Struktur macht Rookie zu einer der beliebtesten Fahrschulen im Berliner Südwesten.`
- **Image:** Optional (Fahrzeug oder Standort)
- **Image Position:** `Right`
- **CTA Button Text:** `Jetzt anmelden`
- **CTA Button Link:** `/anmeldung`

**Values (mindestens 2 erforderlich):**

1. **Title:** `Express in wenigen Wochen` | **Description:** `Mit unserer bewährten Express-Methode zum Führerschein – strukturiert, effizient und ohne lange Wartezeiten.`

2. **Title:** `Über 100 zufriedene Fahrschüler` | **Description:** `Unsere Bewertungen sprechen für sich: Hohe Erfolgsquote, geduldige Fahrlehrer und moderne Ausbildung.`

3. **Title:** `Zentral in Zehlendorf` | **Description:** `Gut erreichbar aus Zehlendorf, Steglitz, Lichterfelde und Umgebung. Moderne Räume direkt an der Mühlenstraße.`

---

## Mobile-Optimierung (Automatisch)

Die Module sind bereits für Mobile optimiert:

✅ **Hero-Bereich:** Bild wird automatisch verkleinert  
✅ **Bilder:** Werden auf Mobile unter den Text verschoben  
✅ **Bulletpoints:** Kurz und lesbar  
✅ **CTA-Buttons:** Groß und zentriert  
✅ **Textblöcke:** Mit klaren Zwischenüberschriften

---

## SEO-Checkliste

- ✅ **Title-Tag:** Enthält "Fahrschule Zehlendorf"
- ✅ **Meta Description:** Enthält lokale Keywords
- ✅ **H1 (Hero):** Enthält "Fahrschule in Berlin Zehlendorf"
- ✅ **H2-H4:** Strukturierte Überschriften
- ✅ **Alt-Texte:** Alle Bilder beschreiben
- ✅ **Structured Data:** JSON-LD für LocalBusiness
- ✅ **Interne Links:** Zu /anmeldung und Führerscheinklassen

---

## Nach der Erstellung

1. **Preview testen:** Nutze den Preview-Modus in Sanity
2. **Mobile checken:** Teste auf verschiedenen Geräten
3. **Performance:** Bilder sollten max. 500KB sein
4. **Google Search Console:** URL nach Veröffentlichung einreichen

---

## Wartung & Updates

- **Bewertungen:** Regelmäßig neue Zitate aus echten Rezensionen hinzufügen
- **Bilder:** Saisonale Updates (z.B. neue Fahrzeuge)
- **Preise:** Falls Preise hinzugefügt werden, im Express-Modul ergänzen
- **Standort-Infos:** Öffnungszeiten und Kontaktdaten aktuell halten

---

## Neues TextContentModule

Für diese Landingpage wurde ein neues **TextContentModule** erstellt, das:

- ✅ Rich Text mit Überschriften, Listen, Zitaten unterstützt
- ✅ Optionale Bilder (links, rechts oder unten) erlaubt
- ✅ Verschiedene Hintergrundfarben bietet
- ✅ Mobile-optimiert ist (Bilder immer unter Text)

**Verwendung in anderen Seiten:** Dieses Modul kann jetzt für alle Pages verwendet werden!

---

Bei Fragen zur Content-Erstellung: Siehe Hauptdokumentation in `/manuals/SANITY_CONTENT_TEMPLATE.md`
