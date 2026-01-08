"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import Link from "next/link";
import type { SanityImageAssetDocument } from "next-sanity";

interface ValueItem {
  title: string;
  description: string;
}

interface ImageAsset {
  _type: "image";
  asset: { _ref: string; _type: string } | SanityImageAssetDocument;
  alt: string;
  hotspot?: unknown;
  crop?: unknown;
}

interface ValuesModuleProps {
  _key: string;
  _type: "ValuesModule";
  headline: string;
  leadText?: string;
  image?: ImageAsset;
  imagePosition?: "left" | "right";
  values: ValueItem[];
  ctaButton?: {
    text: string;
    link: string;
  };
}

export function ValuesModule({
  headline,
  leadText,
  image,
  imagePosition = "left",
  values,
  ctaButton,
}: ValuesModuleProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const imageUrl = image?.asset
    ? urlFor(image.asset).width(800).height(1000).url()
    : null;

  return (
    <section ref={ref} className="py-16 md:py-24 bg-white overflow-x-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
          }
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={
            prefersReducedMotion ? { duration: 0 } : { duration: 0.6 }
          }
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-rookie-dark mb-4">
            {headline}
          </h2>
          {leadText && (
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              {leadText}
            </p>
          )}
        </motion.div>

        {/* Content Grid */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
            imagePosition === "right" ? "lg:flex-row-reverse" : ""
          }`}
        >
          {/* Image Column */}
          {imageUrl && (
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: imagePosition === "left" ? -50 : 50 }
              }
              animate={
                isInView
                  ? { opacity: 1, x: 0 }
                  : prefersReducedMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: imagePosition === "left" ? -50 : 50 }
              }
              transition={
                prefersReducedMotion ? { duration: 0 } : { duration: 0.8 }
              }
              className={`relative ${imagePosition === "right" ? "lg:order-2" : ""}`}
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={imageUrl}
                  alt={image?.alt ?? ""}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Decorative Element */}
              <div className="absolute -z-10 top-8 left-8 w-full h-full bg-gradient-to-br from-rookie-blue/20 to-rookie-orange/20 rounded-3xl" />
            </motion.div>
          )}

          {/* Values Column */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: imagePosition === "left" ? 50 : -50 }
            }
            animate={
              isInView
                ? { opacity: 1, x: 0 }
                : prefersReducedMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: imagePosition === "left" ? 50 : -50 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.8, delay: 0.2 }
            }
            className={imagePosition === "right" ? "lg:order-1" : ""}
          >
            <div className="space-y-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 20 }
                  }
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.6, delay: 0.3 + index * 0.1 }
                  }
                  className="relative pl-8 border-l-4 border-rookie-blue"
                >
                  {/* Number Badge */}
                  <div className="absolute -left-[17px] top-0 w-8 h-8 bg-rookie-blue text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>

                  <h3 className="text-xl md:text-2xl font-display font-bold text-rookie-dark mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            {ctaButton?.text && ctaButton?.link && (
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.6, delay: 0.5 + values.length * 0.1 }
                }
                className="mt-10"
              >
                <Link
                  href={ctaButton.link}
                  className="inline-block bg-rookie-orange text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-rookie-orange/90 transition-colors duration-200 shadow-lg hover:shadow-xl"
                >
                  {ctaButton.text}
                </Link>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
