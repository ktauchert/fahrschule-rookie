import { Metadata } from "next";
import { AnmeldeButton } from "@/components/AnmeldeButton";
import { generatePageMetadata } from "@/lib/seo";
import { formatLocationList, getLocationNames } from "@/lib/locations";
import { fetchMetadata } from "@/sanity/queries/metadata";
import type { SiteMetadata } from "@/sanity/types/siteMetadata";

export async function generateMetadata(): Promise<Metadata> {
  const globalMeta = (await fetchMetadata()) as SiteMetadata | null;
  const locationList = formatLocationList(await getLocationNames());

  return generatePageMetadata(globalMeta, {
    metaTitle: "Über uns | Deine Fahrschule in Zehlendorf",
    metaDescription: `Moderne Fahrschule in ${locationList}. Erfahrene Fahrlehrer, Express-Kurse & moderne Fahrzeuge. Lerne uns kennen und starte deine Führerschein-Ausbildung!`,
    canonicalUrl: "https://fahrschule-rookie.de/ueber-uns",
  });
}

export default function UeberUnsPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-rookie-blue to-rookie-orange text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Über Fahrschule Rookie
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            Du alleine stehst bei uns im Mittelpunkt. Alles dreht sich nur um
            DEINE Führerscheinausbildung.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Vertrauenssache */}
          <div className="mb-16">
            <div className="flex items-start flex-col sm:flex-row gap-6 mb-8">
              <div className="shrink-0 w-16 h-16 mx-auto bg-rookie-orange text-white rounded-full flex items-center justify-center text-2xl">
                ❤️
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Führerscheinausbildung ist Vertrauenssache
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Du verbringst ja einige Zeit zusammen mit Deinem Fahrlehrer im
                  Auto. Das muss zusammen passen! Wir schauen mit Dir zusammen,
                  wer am besten zu Dir passt.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Unser Fahrlehrer-Team besteht aus Fahrlehrerinnen und
                  Fahrlehrern, die ihren Beruf eher als Berufung sehen. Durch
                  regelmäßige Schulungen bleiben sie immer auf dem neuesten
                  Stand.
                </p>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Moderne Fahrzeuge */}
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg border border-blue-100">
              <div className="w-14 h-14 bg-rookie-blue text-white rounded-full flex items-center justify-center text-2xl mb-4">
                🚗
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Moderne Fahrzeugflotte
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Unser hoher Anspruch an unsere Ausbildungsqualität spiegelt sich
                auch in unserem Fuhrpark wider. Unsere Fahrzeuge verfügen immer
                über alle aktuellen technischen Standards.
              </p>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <p className="text-sm text-gray-600">
                  <strong className="text-rookie-blue">
                    ✓ Nur Automatikfahrzeuge
                  </strong>{" "}
                  – trotzdem darfst Du später mit Schaltung fahren!
                </p>
              </div>
            </div>

            {/* Moderne Technik */}
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg border border-blue-100">
              <div className="w-14 h-14 bg-rookie-blue text-white rounded-full flex items-center justify-center text-2xl mb-4">
                ⚡
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Modern und schnell
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Unser Fuhrpark verfügt immer über alle aktuellen technischen
                Standards. Modernste Fahrzeugtechnik für eine zeitgemäße und
                sichere Ausbildung.
              </p>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <p className="text-sm text-gray-600">
                  <strong className="text-rookie-blue">⚡ Innovation</strong> –
                  Neueste Technik für beste Ausbildungsqualität
                </p>
              </div>
            </div>

            {/* Moderner Unterricht */}
            <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-8 shadow-lg border border-orange-100">
              <div className="w-14 h-14 bg-rookie-orange text-white rounded-full flex items-center justify-center text-2xl mb-4">
                📚
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Unterricht mit Spaß
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Unser Unterricht orientiert sich an neuen Ideen, um das alte
                graue verstaubte Ansehen der alten Fahrschulen abzulegen. Nur
                mit Spaß und Freude ist ein schnelles Erreichen eines Lernzieles
                möglich.
              </p>
              <div className="bg-white rounded-lg p-4 border border-orange-200">
                <p className="text-sm text-gray-600">
                  <strong className="text-rookie-orange">
                    ⚡ Theorie in 7 Tagen
                  </strong>{" "}
                  – 14 Themen in kürzester Zeit erledigen
                </p>
              </div>
            </div>

            {/* Digitale Services */}
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8 shadow-lg border border-purple-100">
              <div className="w-14 h-14 bg-purple-600 text-white rounded-full flex items-center justify-center text-2xl mb-4">
                📱
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                24/7 Digital
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Unser &bdquo;Büro&ldquo; ist an allen Tagen des Jahres geöffnet!
                Dank des Online-Zugangs können 24 Stunden am Tag Termine gemacht
                werden. Kein kompliziertes Aufschreiben &ndash; alles in Deiner
                App!
              </p>
              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <p className="text-sm text-gray-600">
                  <strong className="text-purple-600">💳 Bargeldlos</strong>{" "}
                  &ndash; Einfache Abrechnung ohne Bargeld
                </p>
              </div>
            </div>
          </div>

          {/* Automatik-Ausbildung Highlight */}
          <div className="bg-gradient-to-r from-rookie-blue to-rookie-orange text-white rounded-2xl p-10 mb-16 shadow-xl">
            <div className="max-w-3xl mx-auto text-center">
              <div className="text-5xl mb-4">⚙️</div>
              <h2 className="text-3xl font-bold mb-4">
                Automatik-Ausbildung – Die Zukunft des Fahrens
              </h2>
              <p className="text-lg opacity-90 leading-relaxed mb-6">
                Wir bilden ausschließlich auf Automatikfahrzeugen aus. Der
                Gesetzgeber ermöglichte uns ab Mitte 2021, dass Du trotzdem
                später mit Schaltung fahren darfst! Damit ist der Weg frei für
                alternative Antriebe in unserer Fahrschule.
              </p>
              <div className="inline-block bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
                <p className="text-sm font-semibold">
                  ✓ Automatik lernen • ✓ Schaltung fahren dürfen • ✓
                  Umweltfreundlich
                </p>
              </div>
            </div>
          </div>

          {/* Deine Vorteile */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Deine Vorteile bei Fahrschule Rookie
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: "👤",
                  title: "Du stehst im Mittelpunkt",
                  text: "Individuelle Betreuung und persönliche Fahrlehrer-Auswahl",
                },
                {
                  icon: "🎓",
                  title: "Qualifiziertes Team",
                  text: "Regelmäßig geschulte Fahrlehrer mit Leidenschaft für ihren Beruf",
                },
                {
                  icon: "🚘",
                  title: "Top-Fahrzeuge",
                  text: "Moderne Automatikfahrzeuge mit neuester Technik und Sicherheit",
                },
                {
                  icon: "🌱",
                  title: "Nachhaltig",
                  text: "Hybrid- und Elektrofahrzeuge für eine grünere Zukunft",
                },
                {
                  icon: "📱",
                  title: "24/7 Online",
                  text: "Termine jederzeit buchen und verwalten per App",
                },
                {
                  icon: "💳",
                  title: "Bargeldlos",
                  text: "Einfache Abrechnung ohne lästiges Bargeld",
                },
                {
                  icon: "⚡",
                  title: "Schnelle Theorie",
                  text: "14 Themen in nur 7 Tagen – perfekt für Intensivkurse",
                },
                {
                  icon: "😊",
                  title: "Spaß beim Lernen",
                  text: "Moderner Unterricht statt grauer Fahrschul-Atmosphäre",
                },
              ].map((vorteil, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow"
                >
                  <div className="text-3xl shrink-0">{vorteil.icon}</div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-1">
                      {vorteil.title}
                    </h3>
                    <p className="text-gray-600">{vorteil.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl p-10 text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Bereit, Teil der Rookie-Familie zu werden?
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Wir freuen uns über jede Anmeldung, die über unseren
              Online-Anmeldung Button gemacht wird! Nutze die digitalen Medien
              zur Kontaktaufnahme.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <AnmeldeButton className="text-lg px-8 py-4">
                Jetzt online anmelden
                <svg
                  className="w-5 h-5 inline ml-2"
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
            </div>
            <p className="text-sm text-gray-500 mt-6">
              Für einen persönlichen Besuch bitte vorher einen Termin ausmachen!
            </p>
          </div>

          {/* Kontakt */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              So erreichst Du uns
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <a
                href="tel:03081560094"
                className="flex flex-col items-center text-center p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors group"
              >
                <div className="w-14 h-14 bg-rookie-blue text-white rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-7 h-7"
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
                </div>
                <div className="text-sm font-semibold text-gray-900 mb-1">
                  Telefon
                </div>
                <div className="text-rookie-blue font-bold">030 8156094</div>
                <div className="text-xs text-gray-500 mt-2">
                  Mo – Mi 15 – 18 Uhr
                </div>
              </a>

              <a
                href="https://wa.me/491738758012"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center text-center p-6 bg-green-50 rounded-xl hover:bg-green-100 transition-colors group"
              >
                <div className="w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-7 h-7"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div className="text-sm font-semibold text-gray-900 mb-1">
                  WhatsApp
                </div>
                <div className="text-green-600 font-bold">0173 8758012</div>
                <div className="text-xs text-gray-500 mt-2">
                  Schnelle Antwort
                </div>
              </a>

              <a
                href="mailto:fahrschule-rookie@berlin.de"
                className="flex flex-col items-center text-center p-6 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors group"
              >
                <div className="w-14 h-14 bg-rookie-orange text-white rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-7 h-7"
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
                </div>
                <div className="text-sm font-semibold text-gray-900 mb-1">
                  E-Mail
                </div>
                <div className="text-rookie-orange font-bold text-sm break-all">
                  fahrschule-rookie@berlin.de
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  24/7 erreichbar
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
