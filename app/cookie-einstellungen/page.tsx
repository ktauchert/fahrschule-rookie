import { sanityClient } from "@/sanity/lib/client";
import { GET_COOKIE_CONSENT_QUERY } from "@/sanity/groq/cookieConsent";
import { CookiePreferences } from "@/components/CookiePreferences";
import type { CookieConsentSettings } from "@/sanity/types/cookieConsent";
import { SANITY_REVALIDATE_TIME } from "@/sanity/lib/config";

export const metadata = {
  title: "Cookie-Einstellungen | Fahrschule Rookie",
  description:
    "Verwalten Sie Ihre Cookie-Einstellungen und Datenschutzpräferenzen für die Fahrschule Rookie Website.",
  robots: "noindex, nofollow",
};

export default async function CookieSettingsPage() {
  let settings: CookieConsentSettings | null = null;

  try {
    settings = await sanityClient.fetch(
      GET_COOKIE_CONSENT_QUERY,
      {},
      { next: { tags: ["cookie-consent"], revalidate: SANITY_REVALIDATE_TIME } }
    );
  } catch (error) {
    console.error("Failed to fetch cookie consent settings:", error);
  }

  if (!settings) {
    return (
      <div className="container mx-auto py-16 px-4 text-center">
        <h1 className="text-3xl font-bold text-rookie-navy mb-4">
          Cookie-Einstellungen
        </h1>
        <p className="text-gray-600">
          Cookie-Einstellungen konnten nicht geladen werden. Bitte versuchen Sie
          es später erneut.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-rookie-navy mb-4 font-poppins">
            Cookie-Einstellungen
          </h1>
          <p className="text-gray-600 text-lg">
            Hier können Sie Ihre Cookie-Präferenzen jederzeit anpassen und
            verwalten.
          </p>
        </div>

        <CookiePreferences settings={settings} />

        {/* Additional Information Section */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-rookie-navy mb-4">
            Weitere Informationen
          </h2>

          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold text-rookie-navy mb-2">
                Was sind Cookies?
              </h3>
              <p className="text-sm leading-relaxed">
                Cookies sind kleine Textdateien, die auf Ihrem Computer
                gespeichert werden, wenn Sie eine Website besuchen. Sie helfen
                uns, die Website zu verbessern und Ihnen ein besseres
                Nutzererlebnis zu bieten.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-rookie-navy mb-2">
                Welche Cookies verwenden wir?
              </h3>
              <ul className="text-sm space-y-2 list-disc list-inside">
                <li>
                  <strong>Notwendige Cookies:</strong> Ermöglichen
                  Grundfunktionen der Website (z.B. Speicherung Ihrer
                  Cookie-Präferenzen)
                </li>
                <li>
                  <strong>Analyse-Cookies:</strong> Google Analytics zur
                  anonymisierten Erfassung von Nutzungsstatistiken
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-rookie-navy mb-2">
                Wie lange werden Cookies gespeichert?
              </h3>
              <p className="text-sm leading-relaxed">
                Ihre Cookie-Einstellungen werden dauerhaft in Ihrem Browser
                gespeichert, bis Sie diese ändern oder Ihren Browser-Cache
                löschen. Google Analytics Cookies werden für maximal 2 Jahre
                gespeichert.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-rookie-navy mb-2">
                Wie kann ich Cookies löschen?
              </h3>
              <p className="text-sm leading-relaxed">
                Sie können Cookies jederzeit in Ihren Browser-Einstellungen
                löschen. Beachten Sie jedoch, dass dadurch einige Funktionen der
                Website möglicherweise nicht mehr verfügbar sind.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
