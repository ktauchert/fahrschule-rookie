import { MetadataRoute } from "next";
import { sanityClient } from "@/sanity/lib/client";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://fahrschule-rookie.de";

// GROQ Query für alle öffentlichen Seiten
const SITEMAP_QUERY = `{
  "pages": *[_type == "page" && defined(slug.current)] {
    "slug": slug.current,
    _updatedAt
  },
  "licenseClasses": *[_type == "licenseClass" && defined(slug.current)] {
    "slug": slug.current,
    _updatedAt
  },
  "promoPages": *[_type == "promoPage" && defined(slug.current)] {
    "slug": slug.current,
    _updatedAt
  }
}`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    // Daten aus Sanity laden
    const data = await sanityClient.fetch<{
      pages: Array<{ slug: string; _updatedAt: string }>;
      licenseClasses: Array<{ slug: string; _updatedAt: string }>;
      promoPages: Array<{ slug: string; _updatedAt: string }>;
    }>(SITEMAP_QUERY, {}, { next: { revalidate: 3600 } });

    const { pages, licenseClasses, promoPages } = data;

    // Statische Seiten
    const staticPages: MetadataRoute.Sitemap = [
      {
        url: BASE_URL,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 1.0,
      },
      {
        url: `${BASE_URL}/anmeldung`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.9,
      },
      {
        url: `${BASE_URL}/fuehrerschein`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.9,
      },
      {
        url: `${BASE_URL}/express-ausbildung`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
      },
      {
        url: `${BASE_URL}/ueber-uns`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      },
      {
        url: `${BASE_URL}/impressum`,
        lastModified: new Date(),
        changeFrequency: "yearly",
        priority: 0.3,
      },
      {
        url: `${BASE_URL}/datenschutz`,
        lastModified: new Date(),
        changeFrequency: "yearly",
        priority: 0.3,
      },
      {
        url: `${BASE_URL}/agb`,
        lastModified: new Date(),
        changeFrequency: "yearly",
        priority: 0.3,
      },
      {
        url: `${BASE_URL}/cookie-einstellungen`,
        lastModified: new Date(),
        changeFrequency: "yearly",
        priority: 0.2,
      },
    ];

    // Dynamische Seiten aus Sanity
    const dynamicPages: MetadataRoute.Sitemap = pages.map((page) => ({
      url: `${BASE_URL}/${page.slug}`,
      lastModified: new Date(page._updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

    // Führerscheinklassen
    const licensePages: MetadataRoute.Sitemap = licenseClasses.map(
      (license) => ({
        url: `${BASE_URL}/fuehrerschein/${license.slug}`,
        lastModified: new Date(license._updatedAt),
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })
    );

    // Aktionsseiten
    const promoPageUrls: MetadataRoute.Sitemap = promoPages.map((promo) => ({
      url: `${BASE_URL}/aktionen/${promo.slug}`,
      lastModified: new Date(promo._updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

    // Alle zusammenführen
    return [...staticPages, ...dynamicPages, ...licensePages, ...promoPageUrls];
  } catch (error) {
    console.error("Error generating sitemap:", error);

    // Fallback: Nur statische Seiten
    return [
      {
        url: BASE_URL,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 1.0,
      },
      {
        url: `${BASE_URL}/anmeldung`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.9,
      },
      {
        url: `${BASE_URL}/fuehrerschein`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.9,
      },
    ];
  }
}
