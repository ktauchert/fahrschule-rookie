import { sanityClient } from "@/sanity/lib/client";
import { GET_HOME_PAGE_QUERY } from "@/sanity/groq/homePage";
import { GET_HOMEPAGE_LICENSE_CLASSES_QUERY } from "@/sanity/groq/homepageLicenseClasses";
import { GET_ALL_LOCATIONS_QUERY } from "@/sanity/groq/locations";
import { SANITY_REVALIDATE_TIME } from "@/sanity/lib/config";
import { ModuleRenderer } from "@/components/ModuleRenderer";
import { HeroCtaModule } from "@/components/modules/HeroCtaModule";
import type {
  PageData,
  LicenseClass,
  LocationTeaser,
} from "@/sanity/types/modules";
import { Metadata } from "next";
import { formatLocationList, getLocationNames } from "@/lib/locations";

/**
 * Homepage Component
 *
 * Uses the homePage singleton from Sanity with Page Builder modules.
 * Fetches license classes and locations separately to pass to modules.
 */

export async function generateMetadata(): Promise<Metadata> {
  const locationList = formatLocationList(await getLocationNames());
  try {
    const homePageData = await sanityClient.fetch<PageData>(
      GET_HOME_PAGE_QUERY,
      {},
      {
        next: {
          tags: ["homePage"],
          revalidate: SANITY_REVALIDATE_TIME,
        },
      }
    );

    return {
      title:
        homePageData?.seo?.metaTitle ||
        "Fahrschule Rookie - Dein Führerschein in Berlin",
      description:
        homePageData?.seo?.metaDescription ||
        `Moderne Fahrschule in Berlin ${locationList}. Express-Kurse, moderne Fahrzeuge und persönliche Betreuung.`,
    };
  } catch (error) {
    console.error("Error fetching homepage metadata:", error);
    return {
      title: "Fahrschule Rookie - Dein Führerschein in Berlin",
      description:
        `Moderne Fahrschule in Berlin ${locationList}. Express-Kurse, moderne Fahrzeuge und persönliche Betreuung.`,
    };
  }
}

export default async function Home() {
  const locationList = formatLocationList(await getLocationNames());
  let homePageData: PageData | null = null;
  let licenseClasses: LicenseClass[] = [];
  let locations: LocationTeaser[] = [];

  try {
    // Fetch all data in parallel
    const [homeResult, licenseClassesResult, locationsResult] =
      await Promise.all([
        sanityClient.fetch<PageData>(
          GET_HOME_PAGE_QUERY,
          {},
          {
            next: {
              tags: ["homePage"],
              revalidate: SANITY_REVALIDATE_TIME,
            },
          }
        ),
        sanityClient.fetch(
          GET_HOMEPAGE_LICENSE_CLASSES_QUERY,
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
          {
            next: {
              tags: ["locations"],
              revalidate: SANITY_REVALIDATE_TIME,
            },
          }
        ),
      ]);

    homePageData = homeResult;
    licenseClasses = licenseClassesResult || [];
    locations = locationsResult || [];
  } catch (error) {
    console.error("Error fetching homepage data:", error);
  }

  // Fallback if no homePage document exists yet
  if (
    !homePageData ||
    !homePageData.modules ||
    homePageData.modules.length === 0
  ) {
    return (
      <main>
        <HeroCtaModule
          _key="hero-fallback"
          headline="Dein Führerschein in Rekordzeit!"
          subheadline={`Express-Ausbildung in Berlin ${locationList}. Modern, schnell und mit E-Autos.`}
          ctaText="Zur Express-Ausbildung"
          ctaLink="/express-ausbildung"
        />
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-rookie-dark mb-4">
            Homepage wird konfiguriert
          </h2>
          <p className="text-gray-600">
            Bitte erstelle im Sanity Studio ein &quot;Homepage&quot; Dokument
            und füge Module hinzu.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main>
      <ModuleRenderer
        modules={homePageData.modules}
        licenseClasses={licenseClasses}
        locations={locations}
      />
    </main>
  );
}
