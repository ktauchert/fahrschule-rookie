import { sanityClient } from "@/sanity/lib/client";
import { GET_LANDING_PAGE_QUERY } from "@/sanity/groq/landingPage";
import { GET_ALL_LICENSE_CLASSES_QUERY } from "@/sanity/groq/licenseClasses";
import { GET_ALL_LOCATIONS_QUERY } from "@/sanity/groq/locations";
import { SANITY_REVALIDATE_TIME } from "@/sanity/lib/config";
import { ModuleRenderer } from "@/components/ModuleRenderer";
import { HeroCtaModule } from "@/components/modules/HeroCtaModule";
import { LicenseTeaserModule } from "@/components/modules/LicenseTeaserModule";
import { PromoBoxModule } from "@/components/modules/PromoBoxModule";
import { LocationsModule } from "@/components/modules/LocationsModule";
import {
  mockLicenseClasses,
  mockPromoPage,
  mockLocations,
} from "@/app/lib/mockData";

export default async function Home() {
  // Try to fetch from Sanity, fallback to mock data
  let pageData;
  let heroData;
  let licenseClasses;
  let locations;

  try {
    // Fetch all data in parallel
    const [pageResult, licenseClassesResult, locationsResult] =
      await Promise.all([
        sanityClient.fetch(
          GET_LANDING_PAGE_QUERY,
          { slug: "home" },
          { next: { tags: ["page:home"], revalidate: SANITY_REVALIDATE_TIME } }
        ),
        sanityClient.fetch(
          GET_ALL_LICENSE_CLASSES_QUERY,
          {},
          {
            next: {
              tags: ["license-classes"],
              revalidate: SANITY_REVALIDATE_TIME,
            },
          }
        ),
        sanityClient.fetch(
          GET_ALL_LOCATIONS_QUERY,
          {},
          { next: { tags: ["locations"], revalidate: SANITY_REVALIDATE_TIME } }
        ),
      ]);

    pageData = pageResult;
    licenseClasses = licenseClassesResult;
    locations = locationsResult;

    // Extract hero data from page modules
    if (pageData?.modules) {
      heroData = pageData.modules.find((m: any) => m._type === "HeroCtaModule");
    }
  } catch (error) {
    console.log("Sanity fetch failed, using mock data:", error);
  }

  // Use Sanity data if available, otherwise fall back to mock
  const displayLicenseClasses =
    licenseClasses && licenseClasses.length > 0
      ? licenseClasses
      : mockLicenseClasses;
  const displayLocations =
    locations && locations.length > 0 ? locations : mockLocations;

  // If we have complete Sanity page data with modules, use ModuleRenderer
  if (pageData?.modules && pageData.modules.length > 0) {
    return (
      <main>
        <ModuleRenderer modules={pageData.modules} />
      </main>
    );
  }

  // Otherwise, render landing page with fetched or mock data
  return (
    <main>
      {/* Hero Section - use Sanity data if available */}
      {heroData ? (
        <HeroCtaModule
          _key={heroData._key || "hero"}
          headline={heroData.headline}
          subheadline={heroData.subheadline}
          ctaText={heroData.ctaText}
          ctaLink={heroData.ctaLink}
        />
      ) : (
        <HeroCtaModule
          _key="hero"
          headline="Dein Führerschein in Rekordzeit!"
          subheadline="Express-Ausbildung in Berlin Zehlendorf, Steglitz & Lichterfelde. Modern, schnell und mit E-Autos."
          ctaText="Jetzt anmelden"
          ctaLink="/anmeldung"
        />
      )}

      {/* License Classes - use fetched data (Sanity or mock) */}
      <LicenseTeaserModule
        _key="licenses"
        headline="Unsere Führerscheinklassen"
        description="Wähle die passende Klasse für dich – von PKW über Motorrad bis zum Anhänger."
        classes={displayLicenseClasses}
      />

      {/* CTA Section */}
      <section className="w-full py-16 md:py-24 bg-rookie-blue text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">
            Bereit für deinen Express-Führerschein?
          </h2>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Starte jetzt durch! Unsere Intensivkurse bringen dich in nur 3
            Wochen zum Führerschein.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/anmeldung"
              className="inline-flex items-center justify-center gap-3 bg-rookie-orange hover:bg-white hover:text-rookie-blue text-white font-semibold text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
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
            <a
              href="/kontakt"
              className="inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white hover:text-rookie-blue text-white font-semibold text-lg px-8 py-4 rounded-full transition-all duration-300 border-2 border-white/30 hover:border-white"
            >
              Beratung vereinbaren
            </a>
          </div>
        </div>
      </section>

      {/* Promo Box */}
      <section className="w-full py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <PromoBoxModule
            _key="promo"
            headline="🔥 Intensivkurs Special"
            description="Führerschein in nur 3 Wochen! Perfekt für Schüler, Studenten und Berufstätige. Starte jetzt durch mit unserem Express-Programm."
            ctaText="Mehr zum Intensivkurs"
            targetPage={mockPromoPage}
            accentColor="rookie-orange"
          />
        </div>
      </section>

      {/* Locations - use fetched data (Sanity or mock) */}
      <LocationsModule
        _key="locations"
        headline="Unsere Standorte in Berlin"
        description="Besuche uns in Zehlendorf, Steglitz oder Lichterfelde – immer in deiner Nähe!"
        locations={displayLocations}
      />

      {/* Features Section */}
      <section className="w-full py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-5xl font-bold font-display text-center text-rookie-dark mb-12 md:mb-16">
            Warum Fahrschule Rookie?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-rookie-blue/10 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                ⚡
              </div>
              <h3 className="text-xl font-bold font-display text-rookie-dark mb-3">
                Express-Kurse
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Führerschein in nur 3 Wochen mit unseren bewährten
                Intensivkursen.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-rookie-orange/10 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                🔋
              </div>
              <h3 className="text-xl font-bold font-display text-rookie-dark mb-3">
                E-Mobilität
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Lerne mit modernen Elektrofahrzeugen – nachhaltig und
                zukunftsorientiert.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-rookie-blue/10 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                🎯
              </div>
              <h3 className="text-xl font-bold font-display text-rookie-dark mb-3">
                Top-Erfolgsquote
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Über 95% unserer Schüler bestehen beim ersten Versuch.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
