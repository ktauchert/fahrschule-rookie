import { sanityClient } from "@/sanity/lib/client";
import { GET_LICENSE_CLASS_QUERY } from "@/sanity/groq/licenseClass";
import { SANITY_REVALIDATE_TIME } from "@/sanity/lib/config";
import { notFound } from "next/navigation";

interface FuehrerscheinPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function FuehrerscheinPage({
  params,
}: FuehrerscheinPageProps) {
  const { slug } = await params;

  // Fetch license class data from Sanity
  let licenseClass;

  try {
    licenseClass = await sanityClient.fetch(
      GET_LICENSE_CLASS_QUERY,
      { slug },
      {
        next: {
          tags: [`licenseClass:${slug}`],
          revalidate: SANITY_REVALIDATE_TIME,
        },
      }
    );
  } catch (error) {
    console.error("Failed to fetch license class:", error);
  }

  if (!licenseClass) {
    // If no Sanity data, show placeholder with slug info
    // In production, you might want to call notFound() here
    // notFound();
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="w-full py-24 md:py-32 bg-linear-to-br from-rookie-blue to-rookie-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            {licenseClass?.icon && (
              <div className="text-6xl mb-4">{licenseClass.icon}</div>
            )}
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
              {licenseClass?.title ||
                `Führerschein Klasse ${slug.toUpperCase()}`}
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              {licenseClass?.shortDescription ||
                `Informationen zur Führerscheinklasse ${slug.toUpperCase()} bei Fahrschule Rookie Berlin.`}
            </p>
          </div>
        </div>
      </section>

      {/* Content Placeholder */}
      <section className="w-full py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            {!licenseClass && (
              <div className="bg-rookie-blue/10 border-l-4 border-rookie-blue p-6 rounded-r-lg mb-8">
                <p className="text-rookie-dark">
                  <strong>Hinweis:</strong> Diese Seite wird in Sanity CMS
                  verwaltet. Erstelle Inhalte für die Führerscheinklasse "{slug}
                  " im Sanity Studio.
                </p>
              </div>
            )}

            <h2 className="text-3xl font-bold font-display text-rookie-dark mb-6">
              Übersicht {licenseClass?.title || `Klasse ${slug.toUpperCase()}`}
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              {licenseClass?.shortDescription ||
                `Hier findest du alle wichtigen Informationen zur Führerscheinklasse ${slug.toUpperCase()}.`}
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-3 text-rookie-dark">
                  Voraussetzungen
                </h3>
                <p className="text-gray-600">
                  Mindestalter, vorherige Klassen, etc.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-3 text-rookie-dark">
                  Ausbildung
                </h3>
                <p className="text-gray-600">Theorie & Praxisstunden</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-3 text-rookie-dark">
                  Prüfung
                </h3>
                <p className="text-gray-600">Ablauf & Anforderungen</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-3 text-rookie-dark">
                  Kosten
                </h3>
                <p className="text-gray-600">
                  {licenseClass?.priceFrom
                    ? `ab ${licenseClass.priceFrom.toLocaleString("de-DE")} €`
                    : "Preisübersicht"}
                </p>
              </div>
            </div>

            <div className="bg-rookie-dark text-white p-8 rounded-2xl text-center">
              <h3 className="text-2xl font-bold font-display mb-4">
                Bereit für Klasse {slug.toUpperCase()}?
              </h3>
              <p className="mb-6 opacity-90">
                Melde dich jetzt an und starte deine Ausbildung!
              </p>
              <a
                href="/anmeldung"
                className="inline-flex items-center gap-2 bg-rookie-orange hover:bg-white hover:text-rookie-dark text-white font-semibold px-8 py-4 rounded-full transition-all duration-300"
              >
                Jetzt anmelden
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
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// Generate static params for common license classes
export async function generateStaticParams() {
  return [
    { slug: "b" },
    { slug: "be" },
    { slug: "a" },
    { slug: "a1" },
    { slug: "a2" },
    { slug: "am" },
  ];
}
