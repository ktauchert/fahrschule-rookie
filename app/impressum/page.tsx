import { Metadata } from "next";
import { notFound } from "next/navigation";
import { sanityClient } from "@/sanity/lib/client";
import { legalPageQuery } from "@/sanity/groq/legalPage";
import LegalPageContent from "@/components/LegalPageContent";
import type { LegalPage } from "@/sanity/types/legalPage";
import { SANITY_REVALIDATE_TIME } from "@/sanity/lib/config";
import { generatePageMetadata } from "@/lib/seo";
import { fetchMetadata } from "@/sanity/queries/metadata";
import type { SiteMetadata } from "@/sanity/types/siteMetadata";

export async function generateMetadata(): Promise<Metadata> {
  const globalMeta = (await fetchMetadata()) as SiteMetadata | null;
  const page = await sanityClient.fetch<LegalPage>(
    legalPageQuery,
    { slug: "impressum" },
    { next: { tags: ["legalPage"], revalidate: SANITY_REVALIDATE_TIME } }
  );

  if (!page) {
    return generatePageMetadata(globalMeta, {
      metaTitle: "Impressum | Fahrschule Rookie",
      canonicalUrl: "https://fahrschule-rookie.de/impressum",
    });
  }

  return generatePageMetadata(globalMeta, {
    metaTitle: "Impressum | Fahrschule Rookie",
    metaDescription: page.metaDescription,
    canonicalUrl: "https://fahrschule-rookie.de/impressum",
  });
}

export default async function ImpressumPage() {
  const page = await sanityClient.fetch<LegalPage>(
    legalPageQuery,
    { slug: "impressum" },
    { next: { tags: ["legalPage"], revalidate: SANITY_REVALIDATE_TIME } }
  );

  if (!page) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">{page.title}</h1>
        <LegalPageContent
          content={page.content}
          lastUpdated={page.lastUpdated}
        />

        {/* Entwickler Credit */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Konzeption & technische Umsetzung
          </h2>
          <div className="bg-gray-50 rounded-lg p-6">
            <p className="text-gray-700 mb-3">
              <strong>Fullstack Developer:</strong> Karsten Tauchert
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <a
                href="https://ktauchert.de"
                target="_blank"
                rel="noopener noreferrer"
                className="text-rookie-blue hover:text-rookie-orange transition-colors font-medium"
              >
                🌐 ktauchert.de
              </a>
              <a
                href="https://github.com/ktauchert"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-rookie-orange transition-colors font-medium"
              >
                💻 GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/ktauchert/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-rookie-orange transition-colors font-medium"
              >
                🔗 LinkedIn
              </a>
            </div>
            <p className="text-sm text-gray-600 mt-4">
              Design, Entwicklung & Deployment dieser Website mit Next.js 16,
              Sanity CMS v4, TypeScript & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
