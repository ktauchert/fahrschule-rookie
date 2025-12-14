// app/robots.ts (oder .js)
import { MetadataRoute } from "next";

// Stelle sicher, dass du die korrekte Basis-URL verwendest
const BASE_URL = "https://fahrschule-rookie.de";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Hier werden die Ordner ausgeschlossen
        disallow: ["/_next/", "/studio/"],
      },
    ],
    // Hier wird auf deine sitemap.xml verwiesen
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
