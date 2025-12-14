/**
 * TypeScript types for Sanity Page Builder modules
 */

export interface HeroCtaModule {
  _type: "HeroCtaModule";
  _key: string;
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundImage?: SanityImage;
}

export interface PromoBoxModule {
  _type: "PromoBoxModule";
  _key: string;
  headline?: string;
  description?: string;
  ctaText?: string;
  targetPage?: {
    _id: string;
    _type: string;
    title: string;
    slug: string;
  };
  accentColor?: "rookie-orange" | "rookie-blue";
  image?: SanityImage;
}

export interface LicenseClass {
  _id: string;
  _type: "licenseClass";
  title: string;
  slug: string;
  shortDescription?: string;
  icon?: string;
  availableAsExpress?: boolean;
  priceFrom?: number;
}
export interface LocationTeaser {
  _id: string;
  name: string;
  slug: string;
  address: {
    street: string;
    postal: string;
    city: string;
  };
  contact?: {
    phone?: string;
    whatsapp?: string;
    email?: string;
  };
  openingHours?: Array<{
    days: string;
    hours: string;
  }>;
  image?: {
    asset: {
      _ref: string;
      _type: string;
    };
    alt?: string;
  };
  description?: string;
}
export interface SanityImage {
  asset?: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

export interface PageData {
  _id: string;
  _type: "page";
  title: string;
  slug: {
    current: string;
  };
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    ogImage?: SanityImage;
  };
  modules?: Array<HeroCtaModule | PromoBoxModule>;
}

export type PageModule = HeroCtaModule | PromoBoxModule;
