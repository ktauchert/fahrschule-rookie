"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

interface ContactMethod {
  type: "phone" | "whatsapp" | "online" | "email";
  label: string;
  value: string;
  additionalInfo?: string;
  buttonText?: string;
}

interface ContactQuickInfoModuleProps {
  _key: string;
  _type: "ContactQuickInfoModule";
  headline: string;
  subheadline?: string;
  contactMethods: ContactMethod[];
  backgroundColor?: "blue" | "orange" | "dark";
  showOnlineBookingHighlight?: boolean;
}

const bgColorMap = {
  blue: "bg-gradient-to-br from-rookie-blue to-rookie-blue/90",
  orange: "bg-gradient-to-br from-rookie-orange to-rookie-orange/90",
  dark: "bg-gradient-to-br from-rookie-dark to-gray-800",
};

const typeIconMap = {
  phone: "📞",
  whatsapp: "📱",
  online: "💻",
  email: "📧",
};

function getContactLink(method: ContactMethod): string {
  switch (method.type) {
    case "phone":
      return `tel:${method.value.replace(/\s/g, "")}`;
    case "whatsapp":
      return `https://wa.me/${method.value.replace(/\s/g, "").replace(/^\+/, "")}`;
    case "email":
      return `mailto:${method.value}`;
    case "online":
      return method.value;
    default:
      return method.value;
  }
}

export function ContactQuickInfoModule({
  headline,
  subheadline,
  contactMethods,
  backgroundColor = "blue",
  showOnlineBookingHighlight = true,
}: ContactQuickInfoModuleProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Find online booking method if highlighting is enabled
  const onlineMethod = showOnlineBookingHighlight
    ? contactMethods.find((m) => m.type === "online")
    : null;
  const otherMethods = showOnlineBookingHighlight
    ? contactMethods.filter((m) => m.type !== "online")
    : contactMethods;

  return (
    <section
      ref={ref}
      className={`py-16 md:py-24 ${bgColorMap[backgroundColor]}`}
    >
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
          }
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={
            prefersReducedMotion ? { duration: 0 } : { duration: 0.6 }
          }
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            {headline}
          </h2>
          {subheadline && (
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
              {subheadline}
            </p>
          )}
        </motion.div>

        {/* Online Booking Highlight (if enabled) */}
        {onlineMethod && (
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
            className="mb-10"
          >
            <Link
              href={getContactLink(onlineMethod)}
              className="block bg-white text-rookie-dark rounded-2xl p-8 md:p-10 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-[1.02] group"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="text-5xl md:text-6xl">
                    {typeIconMap[onlineMethod.type]}
                  </div>
                  <div className="text-center md:text-left">
                    <div className="text-sm font-semibold text-rookie-orange uppercase tracking-wide mb-1">
                      {onlineMethod.label}
                    </div>
                    <div className="text-2xl md:text-3xl font-display font-bold text-rookie-dark">
                      Jetzt online anmelden
                    </div>
                    {onlineMethod.additionalInfo && (
                      <div className="text-gray-600 mt-2">
                        {onlineMethod.additionalInfo}
                      </div>
                    )}
                  </div>
                </div>
                <div className="bg-rookie-orange text-white px-8 py-4 rounded-full font-semibold text-lg group-hover:bg-rookie-orange/90 transition-colors duration-200 whitespace-nowrap">
                  {onlineMethod.buttonText || "Zur Anmeldung →"}
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Other Contact Methods Grid */}
        {otherMethods.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherMethods.map((method, index) => (
              <motion.a
                key={index}
                href={getContactLink(method)}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 30 }
                }
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.6,
                        delay: 0.3 + index * 0.1,
                      }
                }
                className="bg-white/10 backdrop-blur-sm text-white rounded-2xl p-6 md:p-8 hover:bg-white/20 transition-all duration-300 border border-white/20 hover:border-white/40 group"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{typeIconMap[method.type]}</div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white/80 uppercase tracking-wide mb-1">
                      {method.label}
                    </div>
                    <div className="text-xl font-bold mb-2 group-hover:text-white/90 transition-colors">
                      {method.value}
                    </div>
                    {method.additionalInfo && (
                      <div className="text-sm text-white/70 mb-3">
                        {method.additionalInfo}
                      </div>
                    )}
                    {method.buttonText && (
                      <div className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm font-semibold group-hover:bg-white/30 transition-colors">
                        {method.buttonText} →
                      </div>
                    )}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        )}

        {/* Note about appointment */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.6, delay: 0.6 }
          }
          className="text-center mt-10"
        >
          <p className="text-white/80 text-sm md:text-base">
            💡 Für einen persönlichen Besuch bitte vorher einen Termin
            vereinbaren
          </p>
        </motion.div>
      </div>
    </section>
  );
}
