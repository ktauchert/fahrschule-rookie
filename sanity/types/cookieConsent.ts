export interface CookieConsentSettings {
  _id: string;
  _type: "cookieConsent";
  title: string;
  googleAnalyticsId?: string;
  bannerTitle: string;
  bannerText: string;
  necessaryCookiesTitle: string;
  necessaryCookiesDescription: string;
  analyticsCookiesTitle: string;
  analyticsCookiesDescription: string;
  privacyPolicyText?: string;
  privacyPolicyLinkText?: string;
  privacyPolicyUrl: string;
  acceptAllButtonText: string;
  acceptNecessaryButtonText: string;
  savePreferencesButtonText: string;
  showDetailsText?: string;
  hideDetailsText?: string;
}
