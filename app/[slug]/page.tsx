import { sanityClient } from "@/sanity/lib/client";
import { GET_LANDING_PAGE_QUERY } from "@/sanity/groq/landingPage";
import { ModuleRenderer } from "@/components/ModuleRenderer";
import type { PageData } from "@/sanity/types/modules";
import { SANITY_REVALIDATE_TIME } from "@/sanity/lib/config";

/**
 * Example: Landing Page Component
 *
 * This demonstrates how to fetch page data from Sanity and render modules.
 * Use this pattern for any page that uses the Page Builder.
 */

interface LandingPageProps {
  params: {
    slug?: string;
  };
}

export default async function LandingPage({ params }: LandingPageProps) {
  const slug = params.slug || "home";

  // Fetch page data from Sanity with ISR
  const pageData = await sanityClient.fetch<PageData>(
    GET_LANDING_PAGE_QUERY,
    { slug },
    {
      next: {
        tags: [`page:${slug}`],
        revalidate: SANITY_REVALIDATE_TIME,
      },
    }
  );

  // Handle 404
  if (!pageData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-rookie-dark mb-4">
            Seite nicht gefunden
          </h1>
          <p className="text-gray-600">
            Die angeforderte Seite konnte nicht gefunden werden.
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      {/* Render page modules dynamically */}
      {pageData.modules && <ModuleRenderer modules={pageData.modules} />}
    </main>
  );
}

/**
 * Generate static params for all pages at build time
 * Uncomment this for static site generation
 */
// export async function generateStaticParams() {
//   const pages = await sanityClient.fetch<Array<{ slug: { current: string } }>>(
//     `*[_type == "page"] { slug }`
//   );
//
//   return pages.map((page) => ({
//     slug: page.slug.current,
//   }));
// }

/**
 * Generate metadata for SEO
 */
export async function generateMetadata({ params }: LandingPageProps) {
  const slug = params.slug || "home";

  const pageData = await sanityClient.fetch<PageData>(GET_LANDING_PAGE_QUERY, {
    slug,
  });

  if (!pageData) {
    return {
      title: "Seite nicht gefunden",
    };
  }

  return {
    title: pageData.seo?.metaTitle || pageData.title,
    description: pageData.seo?.metaDescription,
  };
}
