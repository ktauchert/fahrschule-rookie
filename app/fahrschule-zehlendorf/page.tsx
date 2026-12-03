import { sanityClient } from "@/sanity/lib/client";
import { GET_LANDING_PAGE_QUERY } from "@/sanity/groq/landingPage";
import { ModuleRenderer } from "@/components/ModuleRenderer";
import type { PageData } from "@/sanity/types/modules";
import { SANITY_REVALIDATE_TIME } from "@/sanity/lib/config";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getLocationNames } from "@/lib/locations";

/**
 * SEO Landing Page: Fahrschule Berlin Zehlendorf
 *
 * Optimiert für lokale Suchanfragen: "Fahrschule Zehlendorf"
 * Verwendet Page Builder Module aus Sanity
 */

const SLUG = "fahrschule-zehlendorf";

export default async function FahrschuleZehlendorfPage() {
  // Fetch page data from Sanity
  const pageData = await sanityClient.fetch<PageData>(
    GET_LANDING_PAGE_QUERY,
    { slug: SLUG },
    {
      next: {
        tags: [`page:${SLUG}`],
        revalidate: SANITY_REVALIDATE_TIME,
      },
    },
  );

  // Redirect to home if page not found (handles old Google links)
  if (!pageData) {
    redirect("/");
  }

  return (
    <main className="min-h-screen">
      {/* Render page modules dynamically */}
      {pageData.modules && <ModuleRenderer modules={pageData.modules} />}
    </main>
  );
}

/**
 * Generate metadata for SEO
 * Optimiert für "Fahrschule Zehlendorf" Suchanfragen
 */
export async function generateMetadata(): Promise<Metadata> {
  const pageData = await sanityClient.fetch<PageData>(
    GET_LANDING_PAGE_QUERY,
    { slug: SLUG },
    {
      next: {
        revalidate: SANITY_REVALIDATE_TIME,
      },
    },
  );

  // Fallback metadata if page doesn't exist in Sanity yet
  const otherLocationNames = (await getLocationNames()).filter(
    (name) => name !== "Zehlendorf"
  );

  const title =
    pageData?.seo?.metaTitle ||
    "Fahrschule Berlin Zehlendorf – Express-Ausbildung | Rookie";
  const description =
    pageData?.seo?.metaDescription ||
    "Moderne Fahrschule in Berlin Zehlendorf. Express-Ausbildung, schnelle Termine, erfahrene Fahrlehrer. Jetzt Führerschein in Rekordzeit starten.";

  return {
    title,
    description,
    keywords: [
      "Fahrschule Zehlendorf",
      "Fahrschule Berlin Zehlendorf",
      "Führerschein Zehlendorf",
      "Express-Ausbildung Zehlendorf",
      ...otherLocationNames.map((name) => `Fahrschule ${name}`),
      "Autoführerschein Zehlendorf",
      "Motorradführerschein Zehlendorf",
      "Rookie Fahrschule",
    ],
    openGraph: {
      title,
      description,
      type: "website",
      locale: "de_DE",
      url: "https://fahrschule-rookie.de/fahrschule-zehlendorf",
      siteName: "Fahrschule Rookie",
    },
    alternates: {
      canonical: "https://fahrschule-rookie.de/fahrschule-zehlendorf",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
