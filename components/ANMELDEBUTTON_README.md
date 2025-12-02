# AnmeldeButton Komponente

## Warum POST-Form statt direkter Link?

Die Anmelde-URL verwendet **nicht** einen einfachen GET-Request (normaler Link), sondern erfordert einen **POST-Request** mit einem verschlüsselten Token.

### Technische Erklärung:

```
https://api.fahrschulmanager.de/onlineanmeldung/authenticate?t=oH%2BenRuJEfdHHfsX0l0oIfaW4eovJ%2BrPbXl9pNiXC942cVShUz7khzZbs%2FXOVwUDq5%2F6HLcIrmfroJtKh3r7PQ%3D%3D
```

**Warum funktioniert ein direkter Link nicht?**

1. **Authentifizierung erforderlich**: Der Fahrschulmanager-API Endpoint `/authenticate` erwartet einen POST-Request
2. **Token-Validierung**: Das Token (`t`-Parameter) wird nur bei POST-Requests akzeptiert
3. **Sicherheit**: POST-Requests verhindern, dass sensible Authentifizierungs-Tokens in Browser-History oder Server-Logs gespeichert werden
4. **API-Design**: Die API leitet nach erfolgreicher POST-Authentifizierung automatisch zur Anmeldeseite weiter

**Was passiert beim Klick?**

1. Browser sendet POST-Request an die API
2. API validiert das Token
3. API erstellt eine Sitzung
4. API leitet zur Anmeldeseite weiter
5. Benutzer sieht das Anmeldeformular

### Implementierung

```tsx
<form
  method="POST"
  target="_parent"
  action="https://api.fahrschulmanager.de/onlineanmeldung/authenticate?t=..."
>
  <button type="submit">Zur Anmeldung</button>
</form>
```

- `method="POST"` - Sendet POST-Request statt GET
- `target="_parent"` - Öffnet im gleichen Tab (nicht in neuem Tab/Frame)
- `action="..."` - API-Endpoint mit verschlüsseltem Token

### Verwendung

```tsx
import { AnmeldeButton } from "@/components/AnmeldeButton";

// Standard Button
<AnmeldeButton />

// Mit Varianten
<AnmeldeButton variant="primary" />
<AnmeldeButton variant="secondary" />
<AnmeldeButton variant="header" />

// Mit Custom Styling
<AnmeldeButton className="text-lg px-8 py-4" />

// Mit Custom Text
<AnmeldeButton>
  Jetzt online anmelden
</AnmeldeButton>
```

### Varianten

- **primary**: Haupt-CTA Button (orange, groß)
- **secondary**: Sekundär-Button (weiß mit orange Border)
- **header**: Kompakter Button für Header/Footer

### Rechtliche Hinweise

✅ **Rechtlich korrekt**: Da der POST-Request vom Browser des Benutzers ausgeführt wird und direkt zur offiziellen Anmeldeseite führt, ist dies rechtlich einwandfrei.

✅ **DSGVO-konform**: Keine Daten werden von unserer Seite gesammelt oder verarbeitet - direkte Weiterleitung zum Fahrschulmanager-System.

✅ **Transparent**: Der Button führt direkt zur offiziellen Anmeldung ohne Umwege oder Tracking.
