"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { PortableText } from "@portabletext/react";
import type { SanityImageAssetDocument } from "next-sanity";
import type { PortableTextBlock } from "sanity";

interface ImageAsset {
  _type: "image";
  asset: { _ref: string; _type: string } | SanityImageAssetDocument;
  alt: string;
  hotspot?: unknown;
  crop?: unknown;
}

interface TextContentModuleProps {
  _key: string;
  _type: "TextContentModule";
  headline?: string;
  headlineTag?: "h2" | "h3" | "h4";
  content: PortableTextBlock[];
  image?: ImageAsset;
  imagePosition?: "left" | "right" | "below";
  backgroundColor?: "white" | "gray" | "blue-light";
  maxWidth?: "narrow" | "medium" | "wide";
}

const bgColorMap = {
  white: "bg-white",
  gray: "bg-gray-50",
  "blue-light": "bg-blue-50",
};

const maxWidthMap = {
  narrow: "max-w-3xl",
  medium: "max-w-5xl",
  wide: "max-w-7xl",
};

const portableTextComponents = {
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="mb-4 text-gray-700 leading-relaxed text-base md:text-lg">
        {children}
      </p>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="text-2xl md:text-3xl font-display font-bold text-rookie-dark mt-8 mb-4">
        {children}
      </h3>
    ),
    h4: ({ children }: { children?: React.ReactNode }) => (
      <h4 className="text-xl md:text-2xl font-display font-semibold text-rookie-dark mt-6 mb-3">
        {children}
      </h4>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-4 border-rookie-blue pl-6 py-2 my-6 italic text-gray-600 bg-blue-50/50 rounded-r-lg">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <ul className="mb-6 space-y-2 list-disc list-inside text-gray-700 marker:text-rookie-blue">
        {children}
      </ul>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <ol className="mb-6 space-y-2 list-decimal list-inside text-gray-700 marker:text-rookie-blue">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <li className="text-base md:text-lg leading-relaxed">{children}</li>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <li className="text-base md:text-lg leading-relaxed">{children}</li>
    ),
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-semibold text-rookie-dark">{children}</strong>
    ),
    em: ({ children }: { children?: React.ReactNode }) => (
      <em className="italic">{children}</em>
    ),
  },
};

export function TextContentModule({
  headline,
  headlineTag = "h2",
  content,
  image,
  imagePosition = "right",
  backgroundColor = "white",
  maxWidth = "medium",
}: TextContentModuleProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const imageUrl = image?.asset
    ? urlFor(image.asset).width(800).height(600).url()
    : null;

  const HeadlineTag = headlineTag;

  // Determine layout based on image position
  const hasImageSideBySide = imageUrl && imagePosition !== "below";

  return (
    <section
      ref={ref}
      className={`py-12 md:py-20 ${bgColorMap[backgroundColor]}`}
    >
      <div
        className={`container mx-auto px-4 md:px-6 ${maxWidthMap[maxWidth]}`}
      >
        {/* Headline */}
        {headline && (
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 30 }
            }
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={
              prefersReducedMotion ? { duration: 0 } : { duration: 0.6 }
            }
            className="mb-8 md:mb-10"
          >
            <HeadlineTag className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-rookie-dark">
              {headline}
            </HeadlineTag>
          </motion.div>
        )}

        {/* Content Grid (text + image side by side on desktop) */}
        {hasImageSideBySide ? (
          <div
            className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start ${
              imagePosition === "left" ? "lg:grid-flow-dense" : ""
            }`}
          >
            {/* Text Column */}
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
                  : { duration: 0.6, delay: 0.2 }
              }
              className={imagePosition === "left" ? "lg:col-start-2" : ""}
            >
              <div className="prose prose-lg max-w-none">
                <PortableText
                  value={content}
                  components={portableTextComponents}
                />
              </div>
            </motion.div>

            {/* Image Column */}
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
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.6, delay: 0.3 }
              }
              className={`relative ${imagePosition === "left" ? "lg:col-start-1 lg:row-start-1" : ""}`}
            >
              <div className="relative w-full aspect-4/3 rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={imageUrl!}
                  alt={image?.alt || ""}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        ) : (
          // Text-only or image below layout
          <>
            {/* Text Content */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 30 }
              }
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.6, delay: 0.2 }
              }
            >
              <div className="prose prose-lg max-w-none">
                <PortableText
                  value={content}
                  components={portableTextComponents}
                />
              </div>
            </motion.div>

            {/* Image Below (if present) */}
            {imageUrl && imagePosition === "below" && (
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 30 }
                }
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.6, delay: 0.4 }
                }
                className="mt-10"
              >
                <div className="relative w-full aspect-video md:aspect-21/9 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={imageUrl}
                    alt={image?.alt || ""}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1200px"
                    className="object-cover"
                  />
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
