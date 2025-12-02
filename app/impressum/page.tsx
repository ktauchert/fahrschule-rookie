import { Metadata } from "next";
import { notFound } from "next/navigation";
import { sanityClient } from "@/sanity/lib/client";
import { legalPageQuery } from "@/sanity/groq/legalPage";
import LegalPageContent from "@/components/LegalPageContent";
import type { LegalPage } from "@/sanity/types/legalPage";

export async function generateMetadata(): Promise<Metadata> {
  const page = await sanityClient.fetch<LegalPage>(
    legalPageQuery,
    { slug: "impressum" },
    { next: { tags: ["legalPage"], revalidate: 3600 } }
  );

  if (!page) {
    return {
      title: "Impressum",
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
      canonical: "https://fahrschule-rookie.de/impressum",
    },
  };
}

export default async function ImpressumPage() {
  const page = await sanityClient.fetch<LegalPage>(
    legalPageQuery,
    { slug: "impressum" },
    { next: { tags: ["legalPage"], revalidate: 3600 } }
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
