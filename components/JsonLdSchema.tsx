// components/JsonLdSchema.tsx (kann eine Server Component sein)

import React from "react";

// Füge das oben erstellte JSON-Objekt hier ein.
// WICHTIG: Ersetze die Platzhalter (URLs, Adressen, Telefonnummern).
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // ----------------------------------------------------------------------
    // 1. Haupt-Organisation (DrivingSchool)
    // ----------------------------------------------------------------------
    {
      "@type": "DrivingSchool",
      "@id": "https://fahrschule-rookie.de/#organization",
      name: "Fahrschule Rookie",
      url: "https://fahrschule-rookie.de",
      legalName: "Fahrschule Rookie, Inhaber: Andreas von Bittenfeld",
      foundingDate: "1996-09-01", // Basierend auf alten Seiteninfos (optional)
      logo: "URL_ZU_DEINEM_LOGO.svg",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mühlenstraße 8a", // Hauptgeschäftsadresse
        addressLocality: "Berlin",
        postalCode: "14167",
        addressCountry: "DE",
      },
      telephone: "+49308156094", // Zentrale Rufnummer
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+49308156094",
        contactType: "customer service",
        contactOption: "HearingImpairedSupported",
        areaServed: "Berlin, Teltow, Kleinmachnow",
        // Telefonische Erreichbarkeit
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "15:00",
          closes: "18:00",
        },
      },
      sameAs: [
        "URL_ZU_DEINEM_GOOGLE_MY_BUSINESS_PROFIL", // Muss eingefügt werden!
        "URL_ZU_SOCIAL_MEDIA",
      ],
    },

    // ----------------------------------------------------------------------
    // 2. Standort: Berlin-Zehlendorf (Hauptbüro)
    // ----------------------------------------------------------------------
    {
      "@type": "LocalBusiness",
      name: "Fahrschule Rookie - Büro Zehlendorf",
      parentOrganization: "https://fahrschule-rookie.de/#organization",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mühlenstraße 8a",
        addressLocality: "Berlin-Zehlendorf",
        postalCode: "14167",
        addressCountry: "DE",
      },
      telephone: "01738758012", // WhatsApp/Mobil
      email: "fahrschule-rookie@berlin.de",
      geo: {
        "@type": "GeoCoordinates",
        latitude: "52.443916", // PLATZHALTER: ECHTE KOORDINATEN HIER EINTRAGEN
        longitude: "13.245840",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "15:00",
          closes: "18:00",
        },
      ],
    },

    // ----------------------------------------------------------------------
    // 3. Standort: Berlin-Lichterfelde Ost
    // ----------------------------------------------------------------------
    {
      "@type": "LocalBusiness",
      name: "Fahrschule Rookie - Büro Lichterfelde Ost",
      parentOrganization: "https://fahrschule-rookie.de/#organization",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Jungfernstieg 4a",
        addressLocality: "Berlin-Lichterfelde Ost",
        postalCode: "12207",
        addressCountry: "DE",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "52.433916", // PLATZHALTER: ECHTE KOORDINATEN HIER EINTRAGEN
        longitude: "13.345840",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Wednesday"],
          opens: "15:00",
          closes: "18:00",
        },
      ],
    },

    // ----------------------------------------------------------------------
    // 4. Standort: Berlin-Kreuzberg
    // ----------------------------------------------------------------------
    {
      "@type": "LocalBusiness",
      name: "Fahrschule Rookie - Büro Kreuzberg",
      parentOrganization: "https://fahrschule-rookie.de/#organization",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Hagelbergerstraße 52",
        addressLocality: "Berlin-Kreuzberg",
        postalCode: "10965",
        addressCountry: "DE",
      },
      telephone: "017641760691", // WhatsApp/Mobil
      geo: {
        "@type": "GeoCoordinates",
        latitude: "52.505916", // PLATZHALTER: ECHTE KOORDINATEN HIER EINTRAGEN
        longitude: "13.395840",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Tuesday"],
          opens: "16:00",
          closes: "19:00",
        },
      ],
    },
  ],
};

export function JsonLdSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
    />
  );
}
