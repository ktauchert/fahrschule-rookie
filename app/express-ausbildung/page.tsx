import { sanityClient } from "@/sanity/lib/client";
import { GET_EXPRESS_COURSE_PAGE } from "@/sanity/groq/expressCourse";
import { SANITY_REVALIDATE_TIME } from "@/sanity/lib/config";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { PortableText, type PortableTextBlock } from "@portabletext/react";
import { SmoothScrollLink } from "@/components/SmoothScrollLink";

interface ExpressVariant {
  name: string;
  duration: string;
  tagline?: string;
  icon?: string;
  features: string[];
  highlight?: boolean;
  additionalNote?: string;
}

interface ExpressCoursePage {
  _id: string;
  title: string;
  slug: string;
  heroModule?: {
    headline: string;
    subheadline?: string;
    ctaText?: string;
    backgroundImage?: {
      asset: { _id: string; url: string };
      alt?: string;
    };
  };
  introText?: PortableTextBlock[];
  variantsHeadline?: string;
  variants: ExpressVariant[];
  additionalContent?: PortableTextBlock[];
  contactSection?: {
    headline?: string;
    phone?: string;
    whatsapp?: string;
    email?: string;
    note?: string;
  };
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
}

export async function generateMetadata(): Promise<Metadata> {
  let page: ExpressCoursePage | null = null;

  try {
    page = await sanityClient.fetch(
      GET_EXPRESS_COURSE_PAGE,
      {},
      {
        next: {
          tags: ["expressCoursePage"],
          revalidate: SANITY_REVALIDATE_TIME,
        },
      }
    );
  } catch (error) {
    console.error("Failed to fetch express course page for metadata:", error);
  }

  if (!page) {
    return {
      title: "Express Ausbildung - Führerschein in 3 Wochen",
      description:
        "Schnelle Führerscheinausbildung bei Fahrschule Rookie. Dein Führerschein in nur 3-4 Wochen!",
    };
  }

  return {
    title: page.seo?.metaTitle || `${page.title} | Fahrschule Rookie`,
    description:
      page.seo?.metaDescription ||
      "Schnelle Führerscheinausbildung bei Fahrschule Rookie. Dein Führerschein in nur 3-4 Wochen!",
    openGraph: {
      title: page.seo?.metaTitle || page.title,
      description: page.seo?.metaDescription,
      locale: "de_DE",
      type: "website",
    },
    alternates: {
      canonical: `https://fahrschule-rookie.de/${page.slug}`,
    },
  };
}

