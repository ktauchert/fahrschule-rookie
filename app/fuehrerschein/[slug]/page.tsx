import { sanityClient } from "@/sanity/lib/client";
import { GET_LICENSE_CLASS_QUERY } from "@/sanity/groq/licenseClass";
import { SANITY_REVALIDATE_TIME } from "@/sanity/lib/config";
import { redirect } from "next/navigation";
import { Metadata } from "next";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { PortableText, type PortableTextBlock } from "@portabletext/react";
import { AnmeldeButton } from "@/components/AnmeldeButton";

interface LicenseClass {
  _id: string;
  _type: string;
  title: string;
  slug: { current: string };
  category: string;
  shortDescription?: string;
  icon?: string;
  heroImage?: {
    asset: { _id: string; url: string };
    alt?: string;
  };
  minAge?: number;
  theoryLessons?: number;
  specialDrives?: number;
  description?: unknown[];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    ogImage?: {
      asset?: {
        url: string;
        metadata?: {
          dimensions?: {
            width?: number;
            height?: number;
          };
        };
      };
      alt?: string;
    };
  };
}

interface FuehrerscheinPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: FuehrerscheinPageProps): Promise<Metadata> {
  const { slug } = await params;

  let licenseClass: LicenseClass | null = null;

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
    console.error("Failed to fetch license class for metadata:", error);
  }

  // Redirect to home if license class not found
  if (!licenseClass) {
    redirect("/");
  }

  const metaTitle =
    licenseClass.seo?.metaTitle ||
    `${licenseClass.title} | Fahrschule Rookie`;
  const metaDescription =
    licenseClass.seo?.metaDescription ||
    licenseClass.shortDescription ||
    `${licenseClass.title} bei Fahrschule Rookie Berlin. Professionelle Ausbildung mit erfahrenen Fahrlehrern.`;

  return {
    title: metaTitle,
    description: metaDescription,
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      locale: "de_DE",
      type: "website",
      // Verwende seitenspezifisches OG-Bild, falls vorhanden
      images: licenseClass.seo?.ogImage?.asset?.url
        ? [
            {
              url: licenseClass.seo.ogImage.asset.url,
              width:
                licenseClass.seo.ogImage.asset.metadata?.dimensions?.width ||
                1200,
              height:
                licenseClass.seo.ogImage.asset.metadata?.dimensions?.height ||
                630,
              alt:
                licenseClass.seo.ogImage.alt ||
                `${licenseClass.title} - Fahrschule Rookie`,
            },
          ]
        : [],
    },
    alternates: {
      canonical: `https://fahrschule-rookie.de/fuehrerschein/${slug}`,
    },
  };
}

