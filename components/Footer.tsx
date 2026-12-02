import Link from "next/link";
import Image from "next/image";

interface FooterProps {
  locations?: Array<{
    name: string;
    slug: string;
    address: {
      street: string;
      postal: string;
      city: string;
    };
    contact?: {
      phone?: string;
      whatsapp?: string;
      email?: string;
    };
    openingHours?: Array<{
      days?: string;
      hours?: string;
    }>;
  }>;
}

// Fallback, falls in Sanity keine Öffnungszeiten gepflegt sind
const DEFAULT_OFFICE_HOURS = [{ days: "Mo - Fr", hours: "15:00 - 18:00" }];
const OFFICE_LOCATION_SLUG = "zehlendorf";

/**
 * Footer Component
 *
 * Typical German driving school footer with locations, hours, contact info, and legal links.
 * Can receive locations as props from server component or use defaults.
 */
export function Footer({ locations: propLocations }: FooterProps) {
  const currentYear = new Date().getFullYear();

  // Default locations if none provided from Sanity
  const defaultLocations = [
    {
      name: "Zehlendorf",
      slug: "zehlendorf",
      address: {
        street: "Clayallee 123",
        postal: "14195",
        city: "Berlin",
      },
      contact: {
        phone: "030 / 123 456 78",
      } as { phone?: string; whatsapp?: string; email?: string },
    },
    {
      name: "Steglitz",
      slug: "steglitz",
      address: {
        street: "Schloßstraße 45",
        postal: "12163",
        city: "Berlin",
      },
      contact: {
        phone: "030 / 123 456 79",
      } as { phone?: string; whatsapp?: string; email?: string },
    },
    {
      name: "Lichterfelde",
      slug: "lichterfelde",
      address: {
        street: "Hindenburgdamm 67",
        postal: "12203",
        city: "Berlin",
      },
      contact: {
        phone: "030 / 123 456 80",
      } as { phone?: string; whatsapp?: string; email?: string },
    },
  ];

  const locations = propLocations || defaultLocations;

  // Bürozeiten kommen aus der Location "Zehlendorf" in Sanity (Feld "Opening Hours")
  const officeLocation =
    propLocations?.find((l) => l.slug === OFFICE_LOCATION_SLUG) ??
    propLocations?.find((l) => l.openingHours?.length);
  const officeName = officeLocation?.name || "Zehlendorf";
  const officeHours = (officeLocation?.openingHours || []).filter(
    (entry) => entry.days || entry.hours
  );
  const displayedOfficeHours =
    officeHours.length > 0 ? officeHours : DEFAULT_OFFICE_HOURS;

  const quickLinks = [
    { label: "Führerscheinklassen", href: "/fuehrerschein" },
    { label: "Express Ausbildung", href: "/express-ausbildung" },
    { label: "Fahrschule Zehlendorf", href: "/fahrschule-zehlendorf" },
    { label: "Anmeldung", href: "/anmeldung" },
    { label: "Über uns", href: "/ueber-uns" },
  ];

  const legalLinks = [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
    { label: "AGB", href: "/agb" },
    { label: "Cookie-Einstellungen", href: "/cookie-einstellungen" },
  ];

  return (
    <footer className="bg-rookie-dark text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <Image
                src="/Logo.jpg"
                alt="Fahrschule Rookie Logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
              <span className="text-xl font-bold font-display">
                Fahrschule <span className="text-rookie-orange">Rookie</span>
              </span>
            </Link>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Dein Express-Weg zum Führerschein! Modern und schnell in
              Berlin-Zehlendorf.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/fahrschule.rookieferienfahrschule"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-rookie-blue rounded-full flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/fahrschulerookie"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-rookie-blue rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Locations */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-4 text-rookie-orange">
              Standorte
            </h3>
            <div className="space-y-4">
              {locations.map((location) => {
                const displayNumber =
                  location.contact?.phone || location.contact?.whatsapp;
                const isWhatsApp =
                  !location.contact?.phone && location.contact?.whatsapp;

                return (
                  <div key={location.name} className="text-sm">
                    <p className="font-semibold text-white">{location.name}</p>
                    <p className="text-gray-400">{location.address.street}</p>
                    <p className="text-gray-400">
                      {location.address.postal} {location.address.city}
                    </p>
                    {displayNumber && (
                      <a
                        href={
                          isWhatsApp
                            ? `https://wa.me/${displayNumber.replace(/[^0-9]/g, "")}`
                            : `tel:${displayNumber.replace(/\s/g, "")}`
                        }
                        className="text-rookie-blue hover:text-rookie-orange transition-colors inline-flex items-center gap-1"
                        target={isWhatsApp ? "_blank" : undefined}
                        rel={isWhatsApp ? "noopener noreferrer" : undefined}
                      >
                        {isWhatsApp && (
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                          </svg>
                        )}
                        {displayNumber}
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-4 text-rookie-orange">
              Navigation
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors inline-flex items-center gap-2"
                  >
                    <span className="text-rookie-blue">›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours & Contact */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-4 text-rookie-orange">
              Büro {officeName}
            </h3>
            <div className="space-y-2 text-sm text-gray-400 mb-4">
              <p className="text-white font-semibold">Öffnungszeiten:</p>
              {displayedOfficeHours.map((entry, idx) => (
                <div key={idx} className="flex justify-between gap-4">
                  <span>{entry.days ? `${entry.days}:` : ""}</span>
                  <span className="text-white">{entry.hours}</span>
                </div>
              ))}
            </div>
            <a
              href="tel:03081560094"
              className="text-rookie-blue hover:text-rookie-orange transition-colors block mb-2 font-semibold"
            >
              030 8156094
            </a>
            <a
              href="mailto:fahrschule-rookie@berlin.de"
              className="text-rookie-blue hover:text-rookie-orange transition-colors block mb-4"
            >
              fahrschule-rookie@berlin.de
            </a>
            <Link
              href="/anmeldung"
              className="inline-flex items-center gap-2 bg-rookie-orange hover:bg-rookie-blue text-white font-semibold px-4 py-2 rounded-full text-sm transition-all duration-300"
            >
              Jetzt anmelden
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col items-center md:items-start gap-2">
              <p className="text-sm text-gray-400">
                © {currentYear} Fahrschule Rookie Berlin. Alle Rechte
                vorbehalten.
              </p>
              <p className="text-xs text-gray-500">
                Design & Entwicklung:{" "}
                <a
                  href="https://ktauchert.de"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rookie-orange hover:text-white transition-colors"
                >
                  ktauchert.de
                </a>
                {" | "}
                <a
                  href="https://github.com/ktauchert"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  GitHub
                </a>
                {" | "}
                <a
                  href="https://www.linkedin.com/in/ktauchert/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
