"use client";

import React from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

interface LicenseClass {
  _id: string;
  _type: string;
  title: string;
  slug: string;
  shortDescription?: string;
  icon?: string;
  availableAsExpress?: boolean;
  priceFrom?: number;
}

interface LicenseTeaserModuleProps {
  _key: string;
  headline?: string;
  description?: string;
  classes?: LicenseClass[];
  showViewAllButton?: boolean;
}

/**
 * LicenseTeaserModule
 *
 * Displays a grid of license class teasers with links to individual pages.
 * Features staggered fade-in animations on scroll.
 */
export function LicenseTeaserModule({
  headline,
  description,
  classes = [],
  showViewAllButton = false,
}: LicenseTeaserModuleProps) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (classes.length === 0) {
    return null;
  }

  return (
    <section className="w-full py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          {headline && (
            <h2 className="text-3xl md:text-5xl font-bold text-rookie-dark mb-4">
              {headline}
            </h2>
          )}
          {description && (
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              {description}
            </p>
          )}
        </div>

        {/* License Class Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {classes.map((licenseClass, index) => (
            <motion.div
              key={licenseClass._id}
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
            >
              <Link
                href={`/fuehrerschein/${licenseClass.slug}`}
                className="block group h-full"
              >
                <div className="h-full bg-gray-50 rounded-xl p-6 border-2 border-transparent hover:border-rookie-blue transition-all duration-300 hover:shadow-xl relative">
                  {/* Express Badge */}
                  {licenseClass.availableAsExpress && (
                    <div className="absolute top-4 right-4 bg-rookie-orange text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                      auch Express
                    </div>
                  )}

                  {/* Icon */}
                  {licenseClass.icon && (
                    <div className="text-4xl mb-4 transition-transform duration-300 group-hover:scale-110">
                      {licenseClass.icon}
                    </div>
                  )}

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-rookie-dark mb-3 group-hover:text-rookie-blue transition-colors duration-300">
                    {licenseClass.title}
                  </h3>

                  {/* Description */}
                  {licenseClass.shortDescription && (
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {licenseClass.shortDescription}
                    </p>
                  )}

                  {/* Price */}
                  {licenseClass.priceFrom && (
                    <div className="text-rookie-blue font-semibold text-lg mb-4">
                      ab {licenseClass.priceFrom.toLocaleString("de-DE")} €
                    </div>
                  )}

                  {/* Arrow indicator */}
                  <div className="inline-flex items-center gap-2 text-rookie-blue font-medium transition-transform duration-300 group-hover:translate-x-2">
                    <span>Mehr erfahren</span>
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
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Button (only on homepage) */}
        {showViewAllButton && (
          <div className="text-center mt-12 md:mt-16">
            <Link
              href="/fuehrerschein"
              className="inline-flex items-center justify-center gap-3 bg-rookie-blue hover:bg-rookie-blue/90 text-white font-semibold text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Alle Führerscheinklassen anzeigen
              <svg
                className="w-5 h-5"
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
        )}
      </div>

      {/* Accessibility: reduced motion support */}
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
