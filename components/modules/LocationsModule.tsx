"use client";

import React from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { urlFor } from "@/sanity/lib/image";

interface Location {
  _id: string;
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
    days: string;
    hours: string;
  }>;
  image?: {
    asset?: { _ref: string; _type: string };
    alt?: string;
  };
  description?: string;
  googleMapsUrl?: string;
}

interface PickupPoint {
  name: string;
  locations: Array<{
    point: string;
    address?: string;
  }>;
  availableFrom?: string;
}

interface LocationsModuleProps {
  _key: string;
  headline?: string;
  description?: string;
  locations?: Location[];
  showPickupPoints?: boolean;
  pickupPointsHeadline?: string;
  pickupPoints?: PickupPoint[];
}

/**
 * LocationsModule
 *
 * Displays driving school locations in a grid with contact info and directions.
 */
export function LocationsModule({
  headline = "Unsere Standorte",
  description,
  locations = [],
  showPickupPoints = false,
  pickupPointsHeadline = "Flexible Pick-up-Punkte für Deine Fahrstunden",
  pickupPoints = [],
}: LocationsModuleProps) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTooltip, setActiveTooltip] = React.useState<string | null>(null);
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (locations.length === 0) {
    return null;
  }

  return (
    <section id="standorte" className="w-full py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          {headline && (
            <h2 className="text-3xl md:text-5xl font-bold font-display text-rookie-dark mb-4">
              {headline}
            </h2>
          )}
          {description && (
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              {description}
            </p>
          )}
        </div>

        {/* Locations Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {locations.map((location, index) => {
            const imageUrl = location.image?.asset
              ? urlFor(location.image).width(600).height(400).url()
              : null;

            const displayNumber =
              location.contact?.phone || location.contact?.whatsapp;
            const isWhatsApp =
              !location.contact?.phone && location.contact?.whatsapp;

            return (
              <motion.div
                key={location._id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 30 }
                }
                animate={
                  isInView
                    ? { opacity: 1, y: 0 }
                    : prefersReducedMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 30 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.5,
                        delay: index * 0.1,
                        ease: "easeOut",
                      }
                }
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Location Image */}
                {imageUrl && (
                  <div className="relative h-48 w-full">
                    <Image
                      src={imageUrl}
                      alt={location.image?.alt || location.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                )}

                <div className="p-6">
                  {/* Location Name */}
                  <h3 className="text-2xl font-bold font-display text-rookie-dark mb-3">
                    {location.name}
                  </h3>

                  {/* Address */}
                  <div className="mb-4 text-gray-600">
                    <div className="flex items-start gap-2">
                      <svg
                        className="w-5 h-5 text-rookie-blue mt-0.5 flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <div>
                        <p>{location.address.street}</p>
                        <p>
                          {location.address.postal} {location.address.city}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Contact */}
                  {displayNumber && (
                    <div className="mb-2">
                      <a
                        href={
                          isWhatsApp
                            ? `https://wa.me/${displayNumber.replace(/[^0-9]/g, "")}`
                            : `tel:${displayNumber.replace(/\s/g, "")}`
                        }
                        className="text-rookie-blue hover:text-rookie-orange transition-colors inline-flex items-center gap-2"
                        target={isWhatsApp ? "_blank" : undefined}
                        rel={isWhatsApp ? "noopener noreferrer" : undefined}
                      >
                        {isWhatsApp ? (
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                          </svg>
                        ) : (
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
                              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                            />
                          </svg>
                        )}
                        {displayNumber}
                      </a>
                    </div>
                  )}

                  {/* Opening Hours */}
                  {location.openingHours &&
                    location.openingHours.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <p className="text-sm font-semibold text-gray-700 mb-2">
                          Öffnungszeiten:
                        </p>
                        <div className="space-y-1 text-sm text-gray-600">
                          {location.openingHours.map((hours, idx) => (
                            <div key={idx} className="flex justify-between">
                              <span>{hours.days}</span>
                              <span className="font-medium text-gray-700">
                                {hours.hours}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  {/* Google Maps Link */}
                  {location.googleMapsUrl && (
                    <a
                      href={location.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-rookie-blue hover:text-rookie-orange font-medium transition-colors"
                    >
                      Route anzeigen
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
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Pick-up Points Section */}
        {showPickupPoints && pickupPoints && pickupPoints.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 pt-12 border-t-2 border-dashed border-gray-300"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold font-display text-rookie-dark mb-3">
                {pickupPointsHeadline}
              </h3>
              <p className="text-gray-600">
                Kürzere Anfahrt zu Deinen Fahrstunden
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {pickupPoints.map((region, index) => (
                <div
                  key={index}
                  className="relative bg-gradient-to-br from-rookie-blue/5 to-rookie-blue/10 rounded-xl p-6 border-2 border-dashed border-rookie-blue/30 hover:border-rookie-blue/50 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-lg font-bold text-rookie-dark">
                      {region.name}
                    </h4>
                    {region.availableFrom && (
                      <span className="text-xs bg-rookie-orange/10 text-rookie-orange px-2 py-1 rounded-full font-semibold">
                        ab {region.availableFrom}
                      </span>
                    )}
                  </div>

                  <ul className="space-y-2">
                    {region.locations.map((point, pointIdx) => (
                      <li
                        key={pointIdx}
                        className="relative group"
                        onMouseEnter={() =>
                          setActiveTooltip(`${index}-${pointIdx}`)
                        }
                        onMouseLeave={() => setActiveTooltip(null)}
                      >
                        <div className="flex items-center gap-2 text-gray-700">
                          <svg
                            className="w-4 h-4 text-rookie-blue flex-shrink-0"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          <span className="font-medium">{point.point}</span>
                          {point.address && (
                            <svg
                              className="w-4 h-4 text-gray-400 cursor-help"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                          )}
                        </div>

                        {/* Tooltip */}
                        {point.address &&
                          activeTooltip === `${index}-${pointIdx}` && (
                            <div className="absolute left-0 top-full mt-2 z-10 bg-white shadow-xl rounded-lg p-3 border border-gray-200 w-64 text-sm text-gray-600">
                              <div className="absolute -top-2 left-4 w-4 h-4 bg-white border-l border-t border-gray-200 transform rotate-45" />
                              {point.address}
                            </div>
                          )}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 pt-4 border-t border-dashed border-rookie-blue/20 text-xs text-gray-500 italic">
                    Nur für Fahrstunden · Keine Büroräume
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Accessibility */}
      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}
