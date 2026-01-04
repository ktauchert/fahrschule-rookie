# Sanity Content Template - Führerscheinklassen

## Vereinfachtes Schema

Das Schema wurde vereinfacht auf die **wirklich wichtigen, vergleichbaren Felder**:

### Strukturierte Felder (für Vergleich & Quick Facts):

- **title**: Titel der Klasse
- **slug**: URL-Pfad
- **category**: PKW, Motorrad, Anhänger, Erweiterung
- **shortDescription**: Kurzbeschreibung (max 200 Zeichen)
- **icon**: Emoji (🚗, 🏍️, etc.)
- **heroImage**: Hintergrundbild
- **minAge**: Mindestalter (Zahl)
- **theoryLessons**: Anzahl Theoriethemen gesamt (Zahl)
- **specialDrives**: Anzahl Sonderfahrten gesamt (Zahl)
- **description**: Rich Text / Portable Text (ALLES ANDERE kommt hier rein!)

### SEO:

- **metaTitle**
- **metaDescription**

---

## Beispiel: Klasse B

### Strukturierte Felder:

```
title: "Führerschein Klasse B"
slug: "klasse-b"
category: "pkw"
shortDescription: "Automatikausbildung mit Schlüsselzahl 197 – später auch Schaltgetriebe fahren möglich. Inkl. Begleitendes Fahren ab 17."
icon: "🚗"
minAge: 17
theoryLessons: 14
specialDrives: 12
```

### Description (Rich Text / Block Content):

```
## Ausbildung

Wir bilden in der Klasse B mit **Automatikfahrzeugen** aus. Mit der Erweiterung durch die Schlüsselzahl 197 ist später das Fahren mit Fahrzeugen mit Schaltgetriebe trotzdem möglich.

Für Fahrstunden der Klasse B können unsere **Pick Up Punkte** gebucht werden. Dann habt Ihr nicht so einen langen Anfahrtsweg. Pick Up Punkte gibt es in **Teltow** und **Kleinmachnow**.

## Theorie-Ausbildung

Wir machen grundsätzlich die theoretische Grundausbildung als **Express Theorie**. Das bedeutet: alle 14 Pflicht-Themen in 7 Tagen erledigen. Auf Wunsch können aber auch individuelle Termine im Einzelunterricht gebucht werden.

## Praktische Ausbildung

Die praktische Ausbildung umfasst:
- Variable Anzahl an Übungsfahrten (je nach individuellem Lernfortschritt)
- **5 Überlandfahrten** (à 45 Minuten)
- **4 Autobahnfahrten** (à 45 Minuten)
- **3 Nachtfahrten** (à 45 Minuten)

**Insgesamt 12 Sonderfahrten** sind verpflichtend.

## Benötigte Unterlagen

Es muss ein Antrag beim zuständigen Bürgeramt gestellt werden. Hierzu werden folgende Unterlagen benötigt:

- Gültiges Personaldokument
- Bescheinigung über den Besuch des Erste-Hilfe-Lehrgangs
- Aktueller Sehtest
- Ein digitales Foto (kann im Amt vor Ort gemacht werden)
- Bitte unbedingt für die Ausbildung **"B197"** angeben
- Weiterhin muss die Ausbildungsfahrschule mit Adresse benannt werden

## Begleitendes Fahren (BF17)

Bei "Begleitendes Fahren" werden zusätzliche Antragsformulare (Berlin) benötigt:

- [Antrag auf Erteilung BF17](https://service.berlin.de/dienstleistung/121589/pdf/)
- [Anlage zur Benennung der Begleitperson](http://www.berlin.de/formularverzeichnis/labo/fahrerlaubnisse-personen-und-gueterbefoerderung/formverzform.604636.php)
- [Einwilligungserklärung Begleitperson](http://www.berlin.de/formularverzeichnis/labo/fahrerlaubnisse-personen-und-gueterbefoerderung/formverzform.604635.php)

## Wichtiger Hinweis

**Zur Beachtung:** In Berlin können die Bearbeitungszeiten bis zu 8 Wochen betragen!

Der beantragte Führerschein muss mit **B197** als Klasse beantragt werden.

Erst wenn der genehmigte Antrag vorliegt, kann die theoretische Prüfung abgelegt werden. Der Besuch des Theorie-Unterrichts kann aber sofort begonnen werden, ebenso praktische Übungsstunden.
```

