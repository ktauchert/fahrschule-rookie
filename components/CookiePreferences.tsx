"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { CookieConsentSettings } from "@/sanity/types/cookieConsent";
import {
  getCookiePreferences,
  saveConsent,
  resetConsent,
  type CookiePreferences,
} from "@/lib/cookieConsent";

interface CookiePreferencesProps {
  settings: CookieConsentSettings;
}

export function CookiePreferences({ settings }: CookiePreferencesProps) {
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
  });
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setPreferences(getCookiePreferences());
  }, []);

  const handleToggleAnalytics = () => {
    setPreferences((prev) => ({
      ...prev,
      analytics: !prev.analytics,
    }));
    setIsSaved(false);
  };

  const handleSave = () => {
    const status = preferences.analytics ? "accepted" : "rejected";
    saveConsent(status, preferences);
    setIsSaved(true);

    // Hide success message after 3 seconds
    setTimeout(() => {
      setIsSaved(false);
    }, 3000);
  };

  const handleReset = () => {
    resetConsent();
    setPreferences({ necessary: true, analytics: false });
    setIsSaved(false);

    // Reload page to show banner again
    setTimeout(() => {
      window.location.reload();
    }, 500);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
      <h2 className="text-2xl font-bold text-rookie-navy mb-6 font-poppins">
        {settings.title}
      </h2>

      <div className="space-y-6 mb-8">
        {/* Necessary Cookies */}
        <div className="border border-gray-200 rounded-lg p-5 bg-gray-50">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-rookie-navy mb-2">
                {settings.necessaryCookiesTitle}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {settings.necessaryCookiesDescription}
              </p>
            </div>
            <div className="ml-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 whitespace-nowrap">
                Immer aktiv
              </span>
            </div>
          </div>
        </div>

        {/* Analytics Cookies */}
        <div className="border border-gray-200 rounded-lg p-5 bg-gray-50">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-rookie-navy mb-2">
                {settings.analyticsCookiesTitle}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                {settings.analyticsCookiesDescription}
              </p>
              {settings.googleAnalyticsId && (
                <p className="text-xs text-gray-500">
                  <strong>Anbieter:</strong> Google Analytics (
                  {settings.googleAnalyticsId})
                </p>
              )}
            </div>
            <div className="ml-6">
              <button
                onClick={handleToggleAnalytics}
                role="switch"
                aria-checked={preferences.analytics}
                aria-label="Analyse Cookies aktivieren/deaktivieren"
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-rookie-orange focus:ring-offset-2 ${
                  preferences.analytics ? "bg-rookie-orange" : "bg-gray-300"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    preferences.analytics ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Legal Information */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-gray-700 leading-relaxed">
          <strong className="text-rookie-navy">Rechtliche Grundlage:</strong>{" "}
          Gemäß DSGVO Art. 6 Abs. 1 lit. a und TTDSG §25 verarbeiten wir Ihre
          Daten nur mit Ihrer Einwilligung. Sie können Ihre Einwilligung
          jederzeit mit Wirkung für die Zukunft widerrufen.
        </p>
      </div>

      {/* Success Message */}
      {isSaved && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 animate-slide-up">
          <p className="text-green-800 text-sm font-medium flex items-center">
            <svg
              className="w-5 h-5 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            Ihre Einstellungen wurden erfolgreich gespeichert.
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleSave}
          className="flex-1 px-6 py-3 text-base font-medium text-white bg-rookie-orange hover:bg-rookie-orange-dark rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rookie-orange"
        >
          {settings.savePreferencesButtonText}
        </button>
        <button
          onClick={handleReset}
          className="px-6 py-3 text-base font-medium text-gray-700 hover:text-rookie-navy border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
        >
          Einstellungen zurücksetzen
        </button>
      </div>

      {/* Privacy Policy Link */}
      {settings.privacyPolicyUrl && (
        <p className="text-sm text-gray-600 mt-6 text-center">
          {settings.privacyPolicyText ||
            "Weitere Informationen finden Sie in unserer"}{" "}
          <Link
            href={settings.privacyPolicyUrl}
            className="text-rookie-orange hover:text-rookie-orange-dark underline font-medium"
          >
            {settings.privacyPolicyLinkText || "Datenschutzerklärung"}
          </Link>
          .
        </p>
      )}
    </div>
  );
}
