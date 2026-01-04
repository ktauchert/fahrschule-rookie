import type { Metadata } from "next";
import type { SiteMetadata } from "@/sanity/types/siteMetadata";

/**
 * SEO Helper: Merge Page-specific SEO with Global Defaults
 *
 * Usage in page.tsx generateMetadata():
 *
 * ```tsx
 * const globalMeta = await fetchMetadata();
 * const pageMeta = await sanityClient.fetch(pageQuery);
 *
 * return generatePageMetadata(globalMeta, {
 *   metaTitle: pageMeta.seo?.metaTitle,
 *   metaDescription: pageMeta.seo?.metaDescription,
 *   ogImage: pageMeta.seo?.ogImage,
 *   noIndex: pageMeta.seo?.noIndex,
 * });
 * ```
 */

export interface PageSEO {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: {
    asset?: {
      url?: string;
      metadata?: {
        dimensions?: {
          width?: number;
          height?: number;
        };
      };
    };
    alt?: string;
  };
  noIndex?: boolean;
  canonicalUrl?: string;
}

export function generatePageMetadata(
  globalMeta: SiteMetadata | null,
  pageSEO: PageSEO = {}
): Metadata {
  const siteName = globalMeta?.siteName || "Fahrschule Rookie";
  const baseUrl = globalMeta?.canonicalUrl || "https://fahrschule-rookie.de";

  // Use page-specific values, fall back to global defaults
  // Add siteName suffix only if no custom metaTitle is provided
  const hasCustomTitle = !!pageSEO.metaTitle;
  const baseTitle =
    pageSEO.metaTitle || globalMeta?.title || "Fahrschule Rookie Berlin";
  const title = hasCustomTitle ? baseTitle : `${baseTitle} | ${siteName}`;

  const description =
    pageSEO.metaDescription ||
    globalMeta?.description ||
    "Moderne Fahrschule in Berlin mit Express-Kursen und persönlicher Betreuung.";

  // OG Image: page-specific > global > none
  const ogImageUrl =
    pageSEO.ogImage?.asset?.url || globalMeta?.ogImage?.asset?.url || undefined;

  const ogImageWidth =
    pageSEO.ogImage?.asset?.metadata?.dimensions?.width ||
    globalMeta?.ogImage?.asset?.metadata?.dimensions?.width ||
    1200;

  const ogImageHeight =
    pageSEO.ogImage?.asset?.metadata?.dimensions?.height ||
    globalMeta?.ogImage?.asset?.metadata?.dimensions?.height ||
    630;

  const ogImageAlt = pageSEO.ogImage?.alt || globalMeta?.ogImage?.alt || title;

  // Robots: respect noIndex flag
  const robots = pageSEO.noIndex
    ? "noindex, nofollow"
    : globalMeta?.robots || "index, follow";

  return {
    title,
    description,
    keywords: globalMeta?.keywords,
    robots,
    openGraph: {
      title,
      description,
      locale: "de_DE",
      type: "website",
      siteName,
      url: pageSEO.canonicalUrl || baseUrl,
      images: ogImageUrl
        ? [
            {
              url: ogImageUrl,
              width: ogImageWidth,
              height: ogImageHeight,
              alt: ogImageAlt,
            },
          ]
        : [],
    },
    alternates: {
      canonical: pageSEO.canonicalUrl || baseUrl,
    },
  };
}
