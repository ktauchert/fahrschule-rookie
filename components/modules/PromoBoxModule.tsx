"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { urlFor } from "@/sanity/lib/image";

interface PromoBoxModuleProps {
  _key: string;
  headline?: string;
  description?: string;
  ctaText?: string;
  targetPage?: {
    _id: string;
    _type: string;
    title: string;
    slug: string;
  };
  accentColor?: string;
  image?: {
    asset?: { _ref: string; _type: string };
    alt?: string;
    hotspot?: unknown;
    crop?: unknown;
  };
}

/**
 * PromoBoxModule
 *
 * Displays a promotional box with dynamic linking to promo pages.
 * Features Framer Motion fade-in-up animation on scroll.
 * Uses Fahrschule Rookie brand colors (rookie-dark background, rookie-orange accents).
 */
export function PromoBoxModule({
  headline,
  description,
  ctaText = "Mehr erfahren",
  targetPage,
  accentColor = "rookie-orange",
  image,
}: PromoBoxModuleProps) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Build the dynamic link path
  const linkPath = targetPage?.slug ? `/aktionen/${targetPage.slug}` : "#";

  // Get image URL if available
  const imageUrl = image?.asset
    ? urlFor(image).width(800).height(600).url()
    : null;

  return (
    <motion.div
      ref={ref}
      initial={
        prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
      }
      animate={
        isInView
          ? { opacity: 1, y: 0 }
          : prefersReducedMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 40 }
      }
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.6, ease: "easeOut" }
      }
      className="w-full"
    >
      <Link
        href={linkPath}
        className="block group relative overflow-hidden rounded-2xl bg-rookie-dark shadow-lg hover:shadow-2xl transition-shadow duration-300"
      >
        {/* Image Section */}
        {imageUrl && (
          <div className="relative w-full h-64 overflow-hidden">
            <Image
              src={imageUrl}
              alt={image?.alt || headline || "Promotion"}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-rookie-dark via-rookie-dark/60 to-transparent" />
          </div>
        )}

        {/* Content Section */}
        <div className={`relative p-8 ${imageUrl ? "-mt-16" : ""}`}>
          {/* Accent bar */}
          <div
            className={`w-16 h-1 bg-${accentColor} mb-4 transition-all duration-300 group-hover:w-24`}
          />

          {/* Headline */}
          {headline && (
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 transition-colors duration-300 group-hover:text-rookie-orange">
              {headline}
            </h3>
          )}

          {/* Description */}
          {description && (
            <p className="text-gray-300 text-base md:text-lg mb-6 leading-relaxed">
              {description}
            </p>
          )}

          {/* CTA */}
          <div className="inline-flex items-center gap-2 text-rookie-orange font-semibold text-lg transition-transform duration-300 group-hover:translate-x-2">
            <span>{ctaText}</span>
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </div>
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
      </Link>
    </motion.div>
  );
}
