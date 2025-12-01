/**
 * Mock Data for Development
 *
 * This file contains mock data for testing components before Sanity content is ready.
 * Replace with actual Sanity fetches in production.
 */

export const mockLicenseClasses = [
  {
    _id: "1",
    _type: "licenseClass" as const,
    title: "Führerschein Klasse B",
    slug: "klasse-b",
    position: 0,
    shortDescription:
      "PKW und leichte Nutzfahrzeuge bis 3,5t. Der Standard-Führerschein für Auto.",
    icon: "🚗",
    priceFrom: 2500,
  },
  {
    _id: "2",
    _type: "licenseClass" as const,
    title: "Führerschein Klasse A",
    slug: "klasse-a",
    position: 1,
    shortDescription:
      "Motorräder ohne Leistungsbeschränkung. Freiheit auf zwei Rädern.",
    icon: "🏍️",
    priceFrom: 1800,
  },
  {
    _id: "3",
    _type: "licenseClass" as const,
    title: "Führerschein Klasse BE",
    slug: "klasse-be",
    position: 2,
    shortDescription:
      "PKW mit Anhänger über 750kg. Perfekt für Wohnwagen und Pferdeanhänger.",
    icon: "🚙",
    priceFrom: 800,
  },
];

export const mockPromoPage = {
  _id: "promo1",
  _type: "promoPage" as const,
  title: "Intensivkurs",
  slug: "intensivkurs-express",
};

export const mockLocations = [
  {
    _id: "loc1",
    name: "Zehlendorf",
    slug: "zehlendorf",
    position: 0,
    address: {
      street: "Clayallee 123",
      postal: "14195",
      city: "Berlin",
    },
    contact: {
      phone: "030 / 123 456 78",
      whatsapp: undefined,
      email: "zehlendorf@fahrschule-rookie.de",
    },
    openingHours: [
      { days: "Mo - Fr", hours: "10:00 - 19:00" },
      { days: "Sa", hours: "10:00 - 14:00" },
    ],
    googleMapsUrl: "https://maps.google.com",
  },
  {
    _id: "loc2",
    name: "Steglitz",
    slug: "steglitz",
    position: 1,
    address: {
      street: "Schloßstraße 45",
      postal: "12163",
      city: "Berlin",
    },
    contact: {
      phone: "030 / 123 456 79",
      whatsapp: undefined,
      email: "steglitz@fahrschule-rookie.de",
    },
    openingHours: [
      { days: "Mo - Fr", hours: "10:00 - 19:00" },
      { days: "Sa", hours: "10:00 - 14:00" },
    ],
    googleMapsUrl: "https://maps.google.com",
  },
  {
    _id: "loc3",
    name: "Lichterfelde",
    slug: "lichterfelde",
    position: 2,
    address: {
      street: "Hindenburgdamm 67",
      postal: "12203",
      city: "Berlin",
    },
    contact: {
      phone: "030 / 123 456 80",
      whatsapp: undefined,
      email: "lichterfelde@fahrschule-rookie.de",
    },
    openingHours: [
      { days: "Mo - Fr", hours: "10:00 - 19:00" },
      { days: "Sa", hours: "10:00 - 14:00" },
    ],
    googleMapsUrl: "https://maps.google.com",
  },
];
