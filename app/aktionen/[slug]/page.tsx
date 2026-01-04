import { sanityClient } from "@/sanity/lib/client";
import { GET_PROMO_PAGE_QUERY } from "@/sanity/groq/promoPage";
import { SANITY_REVALIDATE_TIME } from "@/sanity/lib/config";
import { ModuleRenderer } from "@/components/ModuleRenderer";
import Link from "next/link";
import { redirect } from "next/navigation";

interface AktionenPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function AktionenPage({ params }: AktionenPageProps) {
  const { slug } = await params;

  // Fetch promo page data from Sanity
  let promoPage;

  try {
    promoPage = await sanityClient.fetch(
      GET_PROMO_PAGE_QUERY,
      { slug },
      {
        next: {
          tags: [`promoPage:${slug}`],
          revalidate: SANITY_REVALIDATE_TIME,
        },
      }
    );
  } catch (error) {
    console.error("Failed to fetch promo page:", error);
  }

  // If we have Sanity data with modules, use ModuleRenderer
  if (promoPage?.modules && promoPage.modules.length > 0) {
    return (
      <main>
        <ModuleRenderer modules={promoPage.modules} />
      </main>
    );
  }

  // Redirect to home if no promo page found (handles old Google links)
  if (!promoPage) {
    redirect("/");
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="w-full py-24 md:py-32 bg-linear-to-br from-rookie-orange to-rookie-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <div className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              🔥 AKTION
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-6 capitalize">
              {promoPage?.title || slug.replace(/-/g, " ")}
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              Sichere dir jetzt unser besonderes Angebot und starte durch!
            </p>
          </div>
        </div>
      </section>

      {/* Content Placeholder */}
      <section className="w-full py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            {!promoPage && (
              <div className="bg-rookie-orange/10 border-l-4 border-rookie-orange p-6 rounded-r-lg mb-8">
                <p className="text-rookie-dark">
                  <strong>Hinweis:</strong> Diese Seite wird in Sanity CMS
                  verwaltet. Erstelle Inhalte für die Aktion &quot;{slug}&quot;
                  im Sanity Studio.
                </p>
              </div>
            )}

            <h2 className="text-3xl font-bold font-display text-rookie-dark mb-6">
              Deine Vorteile
            </h2>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="font-bold text-lg mb-2">Schnell</h3>
                <p className="text-gray-600 text-sm">
                  Express-Ausbildung in Rekordzeit
                </p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="text-4xl mb-4">💰</div>
                <h3 className="font-bold text-lg mb-2">Günstig</h3>
                <p className="text-gray-600 text-sm">Attraktive Sonderpreise</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="font-bold text-lg mb-2">Erfolgreich</h3>
                <p className="text-gray-600 text-sm">
                  Top-Erfolgsquote garantiert
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-bold font-display text-rookie-dark mb-6">
              So funktioniert&apos;s
            </h2>

            <div className="space-y-6 mb-12">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-rookie-blue text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 text-rookie-dark">
                    Anmeldung
                  </h3>
                  <p className="text-gray-600">
                    Melde dich online oder in einer unserer Filialen an.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-rookie-blue text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 text-rookie-dark">
                    Ausbildung
                  </h3>
                  <p className="text-gray-600">
                    Absolviere Theorie und Praxis in deinem Tempo.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-rookie-blue text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 text-rookie-dark">
                    Prüfung
                  </h3>
                  <p className="text-gray-600">
                    Bestehe deine Prüfungen mit unserer Unterstützung.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-rookie-dark text-white p-8 rounded-2xl text-center">
              <h3 className="text-2xl font-bold font-display mb-4">
                Jetzt Aktionspreis sichern!
              </h3>
              <p className="mb-6 opacity-90">
                Limitierte Plätze verfügbar – melde dich jetzt an!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/anmeldung"
                  className="inline-flex items-center justify-center gap-2 bg-rookie-orange hover:bg-white hover:text-rookie-dark text-white font-semibold px-8 py-4 rounded-full transition-all duration-300"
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
                </Link>
                <Link
                  href="/kontakt"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white hover:text-rookie-dark text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 border-2 border-white/30 hover:border-white"
                >
                  Beratung gewünscht?
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// Generate static params for common promo pages
export async function generateStaticParams() {
  return [
    { slug: "intensivkurs-express" },
    { slug: "sommer-special" },
    { slug: "ferienfahrschule" },
  ];
}