export default async function FuehrerscheinPage({
  params,
}: FuehrerscheinPageProps) {
  const { slug } = await params;

  let licenseClass: LicenseClass | null = null;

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

  // Redirect to home if license class not found (handles old Google links)
  if (!licenseClass) {
    redirect("/");
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative w-full py-24 md:py-32 bg-linear-to-br from-rookie-blue to-rookie-dark text-white overflow-hidden">
        {licenseClass.heroImage && (
          <div className="absolute inset-0 opacity-20">
            <Image
              src={urlFor(licenseClass.heroImage).width(1920).url()}
              alt={licenseClass.heroImage.alt || licenseClass.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl">
            {licenseClass.icon && (
              <div className="text-6xl mb-4">{licenseClass.icon}</div>
            )}
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
              {licenseClass.title}
            </h1>
            {licenseClass.shortDescription && (
              <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
                {licenseClass.shortDescription}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="w-full py-12 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Minimum Age */}
              {licenseClass.minAge && (
                <div className="bg-linear-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200 text-center">
                  <div className="text-4xl mb-2">👤</div>
                  <h3 className="font-bold text-sm text-gray-600 mb-1 uppercase tracking-wide">
                    Mindestalter
                  </h3>
                  <p className="text-3xl font-bold text-rookie-blue">
                    {licenseClass.minAge}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">Jahre</p>
                </div>
              )}

              {/* Theory Lessons */}
              {licenseClass.theoryLessons && licenseClass.theoryLessons > 0 && (
                <div className="bg-linear-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200 text-center">
                  <div className="text-4xl mb-2">📚</div>
                  <h3 className="font-bold text-sm text-gray-600 mb-1 uppercase tracking-wide">
                    Theorie
                  </h3>
                  <p className="text-3xl font-bold text-green-700">
                    {licenseClass.theoryLessons}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">Themen</p>
                </div>
              )}

              {/* Special Drives */}
              {licenseClass.specialDrives && licenseClass.specialDrives > 0 && (
                <div className="bg-linear-to-br from-orange-50 to-orange-100 p-6 rounded-xl border border-orange-200 text-center">
                  <div className="text-4xl mb-2">🚗</div>
                  <h3 className="font-bold text-sm text-gray-600 mb-1 uppercase tracking-wide">
                    Sonderfahrten
                  </h3>
                  <p className="text-3xl font-bold text-rookie-orange">
                    {licenseClass.specialDrives}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">Fahrten</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      {licenseClass.description && (
        <section className="w-full py-16 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto prose prose-lg prose-headings:font-display prose-h2:text-3xl prose-h2:font-bold prose-h2:text-rookie-dark prose-h2:mb-4 prose-h2:mt-8 prose-h3:text-2xl prose-h3:font-bold prose-h3:text-rookie-dark prose-h3:mb-3 prose-h3:mt-6 prose-h4:text-xl prose-h4:font-semibold prose-h4:text-gray-900 prose-h4:mb-2 prose-h4:mt-4 prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4 prose-a:text-rookie-blue prose-a:no-underline hover:prose-a:text-rookie-orange hover:prose-a:underline prose-strong:text-gray-900 prose-strong:font-bold prose-ul:space-y-2 prose-ul:mb-4 prose-li:text-gray-700">
              <PortableText
                value={licenseClass.description as PortableTextBlock[]}
                components={{
                  block: {
                    h2: ({ children }) => (
                      <h2 className="text-3xl font-bold font-display text-rookie-dark mb-4 mt-8">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="text-2xl font-bold text-rookie-dark mb-3 mt-6">
                        {children}
                      </h3>
                    ),
                    h4: ({ children }) => (
                      <h4 className="text-xl font-semibold text-gray-900 mb-2 mt-4">
                        {children}
                      </h4>
                    ),
                    normal: ({ children }) => (
                      <p className="text-gray-700 leading-relaxed mb-4">
                        {children}
                      </p>
                    ),
                  },
                  list: {
                    bullet: ({ children }) => (
                      <ul className="list-disc list-inside space-y-2 mb-4 text-gray-700 ml-4">
                        {children}
                      </ul>
                    ),
                    number: ({ children }) => (
                      <ol className="list-decimal list-inside space-y-2 mb-4 text-gray-700 ml-4">
                        {children}
                      </ol>
                    ),
                  },
                  marks: {
                    strong: ({ children }) => (
                      <strong className="font-bold text-gray-900">
                        {children}
                      </strong>
                    ),
                    link: ({ children, value }) => (
                      <a
                        href={value?.href}
                        className="text-rookie-blue hover:text-rookie-orange hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {children}
                      </a>
                    ),
                  },
                }}
              />
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="w-full py-16 bg-linear-to-br from-rookie-dark to-gray-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
              Bereit für {licenseClass.title.replace("Führerschein ", "")}?
            </h2>
            <p className="text-xl opacity-90 mb-8 leading-relaxed">
              Melde dich jetzt an und starte deine Ausbildung bei Fahrschule
              Rookie!
            </p>
            <AnmeldeButton
              variant="custom"
              className="bg-rookie-orange hover:bg-white hover:text-rookie-dark text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 inline-flex items-center gap-2"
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
            </AnmeldeButton>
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
    { slug: "klasse-b" },
    { slug: "be" },
    { slug: "klasse-be" },
    { slug: "b96" },
    { slug: "klasse-b96" },
    { slug: "b196" },
    { slug: "klasse-b196" },
    { slug: "a" },
    { slug: "klasse-a" },
    { slug: "a1" },
    { slug: "klasse-a1" },
    { slug: "a2" },
    { slug: "klasse-a2" },
    { slug: "am" },
    { slug: "klasse-am" },
  ];
}
