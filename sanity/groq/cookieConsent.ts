import { groq } from "next-sanity";

export const GET_COOKIE_CONSENT_QUERY = groq`
  *[_type == "cookieConsent"][0] {
    _id,
    _type,
    title,
    googleAnalyticsId,
    bannerTitle,
    bannerText,
    necessaryCookiesTitle,
    necessaryCookiesDescription,
    analyticsCookiesTitle,
    analyticsCookiesDescription,
    privacyPolicyText,
    privacyPolicyLinkText,
    privacyPolicyUrl,
    acceptAllButtonText,
    acceptNecessaryButtonText,
    savePreferencesButtonText,
    showDetailsText,
    hideDetailsText
  }
`;
