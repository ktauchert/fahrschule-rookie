"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { isAnalyticsAllowed, getConsentStatus } from "@/lib/cookieConsent";

interface GoogleAnalyticsProps {
  measurementId: string;
}

export function GoogleAnalytics({ measurementId }: GoogleAnalyticsProps) {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    // Check initial consent status
    const checkConsent = () => {
      const status = getConsentStatus();
      const allowed = status === "accepted" && isAnalyticsAllowed();
      setShouldLoad(allowed);
    };

    checkConsent();

    // Listen for consent changes
    const handleConsentChange = (event: CustomEvent) => {
      const { status, preferences } = event.detail;
      const allowed = status === "accepted" && preferences.analytics;
      setShouldLoad(allowed);

      // If consent was granted, reload to initialize GA
      if (allowed && typeof window.gtag === "undefined") {
        window.location.reload();
      }

      // If consent was revoked, clear GA cookies
      if (!allowed && typeof window.gtag !== "undefined") {
        // Disable GA
        window.gtag("consent", "update", {
          analytics_storage: "denied",
        });

        // Clear GA cookies
        clearGACookies();
      }
    };

    window.addEventListener(
      "cookieConsentChange",
      handleConsentChange as EventListener
    );

    return () => {
      window.removeEventListener(
        "cookieConsentChange",
        handleConsentChange as EventListener
      );
    };
  }, []);

  // Don't render scripts if consent not given
  if (!shouldLoad || !measurementId) return null;

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            
            // Configure with anonymized IP and other privacy-friendly settings
            gtag('config', '${measurementId}', {
              page_path: window.location.pathname,
              anonymize_ip: true,
              allow_google_signals: false,
              allow_ad_personalization_signals: false
            });
          `,
        }}
      />
    </>
  );
}

/**
 * Clear Google Analytics cookies
 */
function clearGACookies() {
  const cookies = document.cookie.split(";");

  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i];
    const eqPos = cookie.indexOf("=");
    const name = eqPos > -1 ? cookie.substring(0, eqPos).trim() : cookie.trim();

    // Clear GA cookies
    if (name.startsWith("_ga") || name.startsWith("_gid")) {
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=.${window.location.hostname}`;
    }
  }
}

// Extend window type for gtag
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (
      command: string,
      targetId: string | Date,
      config?: Record<string, unknown>
    ) => void;
  }
}
