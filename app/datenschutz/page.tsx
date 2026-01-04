import { Metadata } from "next";
import { notFound } from "next/navigation";
import { sanityClient } from "@/sanity/lib/client";
import { legalPageQuery } from "@/sanity/groq/legalPage";
import LegalPageContent from "@/components/LegalPageContent";
import type { LegalPage } from "@/sanity/types/legalPage";
import { SANITY_REVALIDATE_TIME } from "@/sanity/lib/config";

export async function generateMetadata(): Promise<Metadata> {
  const page = await sanityClient.fetch<LegalPage>(
    legalPageQuery,
    { slug: "datenschutz" },
    { next: { tags: ["legalPage"], revalidate: SANITY_REVALIDATE_TIME } }
  );

  if (!page) {
    return {
      title: "Datenschutzerklärung",
    };
  }

  return {
    title: page.title,
    description: page.metaDescription || page.title,
    openGraph: {
      title: page.title,
      description: page.metaDescription || page.title,
      locale: "de_DE",
      type: "website",
    },
    alternates: {
      canonical: "https://fahrschule-rookie.de/datenschutz",
    },
  };
}

export default async function DatenschutzPage() {
  const page = await sanityClient.fetch<LegalPage>(
    legalPageQuery,
    { slug: "datenschutz" },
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
      </div>
    </main>
  );
}