---

## Weitere Klassen (Quick Reference)

### Klasse B96

```
title: "Führerschein Schulung B96 Anhänger"
slug: "klasse-b96"
category: "anhaenger"
shortDescription: "Zugkombination bis max. 4.250 kg – keine Prüfungen, nur Schulung!"
icon: "🚙"
minAge: 18 (mit Klasse B)
theoryLessons: 0 (nur Schulung, keine Prüfung)
specialDrives: 0 (nur Schulung)
```

### Klasse B196

```
title: "B196 – Erweiterung auf 125 ccm"
slug: "klasse-b196"
category: "erweiterung"
shortDescription: "Mit dem Autoführerschein auch Zweiräder bis 125 ccm fahren – seit 01.01.2020 möglich."
icon: "🛵"
minAge: 25
theoryLessons: 4
specialDrives: 5 (Praxisstunden)
```

### Klasse BE

```
title: "Führerschein Klasse BE Anhänger"
slug: "klasse-be"
category: "anhaenger"
shortDescription: "Anhängerführerschein für größere Zugkombinationen – nur praktische Ausbildung."
icon: "🚚"
minAge: 18 (mit Klasse B)
theoryLessons: 0
specialDrives: 5
```

### Klasse A1

```
title: "Führerschein Klasse A1"
slug: "klasse-a1"
category: "motorrad"
shortDescription: "Leichtkrafträder bis 125 ccm – Einstieg ab 16 Jahren."
icon: "🏍️"
minAge: 16
theoryLessons: 16
specialDrives: 12
```

### Klasse A2

```
title: "Führerschein Klasse A2"
slug: "klasse-a2"
category: "motorrad"
shortDescription: "Krafträder bis 35 kW (48 PS) – Einstieg ab 18 Jahren."
icon: "🏍️"
minAge: 18
theoryLessons: 16 (entfällt bei Aufstieg von A1)
specialDrives: 12 (entfällt bei Aufstieg von A1)
```

### Klasse A

```
title: "Führerschein Klasse A"
slug: "klasse-a"
category: "motorrad"
shortDescription: "Krafträder ohne Leistungsbeschränkung – der volle Motorradführerschein."
icon: "🏍️"
minAge: 24 (Direkteinstieg) / 20 (Aufstieg von A2)
theoryLessons: 16 (entfällt bei Aufstieg von A2)
specialDrives: 12 (entfällt bei Aufstieg von A2)
```

---

## Anleitung für Sanity Studio

1. **Gehe zu**: `/studio` → Content → License Class → Create new
2. **Fülle strukturierte Felder** aus (siehe oben)
3. **Description Feld**:
   - Nutze Rich Text Editor
   - H2 für Hauptabschnitte (## in Markdown)
   - H3 für Unterabschnitte (### in Markdown)
   - **Bold** für wichtige Begriffe
   - Listen für Aufzählungen
   - Links für externe Formulare
4. **SEO Settings**: Optional ausfüllen
5. **Publish**

---

## Wichtig

- **Keine Preise** im Schema (wie gewünscht entfernt)
- Nur **3 Zahlen** für Vergleich: minAge, theoryLessons, specialDrives
- **Alles andere** → Rich Text Description
- Quick Facts werden automatisch aus den Zahlen generiert
- Content flexibel erweiterbar ohne Schema-Änderungen

Die Seite ist jetzt viel einfacher zu pflegen! 🎉
