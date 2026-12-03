import { Metadata } from "next";
import { AnmeldeButton } from "@/components/AnmeldeButton";
import { formatLocationList, getLocationNames } from "@/lib/locations";

export const metadata: Metadata = {
  title: "Online-Anmeldung",
  description:
    "Melde dich jetzt online für deinen Führerschein bei Fahrschule Rookie an. Schnell, einfach und unkompliziert zur Fahrausbildung.",
  openGraph: {
    title: "Online-Anmeldung",
    description:
      "Melde dich jetzt online für deinen Führerschein bei Fahrschule Rookie an. Schnell, einfach und unkompliziert zur Fahrausbildung.",
    locale: "de_DE",
    type: "website",
  },
  alternates: {
    canonical: "https://fahrschule-rookie.de/anmeldung",
  },
};

export default async function AnmeldungPage() {
  const locationNames = await getLocationNames();
  const locationText =
    locationNames.length > 1
      ? `zu einem unserer Standorte in ${formatLocationList(locationNames, "oder")}`
      : `in unserem Büro in ${locationNames[0]}`;

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-rookie-blue to-rookie-orange text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Jetzt online anmelden!
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-4xl mx-auto leading-relaxed">
            Toll, dass Du Dich für die Fahrschule Rookie entscheidest und uns
            Dein Vertrauen schenkst! Wir werden unser Möglichstes unternehmen,
            um Dich mobil zu machen.
          </p>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Einleitung */}
          <div className="mb-16 bg-blue-50 rounded-2xl p-8 border border-blue-100">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Wenn Du uns im folgenden Formular Deine für die Anmeldung
              notwendigen Daten übermittelst, dann können wir die
              Anmeldeunterlagen für Dich bereits vorbereiten. Das spart Deine
              Zeit und gibt Dir noch mehr Möglichkeiten, uns kennenzulernen.
            </p>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <p className="text-gray-700 leading-relaxed mb-3">
                <strong className="text-rookie-blue">Keine Sorge:</strong> Mit
                Absenden des Formulars gehst Du keinerlei rechtliche Bindungen
                ein. Die Daten dienen lediglich der Antragsvorbereitung.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Du kannst Dir sicher sein, dass wir mit Deinen Angaben
                vertrauensvoll umgehen. Natürlich ist auch nach vorheriger
                Anmeldung ein persönlicher Termin für eine Anmeldung möglich.
              </p>
            </div>
          </div>

          {/* Vorteile */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Warum online anmelden?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-rookie-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  1
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Zeitsparend
                </h3>
                <p className="text-gray-700">
                  Wir bereiten Deine Unterlagen vor – keine Wartezeiten vor Ort
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-rookie-orange text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  2
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Unverbindlich
                </h3>
                <p className="text-gray-700">
                  Keine rechtliche Bindung – Du kannst Dich in Ruhe entscheiden
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-rookie-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  3
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Flexibel
                </h3>
                <p className="text-gray-700">
                  Drei Ausbildungskonzepte zur Auswahl – frag uns!
                </p>
              </div>
            </div>
          </div>

          {/* Was wird im Formular abgefragt */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Das wird im Anmeldeformular abgefragt:
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-rookie-blue"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  Persönliche Daten
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Anrede, Vor- und Nachname</li>
                  <li>• Geburtsdatum und -ort</li>
                  <li>• Familienstand & Staatsangehörigkeit</li>
                  <li>• Eventuell abweichender Geburtsname</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-rookie-blue"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                  Adresse & Kontakt
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• PLZ, Ort, Straße und Hausnummer</li>
                  <li>• E-Mail-Adresse (wichtig!)</li>
                  <li>• Mobil- und Telefonnummer</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-rookie-blue"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Führerschein
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Gewünschte Führerscheinklasse(n)</li>
                  <li>• Sprache für die Theorieprüfung</li>
                  <li>• Vorherige Fahrerlaubnis (falls vorhanden)</li>
                  <li>• Sehhilfe benötigt (Brille/Kontaktlinsen)</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-rookie-blue"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                  Zahlungsinformationen
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• IBAN & Kontoinhaber</li>
                  <li>• Optional: Abweichende Rechnungsadresse</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-gray-700">
                <strong>✓ Keine Sorge:</strong> Alle Angaben sind unverbindlich
                und dienen nur der Vorbereitung. Du kannst die Dokumente
                (Sehtest, Erste-Hilfe, etc.) später nachreichen!
              </p>
            </div>
          </div>

          {/* So läuft's ab */}
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-8 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              So läuft die Online-Anmeldung ab:
            </h2>
            <ol className="space-y-6">
              <li className="flex gap-4">
                <div className="shrink-0 w-10 h-10 bg-rookie-orange text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">
                    Formular ausfüllen
                  </h3>
                  <p className="text-gray-700">
                    Klicke auf den Button unten und fülle das Online-Formular
                    mit deinen persönlichen Daten aus.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="shrink-0 w-10 h-10 bg-rookie-orange text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">
                    Führerscheinklasse wählen
                  </h3>
                  <p className="text-gray-700">
                    Wähle die gewünschte Führerscheinklasse (z.B. B, A, BE) und
                    deinen Wunschtermin für den Start.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="shrink-0 w-10 h-10 bg-rookie-orange text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">
                    Bestätigung erhalten
                  </h3>
                  <p className="text-gray-700">
                    Nach der Anmeldung erhältst du eine Bestätigungs-E-Mail mit
                    allen wichtigen Informationen.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="shrink-0 w-10 h-10 bg-rookie-orange text-white rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">
                    Wir melden uns bei dir
                  </h3>
                  <p className="text-gray-700">
                    Unser Team kontaktiert dich innerhalb von 24 Stunden, um
                    alles Weitere zu besprechen.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          {/* CTA */}
          <div className="text-center bg-gradient-to-r from-rookie-blue to-rookie-orange rounded-2xl shadow-xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Jetzt kann es losgehen!</h2>
            <p className="text-xl mb-8 opacity-90">
              Klicke auf den Button und fülle das Anmeldeformular aus. Wir
              freuen uns auf Dich!
            </p>
            <AnmeldeButton
              variant="custom"
              className="bg-white text-rookie-blue hover:bg-rookie-blue hover:text-white hover:scale-105 text-lg px-10 py-5 shadow-2xl transition-all duration-300 cursor-pointer"
            >
              Zum Anmeldeformular
              <svg
                className="w-6 h-6 inline ml-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </AnmeldeButton>
            <p className="mt-6 text-sm opacity-75">
              Du wirst zu unserem Anmeldepartner (Fahrschulmanager)
              weitergeleitet
            </p>
            <p className="mt-3 text-sm opacity-90 max-w-2xl mx-auto">
              💡 Du hast die Möglichkeit zwischen drei unserer
              Ausbildungskonzepte zu wählen. Frage uns!
            </p>
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Häufige Fragen
            </h2>
            <div className="space-y-6">
              <details className="bg-white rounded-lg shadow p-6 group">
                <summary className="font-semibold text-gray-900 text-lg cursor-pointer flex items-center justify-between">
                  Ist die Online-Anmeldung verbindlich?
                  <svg
                    className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>
                <p className="text-gray-700 mt-4">
                  Nein! Mit dem Absenden des Formulars gehst Du keinerlei
                  rechtliche Bindungen ein. Die Daten dienen lediglich der
                  Antragsvorbereitung, damit wir Deine Unterlagen bereits
                  vorbereiten können. Die eigentliche Anmeldung erfolgt dann bei
                  einem persönlichen Termin.
                </p>
              </details>

              <details className="bg-white rounded-lg shadow p-6 group">
                <summary className="font-semibold text-gray-900 text-lg cursor-pointer flex items-center justify-between">
                  Wie schnell kann ich mit dem Führerschein starten?
                  <svg
                    className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>
                <p className="text-gray-700 mt-4">
                  Bei unseren Intensivkursen kannst du bereits innerhalb von 3
                  Wochen deinen Führerschein machen! Bei regulären Kursen
                  starten wir meist innerhalb von 1-2 Wochen.
                </p>
              </details>

              <details className="bg-white rounded-lg shadow p-6 group">
                <summary className="font-semibold text-gray-900 text-lg cursor-pointer flex items-center justify-between">
                  Was passiert nach der Anmeldung?
                  <svg
                    className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>
                <p className="text-gray-700 mt-4">
                  Nach deiner Online-Anmeldung erhältst du eine
                  Bestätigungs-E-Mail. Unser Team meldet sich dann innerhalb von
                  24 Stunden bei dir, um einen Termin für dein persönliches
                  Beratungsgespräch zu vereinbaren.
                </p>
              </details>

              <details className="bg-white rounded-lg shadow p-6 group">
                <summary className="font-semibold text-gray-900 text-lg cursor-pointer flex items-center justify-between">
                  Welche Ausbildungskonzepte gibt es?
                  <svg
                    className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>
                <p className="text-gray-700 mt-4">
                  Wir bieten drei verschiedene Ausbildungskonzepte an, die auf
                  unterschiedliche Bedürfnisse zugeschnitten sind. Bei Deinem
                  persönlichen Termin beraten wir Dich ausführlich und finden
                  gemeinsam das passende Konzept für Dich. Sprich uns einfach
                  darauf an!
                </p>
              </details>

              <details className="bg-white rounded-lg shadow p-6 group">
                <summary className="font-semibold text-gray-900 text-lg cursor-pointer flex items-center justify-between">
                  Kann ich mich auch vor Ort anmelden?
                  <svg
                    className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>
                <p className="text-gray-700 mt-4">
                  Ja, natürlich! Komm einfach {locationText} vorbei. Die
                  Online-Anmeldung spart Dir aber Zeit und ermöglicht uns, Deine
                  Unterlagen bereits vorzubereiten – so können wir beim
                  persönlichen Termin direkt durchstarten.
                </p>
              </details>
            </div>
          </div>

          {/* Kontakt */}
          <div className="mt-12 text-center">
            <p className="text-gray-700 mb-4">
              Noch Fragen? Wir helfen dir gerne weiter!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+493012345678"
                className="inline-flex items-center gap-2 text-rookie-blue hover:text-rookie-orange font-semibold transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                030 123 456 78
              </a>
              <a
                href="mailto:fahrschule-rookie@berlin.de"
                className="inline-flex items-center gap-2 text-rookie-blue hover:text-rookie-orange font-semibold transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                fahrschule-rookie@berlin.de
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
