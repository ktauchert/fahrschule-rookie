"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { urlFor } from "@/sanity/lib/image";

interface HeroCtaModuleProps {
  _key: string;
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundImage?: {
    asset?: { _ref: string; _type: string };
    alt?: string;
    hotspot?: unknown;
    crop?: unknown;
  };
  textTheme?: "light" | "dark";
}

/**
 * HeroCtaModule
 *
 * Large hero section with headline, subheadline, CTA button, and background image.
 * Uses Fahrschule Rookie brand colors for the CTA.
 */
export function HeroCtaModule({
  headline,
  subheadline,
  ctaText = "Jetzt starten",
  ctaLink = "#",
  backgroundImage,
  textTheme = "light",
}: HeroCtaModuleProps) {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const imageUrl = backgroundImage?.asset
    ? urlFor(backgroundImage).width(1920).height(1080).quality(85).url()
    : null;

  // Theme-based styling
  const isDarkText = textTheme === "dark";
  const headlineColor = isDarkText ? "text-rookie-dark" : "text-white";
  const subheadlineColor = isDarkText ? "text-gray-700" : "text-gray-200";
  const overlayClass = isDarkText ? "bg-white/20" : "bg-black/40";

  return (
    <section className="relative w-full min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      {imageUrl && (
        <div className="absolute inset-0 z-0">
          <Image
            src={imageUrl}
            alt={backgroundImage?.alt || "Hero background"}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          {/* Overlay for better text readability */}
          <div className={`absolute inset-0 ${overlayClass}`} />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.8, ease: "easeOut" }
          }
        >
          {/* Headline */}
          {headline && (
            <h1
              className={`text-4xl md:text-6xl lg:text-7xl font-bold ${headlineColor} mb-6 leading-tight drop-shadow-lg`}
            >
              {headline}
            </h1>
          )}

          {/* Subheadline */}
          {subheadline && (
            <p
              className={`text-xl md:text-2xl ${subheadlineColor} mb-10 max-w-3xl mx-auto leading-relaxed drop-shadow-md`}
            >
              {subheadline}
            </p>
          )}

          {/* CTA Button */}
          <Link
            href={ctaLink}
            className="inline-flex items-center gap-3 bg-rookie-blue hover:bg-rookie-orange text-white font-semibold text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            {ctaText}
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
        </motion.div>
      </div>
    </section>
  );
}
