import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import { fetchMetadata } from "@/sanity/queries/metadata";
import type { SiteMetadata } from "@/sanity/types/siteMetadata";
import type { CookieConsentSettings } from "@/sanity/types/cookieConsent";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { sanityClient } from "@/sanity/lib/client";
import { GET_ALL_LOCATIONS_QUERY } from "@/sanity/groq/locations";
import { formatLocationList, getLocationNames } from "@/lib/locations";
import { GET_COOKIE_CONSENT_QUERY } from "@/sanity/groq/cookieConsent";
import { SANITY_REVALIDATE_TIME } from "@/sanity/lib/config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  // Check if we're in preview mode
  const isPreview = process.env.NEXT_PUBLIC_PREVIEW_MODE === "true";

  // In preview mode: Use obscure metadata to avoid Google crawling
  if (isPreview) {
    return {
      title: "Santa's Muscle Palace 🎅💪",
      description:
        "Where Christmas gains meet protein reindeer. Ho ho ho your way to bicep bliss!",
      robots: "noindex, nofollow",
      openGraph: {
        title: "Santa's Muscle Palace",
        description: "Jingle bells, jingle weights, jingle all the whey!",
        locale: "en_US",
        type: "website",
      },
    };
  }

  // Production mode: Use real metadata
  const metadata = (await fetchMetadata(
    {},
    { next: { tags: ["site-metadata"], revalidate: SANITY_REVALIDATE_TIME } }
  )) as SiteMetadata;

  const locationList = formatLocationList(await getLocationNames());
  const title =
    metadata?.title ||
    `Fahrschule Rookie Berlin | Express Führerschein in ${locationList}`;
  const description =
    metadata?.description ||
    `Dein Führerschein in 3 Wochen! Express-Ausbildung & Ferienfahrschule in Berlin ${locationList}. Jetzt anmelden!`;
  const siteName = metadata?.siteName || "Fahrschule Rookie";
  const canonicalUrl =
    metadata?.canonicalUrl || "https://www.fahrschule-rookie.de";

  return {
    title: title, // Kein template - Seiten haben volle Kontrolle über ihren Titel
    description: description,
    keywords: metadata?.keywords,
    robots: metadata?.robots || "index, follow",
    openGraph: {
      title: title,
      description: description,
      locale: "de_DE",
      type: "website",
      siteName: siteName,
      images: metadata?.ogImage?.asset?.url
        ? [
            {
              url: metadata.ogImage.asset.url,
              width: metadata.ogImage.asset.metadata?.dimensions?.width || 1200,
              height:
                metadata.ogImage.asset.metadata?.dimensions?.height || 630,
              alt: metadata.ogImage.alt || title,
            },
          ]
        : [],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon.jpg", type: "image/jpeg" },
      ],
      apple: metadata?.appleTouchIcon?.asset?.url || "/apple-touch-icon.png",
    },
    // Wichtig für lokale Suche:
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetch locations for footer
  let locations;
  try {
    locations = await sanityClient.fetch(
      GET_ALL_LOCATIONS_QUERY,
      {},
      { next: { tags: ["locations"], revalidate: SANITY_REVALIDATE_TIME } }
    );
  } catch (error) {
    console.log("Failed to fetch locations:", error);
  }

  // Fetch cookie consent settings
  let cookieSettings: CookieConsentSettings | null = null;
  try {
    cookieSettings = await sanityClient.fetch(
      GET_COOKIE_CONSENT_QUERY,
      {},
      { next: { tags: ["cookie-consent"], revalidate: SANITY_REVALIDATE_TIME } }
    );
  } catch (error) {
    console.log("Failed to fetch cookie consent settings:", error);
  }

  return (
    <html lang="de">
      <head>
        <JsonLdSchema />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} antialiased`}
      >
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer locations={locations} />

        {/* Cookie Consent Banner */}
        {cookieSettings && <CookieBanner settings={cookieSettings} />}

        {/* Google Analytics - only loads if consent is given */}
        {cookieSettings?.googleAnalyticsId && (
          <GoogleAnalytics measurementId={cookieSettings.googleAnalyticsId} />
        )}
      </body>
    </html>
  );
}
