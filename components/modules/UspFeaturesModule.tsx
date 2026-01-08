"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface UspFeaturesModuleProps {
  _key: string;
  _type: "UspFeaturesModule";
  headline: string;
  subheadline?: string;
  features: Feature[];
  backgroundColor?: "white" | "gray" | "blue-light";
}

const iconMap: Record<string, string> = {
  car: "🚗",
  heart: "❤️",
  leaf: "🌱",
  zap: "⚡",
  shield: "🛡️",
  star: "⭐",
  clock: "🕐",
  users: "👥",
  smartphone: "📱",
  check: "✓",
};

const bgColorMap = {
  white: "bg-white",
  gray: "bg-gray-50",
  "blue-light": "bg-blue-50",
};

export function UspFeaturesModule({
  headline,
  subheadline,
  features,
  backgroundColor = "gray",
}: UspFeaturesModuleProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <section
      ref={ref}
      className={`py-16 md:py-24 ${bgColorMap[backgroundColor]}`}
    >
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
          {subheadline && (
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              {subheadline}
            </p>
          )}
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 30 }
              }
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.6, delay: index * 0.1 }
              }
              className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-rookie-blue to-rookie-blue/80 rounded-2xl flex items-center justify-center mb-5 text-3xl">
                {iconMap[feature.icon] || "✨"}
              </div>

              {/* Content */}
              <h3 className="text-xl font-display font-bold text-rookie-dark mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
