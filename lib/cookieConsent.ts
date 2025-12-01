export type CookieConsentStatus = "accepted" | "rejected" | "pending";

export interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
}

const CONSENT_COOKIE_NAME = "rookie_cookie_consent";
const PREFERENCES_COOKIE_NAME = "rookie_cookie_preferences";

/**
 * Get the current cookie consent status
 */
export function getConsentStatus(): CookieConsentStatus {
  if (typeof window === "undefined") return "pending";

  const consent = localStorage.getItem(CONSENT_COOKIE_NAME);
  if (!consent) return "pending";

  return consent as CookieConsentStatus;
}

/**
 * Get the current cookie preferences
 */
export function getCookiePreferences(): CookiePreferences {
  if (typeof window === "undefined") {
    return { necessary: true, analytics: false };
  }

  const preferences = localStorage.getItem(PREFERENCES_COOKIE_NAME);
  if (!preferences) {
    return { necessary: true, analytics: false };
  }

  try {
    return JSON.parse(preferences);
  } catch {
    return { necessary: true, analytics: false };
  }
}

/**
 * Save cookie consent status and preferences
 */
export function saveConsent(
  status: CookieConsentStatus,
  preferences: CookiePreferences
): void {
  if (typeof window === "undefined") return;

  localStorage.setItem(CONSENT_COOKIE_NAME, status);
  localStorage.setItem(PREFERENCES_COOKIE_NAME, JSON.stringify(preferences));

  // Trigger custom event for listeners (e.g., Google Analytics)
  window.dispatchEvent(
    new CustomEvent("cookieConsentChange", {
      detail: { status, preferences },
    })
  );
}

/**
 * Accept all cookies
 */
export function acceptAllCookies(): void {
  saveConsent("accepted", { necessary: true, analytics: true });
}

/**
 * Accept only necessary cookies
 */
export function acceptNecessaryCookies(): void {
  saveConsent("rejected", { necessary: true, analytics: false });
}

/**
 * Reset cookie consent (for testing or privacy settings page)
 */
export function resetConsent(): void {
  if (typeof window === "undefined") return;

  localStorage.removeItem(CONSENT_COOKIE_NAME);
  localStorage.removeItem(PREFERENCES_COOKIE_NAME);

  window.dispatchEvent(
    new CustomEvent("cookieConsentChange", {
      detail: {
        status: "pending",
        preferences: { necessary: true, analytics: false },
      },
    })
  );
}

/**
 * Check if analytics cookies are allowed
 */
export function isAnalyticsAllowed(): boolean {
  const preferences = getCookiePreferences();
  return preferences.analytics;
}