export default async function ExpressAusbildungPage() {
  let page: ExpressCoursePage | null = null;

  try {
    page = await sanityClient.fetch(
      GET_EXPRESS_COURSE_PAGE,
      {},
      {
        next: {
          tags: ["expressCoursePage"],
          revalidate: SANITY_REVALIDATE_TIME,
        },
      }
    );
  } catch (error) {
    console.error("Failed to fetch express course page:", error);
  }

  if (!page) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative w-full py-24 md:py-32 bg-rookie-dark text-white overflow-hidden">
        {page.heroModule?.backgroundImage && (
          <div className="absolute inset-0 opacity-25">
            <Image
              src={urlFor(page.heroModule.backgroundImage).width(1920).url()}
              alt={
                page.heroModule.backgroundImage.alt ||
                page.heroModule.headline ||
                "Express Ausbildung"
              }
              fill
              className="object-cover blur-sm"
              priority
            />
          </div>
        )}
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6">⚡</div>
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
              {page.heroModule?.headline ||
                "Dein Führerschein in 3 Wochen. Garantiert."}
            </h1>
            {page.heroModule?.subheadline && (
              <p className="text-xl md:text-2xl opacity-90 leading-relaxed mb-8">
                {page.heroModule.subheadline}
              </p>
            )}
            <SmoothScrollLink
              href="#kontakt"
              className="bg-white text-rookie-orange hover:bg-rookie-dark hover:text-white font-bold px-10 py-5 rounded-full transition-all duration-300 inline-flex items-center gap-2 text-lg shadow-2xl"
            >
              {page.heroModule?.ctaText || "Jetzt anmelden"}
              <svg
                className="w-6 h-6"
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
            </SmoothScrollLink>
          </div>
        </div>
      </section>

      {/* Intro Text */}
      {page.introText && (
        <section className="w-full py-12 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto prose prose-lg">
              <PortableText value={page.introText} />
            </div>
          </div>
        </section>
      )}

      {/* Variants Section */}
      <section className="w-full py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            {page.variantsHeadline && (
              <h2 className="text-4xl font-bold font-display text-center text-rookie-dark mb-12">
                {page.variantsHeadline}
              </h2>
            )}
            <div className="grid md:grid-cols-2 gap-8">
              {page.variants.map((variant, index) => (
                <div
                  key={index}
                  className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col ${
                    variant.highlight
                      ? "border-4 border-rookie-orange transform md:scale-105"
                      : "border border-gray-200"
                  }`}
                >
                  {variant.highlight && (
                    <div className="absolute top-0 right-0 bg-rookie-orange text-white px-6 py-2 text-sm font-bold uppercase tracking-wide rounded-bl-xl">
                      Beliebt
                    </div>
                  )}
                  <div className="p-8 flex-1">
                    {variant.icon && (
                      <div className="text-5xl mb-4">{variant.icon}</div>
                    )}
                    <h3 className="text-3xl font-bold font-display text-rookie-dark mb-2">
                      {variant.name}
                    </h3>
                    <p className="text-xl text-rookie-orange font-semibold mb-4">
                      {variant.duration}
                    </p>
                    {variant.tagline && (
                      <p className="text-gray-600 italic mb-6">
                        {variant.tagline}
                      </p>
                    )}
                    <ul className="space-y-3 mb-6">
                      {variant.features.map((feature, fIndex) => (
                        <li
                          key={fIndex}
                          className="flex items-start gap-3 text-gray-700"
                        >
                          <span className="text-green-600 text-xl mt-0.5 shrink-0">
                            ✓
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {variant.additionalNote && (
                      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg mt-6">
                        <p className="text-sm text-blue-900 font-medium">
                          {variant.additionalNote}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="bg-gray-50 px-8 py-6 border-t border-gray-200">
                    <SmoothScrollLink
                      href="#kontakt"
                      className={`block w-full font-bold px-6 py-4 rounded-lg transition-all duration-300 text-center ${
                        variant.highlight
                          ? "bg-rookie-orange text-white hover:bg-rookie-dark"
                          : "bg-rookie-blue text-white hover:bg-rookie-orange"
                      }`}
                    >
                      Jetzt Kontakt aufnehmen
                    </SmoothScrollLink>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Additional Content */}
      {page.additionalContent && (
        <section className="w-full py-16 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto prose prose-lg prose-headings:font-display prose-h2:text-3xl prose-h2:font-bold prose-h2:text-rookie-dark prose-h2:mb-4 prose-h2:mt-8 prose-h3:text-2xl prose-h3:font-bold prose-h3:text-rookie-dark prose-h3:mb-3 prose-h3:mt-6 prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4 prose-a:text-rookie-blue prose-a:no-underline hover:prose-a:text-rookie-orange hover:prose-a:underline prose-strong:text-gray-900 prose-strong:font-bold prose-ul:space-y-2 prose-ul:mb-4 prose-li:text-gray-700">
              <PortableText
                value={page.additionalContent}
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

      {/* Contact Section */}
      {page.contactSection && (
        <section
          id="kontakt"
          className="w-full py-16 bg-linear-to-br from-rookie-dark to-gray-900"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center text-white">
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
                {page.contactSection.headline ||
                  "Fragen? Wir beraten dich gerne!"}
              </h2>
              {page.contactSection.note && (
                <p className="text-xl opacity-90 mb-8 leading-relaxed">
                  {page.contactSection.note}
                </p>
              )}
              <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {page.contactSection.phone && (
                  <a
                    href={`tel:${page.contactSection.phone.replace(/\s/g, "")}`}
                    className="flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/30 px-6 py-4 rounded-xl transition-all duration-300"
                  >
                    <span className="text-2xl">📞</span>
                    <div className="text-left">
                      <div className="text-sm opacity-80">Anrufen</div>
                      <div className="font-bold text-lg">
                        {page.contactSection.phone}
                      </div>
                    </div>
                  </a>
                )}
                {page.contactSection.whatsapp && (
                  <a
                    href={`https://wa.me/${page.contactSection.whatsapp.replace(/\s/g, "").replace(/^0/, "49")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 px-6 py-4 rounded-xl transition-all duration-300 shadow-lg"
                  >
                    <span className="text-2xl">💬</span>
                    <div className="text-left">
                      <div className="text-sm opacity-90">WhatsApp</div>
                      <div className="font-bold text-lg">
                        {page.contactSection.whatsapp}
                      </div>
                    </div>
                  </a>
                )}
                {page.contactSection.email && (
                  <a
                    href={`mailto:${page.contactSection.email}`}
                    className="flex items-center justify-center gap-3 bg-rookie-blue hover:bg-rookie-orange px-6 py-4 rounded-xl transition-all duration-300 shadow-lg"
                  >
                    <span className="text-2xl">✉️</span>
                    <div className="text-left">
                      <div className="text-sm opacity-90">E-Mail</div>
                      <div className="font-bold text-lg">
                        {page.contactSection.email}
                      </div>
                    </div>
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
