"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { CookieConsentSettings } from "@/sanity/types/cookieConsent";
import {
  getConsentStatus,
  acceptAllCookies,
  acceptNecessaryCookies,
  saveConsent,
  getCookiePreferences,
  type CookiePreferences,
} from "@/lib/cookieConsent";

interface CookieBannerProps {
  settings: CookieConsentSettings;
}

export function CookieBanner({ settings }: CookieBannerProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
  });

  // Sync with external system (localStorage) on mount
  useEffect(() => {
    const status = getConsentStatus();
    const currentPreferences = getCookiePreferences();

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsVisible(status === "pending");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPreferences(currentPreferences);
  }, []);

  const handleAcceptAll = () => {
    acceptAllCookies();
    setIsVisible(false);
  };

  const handleAcceptNecessary = () => {
    acceptNecessaryCookies();
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    const status = preferences.analytics ? "accepted" : "rejected";
    saveConsent(status, preferences);
    setIsVisible(false);
  };

  const toggleAnalytics = () => {
    setPreferences((prev) => ({
      ...prev,
      analytics: !prev.analytics,
    }));
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-[9998]" aria-hidden="true" />

      {/* Banner */}
      <div
        role="dialog"
        aria-labelledby="cookie-banner-title"
        aria-describedby="cookie-banner-description"
        className="fixed bottom-0 left-0 right-0 z-[9999] bg-white shadow-2xl border-t-4 border-rookie-orange animate-slide-up"
      >
        <div className="max-w-7xl mx-auto p-6 md:p-8">
          {/* Header */}
          <div className="mb-4">
            <h2
              id="cookie-banner-title"
              className="text-2xl font-bold text-rookie-navy mb-2 font-poppins"
            >
              {settings.bannerTitle}
            </h2>
            <p
              id="cookie-banner-description"
              className="text-gray-700 leading-relaxed"
            >
              {settings.bannerText}
            </p>
          </div>

          {/* Details Section */}
          {showDetails && (
            <div className="mb-6 space-y-4 border-t border-gray-200 pt-4">
              {/* Necessary Cookies */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-rookie-navy mb-1">
                      {settings.necessaryCookiesTitle}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {settings.necessaryCookiesDescription}
                    </p>
                  </div>
                  <div className="ml-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Immer aktiv
                    </span>
                  </div>
                </div>
              </div>

              {/* Analytics Cookies */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-rookie-navy mb-1">
                      {settings.analyticsCookiesTitle}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {settings.analyticsCookiesDescription}
                    </p>
                  </div>
                  <div className="ml-4">
                    <button
                      onClick={toggleAnalytics}
                      role="switch"
                      aria-checked={preferences.analytics}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-rookie-orange focus:ring-offset-2 ${
                        preferences.analytics
                          ? "bg-rookie-orange"
                          : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          preferences.analytics
                            ? "translate-x-5"
                            : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Privacy Policy Link */}
          {settings.privacyPolicyText && settings.privacyPolicyUrl && (
            <p className="text-sm text-gray-600 mb-4">
              {settings.privacyPolicyText}{" "}
              <Link
                href={settings.privacyPolicyUrl}
                className="text-rookie-orange hover:text-rookie-orange-dark underline font-medium"
              >
                {settings.privacyPolicyLinkText || "Datenschutzerklärung"}
              </Link>
              .
            </p>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Show/Hide Details Button */}
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="order-3 sm:order-1 px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-rookie-navy border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rookie-orange"
            >
              {showDetails
                ? settings.hideDetailsText || "Details ausblenden"
                : settings.showDetailsText || "Details anzeigen"}
            </button>

            {/* Only Necessary */}
            <button
              onClick={handleAcceptNecessary}
              className="order-2 sm:order-2 px-6 py-2.5 text-sm font-medium text-gray-700 hover:text-rookie-navy border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
            >
              {settings.acceptNecessaryButtonText}
            </button>

            {/* Save Preferences (shown when details are visible) */}
            {showDetails && (
              <button
                onClick={handleSavePreferences}
                className="order-1 sm:order-3 px-6 py-2.5 text-sm font-medium text-white bg-rookie-navy hover:bg-rookie-navy-dark rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rookie-navy"
              >
                {settings.savePreferencesButtonText}
              </button>
            )}

            {/* Accept All */}
            {!showDetails && (
              <button
                onClick={handleAcceptAll}
                className="order-1 sm:order-3 px-6 py-2.5 text-sm font-medium text-white bg-rookie-orange hover:bg-rookie-orange-dark rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rookie-orange"
              >
                {settings.acceptAllButtonText}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
