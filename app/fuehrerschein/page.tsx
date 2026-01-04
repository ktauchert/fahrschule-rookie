import { Metadata } from "next";
import Link from "next/link";
import { sanityClient } from "@/sanity/lib/client";
import { GET_ALL_LICENSE_CLASSES_QUERY } from "@/sanity/groq/licenseClasses";
import { SANITY_REVALIDATE_TIME } from "@/sanity/lib/config";
import { generatePageMetadata } from "@/lib/seo";
import { fetchMetadata } from "@/sanity/queries/metadata";
import { SiteMetadata } from "@/sanity/types/siteMetadata";

/**
 * License Class Overview Page
 *
 * Displays all available license classes grouped by category.
 */

interface LicenseClass {
  _id: string;
  _type: string;
  title: string;
  slug: string;
  position: number;
  category: string;
  shortDescription?: string;
  icon?: string;
  availableAsExpress?: boolean;
  minAge?: number;
  theoryLessons?: number;
  specialDrives?: number;
}

export async function generateMetadata(): Promise<Metadata> {
  const globalMeta = (await fetchMetadata()) as SiteMetadata | null;

  return generatePageMetadata(globalMeta, {
    metaTitle: "Alle Führerscheinklassen Zehlendorf | PKW, Motorrad & mehr",
    metaDescription:
      "Alle Führerscheinklassen bei Fahrschule Rookie Zehlendorf: PKW (B, BE), Motorrad (A, A1, A2), Anhänger & mehr. Express-Kurse verfügbar. Jetzt informieren!",
    canonicalUrl: "https://fahrschule-rookie.de/fuehrerschein",
  });
}

// Use global revalidate time
export const revalidate = SANITY_REVALIDATE_TIME;

export default async function FuehrerscheinPage() {
  // Fetch all license classes
  const licenseClasses = await sanityClient.fetch<LicenseClass[]>(
    GET_ALL_LICENSE_CLASSES_QUERY,
    {},
    {
      next: {
        tags: ["licenseClass"],
        revalidate: SANITY_REVALIDATE_TIME,
      },
    }
  );

  // Group by category
  const groupedClasses = licenseClasses.reduce(
    (acc, licenseClass) => {
      const category = licenseClass.category || "other";
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(licenseClass);
      return acc;
    },
    {} as Record<string, LicenseClass[]>
  );

  // Category labels and order
  const categoryConfig: Record<
    string,
    { label: string; order: number; description: string }
  > = {
    pkw: {
      label: "PKW",
      order: 1,
      description: "Autoführerschein für Pkw und leichte Nutzfahrzeuge",
    },
    motorrad: {
      label: "Motorrad",
      order: 2,
      description: "Motorradführerschein für alle Klassen",
    },
    anhaenger: {
      label: "Anhänger",
      order: 3,
      description: "Erweiterung für Anhänger und Gespanne",
    },
    erweiterung: {
      label: "Erweiterung",
      order: 4,
      description: "Weitere Erweiterungen und Zusatzqualifikationen",
    },
    other: {
      label: "Weitere",
      order: 5,
      description: "Weitere Führerscheinklassen",
    },
  };

  // Sort categories
  const sortedCategories = Object.keys(groupedClasses).sort(
    (a, b) =>
      (categoryConfig[a]?.order || 999) - (categoryConfig[b]?.order || 999)
  );

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-linear-to-br from-rookie-blue to-rookie-blue/80 py-20 px-4">
        <div className="container mx-auto max-w-5xl text-center text-white">
          <h1 className="font-display text-4xl font-bold md:text-5xl lg:text-6xl mb-6">
            Alle Führerscheinklassen
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90">
            Finde die passende Führerscheinklasse für dich. Bei Fahrschule
            Rookie Berlin bieten wir professionelle Ausbildung für alle gängigen
            Führerscheinklassen.
          </p>
        </div>
      </section>

      {/* License Classes Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          {sortedCategories.map((categoryKey) => {
            const category = categoryConfig[categoryKey] || {
              label: categoryKey,
              description: "",
            };
            const classes = groupedClasses[categoryKey];

            return (
              <div key={categoryKey} className="mb-16 last:mb-0">
                {/* Category Header */}
                <div className="mb-8">
                  <h2 className="font-display text-3xl font-bold text-rookie-dark mb-2">
                    {category.label}
                  </h2>
                  {category.description && (
                    <p className="text-gray-600 text-lg">
                      {category.description}
                    </p>
                  )}
                </div>

                {/* Class Cards Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {classes.map((licenseClass) => (
                    <Link
                      key={licenseClass._id}
                      href={`/fuehrerschein/${licenseClass.slug}`}
                      className="group block"
                    >
                      <div className="bg-white border-2 border-gray-200 rounded-lg p-6 h-full transition-all duration-300 hover:border-rookie-orange hover:shadow-lg">
                        {/* Icon & Title */}
                        <div className="flex items-start gap-3 mb-4">
                          {licenseClass.icon && (
                            <span className="text-4xl flex-shrink-0">
                              {licenseClass.icon}
                            </span>
                          )}
                          <h3 className="font-display text-xl font-bold text-rookie-dark group-hover:text-rookie-orange transition-colors">
                            {licenseClass.title}
                          </h3>
                        </div>

                        {/* Short Description */}
                        {licenseClass.shortDescription && (
                          <p className="text-gray-600 mb-4 line-clamp-3">
                            {licenseClass.shortDescription}
                          </p>
                        )}

                        {/* Quick Facts */}
                        {(licenseClass.minAge ||
                          licenseClass.theoryLessons ||
                          licenseClass.specialDrives) && (
                          <div className="flex flex-wrap gap-3 mb-4 text-sm">
                            {licenseClass.minAge && (
                              <div className="bg-gray-100 rounded px-3 py-1">
                                <span className="text-gray-500">Ab:</span>{" "}
                                <span className="font-semibold text-rookie-dark">
                                  {licenseClass.minAge} Jahre
                                </span>
                              </div>
                            )}
                            {licenseClass.theoryLessons && (
                              <div className="bg-gray-100 rounded px-3 py-1">
                                <span className="text-gray-500">Theorie:</span>{" "}
                                <span className="font-semibold text-rookie-dark">
                                  {licenseClass.theoryLessons}
                                </span>
                              </div>
                            )}
                            {licenseClass.specialDrives && (
                              <div className="bg-gray-100 rounded px-3 py-1">
                                <span className="text-gray-500">
                                  Sonderfahrten:
                                </span>{" "}
                                <span className="font-semibold text-rookie-dark">
                                  {licenseClass.specialDrives}
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* CTA */}
                        <div className="flex items-center text-rookie-orange font-semibold group-hover:gap-2 transition-all">
                          <span>Mehr erfahren</span>
                          <span className="inline-block group-hover:translate-x-1 transition-transform">
                            →
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Empty State */}
          {sortedCategories.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">
                Noch keine Führerscheinklassen verfügbar.
              </p>
              <p className="text-gray-400 mt-2">
                Bitte füge Führerscheinklassen im Sanity Studio hinzu.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-rookie-dark text-white py-16 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold mb-4">
            Noch Fragen zu den Führerscheinklassen?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Wir beraten dich gerne persönlich und finden gemeinsam die passende
            Führerscheinklasse für deine Bedürfnisse.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:03081560940"
              className="bg-rookie-orange hover:bg-rookie-orange/90 text-white font-bold py-3 px-8 rounded-lg transition-colors"
            >
              📞 030 8156094
            </a>
            <a
              href="https://wa.me/491738758012"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
