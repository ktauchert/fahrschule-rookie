"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Header Component
 *
 * Navigation header for Fahrschule Rookie with logo, menu, and CTA.
 * Responsive mobile menu with burger icon.
 */
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);

  // Focus trap: Close menu on Escape key
  React.useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
        buttonRef.current?.focus();
      }
    };

    if (isMenuOpen) {
      document.addEventListener("keydown", handleEscape);
      // Focus first menu item when opened
      const firstLink = menuRef.current?.querySelector("a");
      firstLink?.focus();
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  const navItems = [
    { label: "Führerscheinklassen", href: "/fuehrerschein" },
    { label: "Express Ausbildung", href: "/express-ausbildung" },
    // { label: "Standorte", href: "#standorte" },
    { label: "Über uns", href: "/ueber-uns" },
    // { label: "Kontakt", href: "/kontakt" },
  ];

  return (
    <>
      {/* Skip to main content link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-rookie-orange focus:text-white focus:rounded-lg focus:shadow-lg focus:font-semibold"
      >
        Zum Hauptinhalt springen
      </a>
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm shadow-sm">
        <nav className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 text-2xl font-bold text-rookie-dark hover:text-rookie-blue transition-colors"
            >
              <Image
                src="/Logo.jpg"
                alt="Fahrschule Rookie Logo"
                width={50}
                height={50}
                className="h-12 w-12 rounded-full object-cover"
                priority
              />
              <span className="font-display">
                Fahrschule <span className="text-rookie-orange">Rookie</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-gray-700 hover:text-rookie-blue font-medium transition-colors relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rookie-blue transition-all group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* CTA Button - Desktop */}
            <Link
              href="/anmeldung"
              className="hidden lg:inline-flex items-center gap-2 bg-rookie-orange hover:bg-rookie-blue text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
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

            {/* Mobile Menu Button */}
            <button
              ref={buttonRef}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-rookie-blue transition-colors"
              aria-label="Menü öffnen"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                ref={menuRef}
                id="mobile-menu"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden overflow-hidden"
              >
                <div className="py-4 space-y-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="block text-gray-700 hover:text-rookie-blue font-medium py-2 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/anmeldung"
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full text-center bg-rookie-orange hover:bg-rookie-blue text-white font-semibold px-6 py-3 rounded-full transition-all duration-300"
                  >
                    Jetzt anmelden
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>
    </>
  );
}
