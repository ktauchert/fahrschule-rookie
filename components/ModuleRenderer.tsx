"use client";

import { HeroCtaModule } from "./modules/HeroCtaModule";
import { LicenseTeaserModule } from "./modules/LicenseTeaserModule";
import { UspFeaturesModule } from "./modules/UspFeaturesModule";
import { ValuesModule } from "./modules/ValuesModule";
import { PromoBoxModule } from "./modules/PromoBoxModule";
import { LocationsModule } from "./modules/LocationsModule";
import { ContactQuickInfoModule } from "./modules/ContactQuickInfoModule";
import { TextContentModule } from "./modules/TextContentModule";
import type { PortableTextBlock } from "sanity";

// Module type definitions
type BaseModule = {
  _type: string;
  _key: string;
};

type HeroCtaModuleType = BaseModule & {
  _type: "HeroCtaModule";
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundImage?: {
    asset?: { _ref: string; _type: string };
    alt?: string;
    hotspot?: unknown;
    crop?: unknown;
  };
};

type LicenseTeaserModuleType = BaseModule & {
  _type: "LicenseTeaserModule";
  headline: string;
  description?: string;
  showAllClasses?: boolean;
  selectedClasses?: Array<{
    _id: string;
    _type: string;
    title: string;
    slug: string;
    shortDescription?: string;
    icon?: string;
  }>;
  showViewAllButton?: boolean;
};

type PromoBoxModuleType = BaseModule & {
  _type: "PromoBoxModule";
  headline?: string;
  description?: string;
  ctaText?: string;
  targetPage?: {
    _id: string;
    _type: string;
    title: string;
    slug: string;
  };
  accentColor?: string;
  image?: {
    asset?: { _ref: string; _type: string };
    alt?: string;
    hotspot?: unknown;
    crop?: unknown;
  };
};

type LocationsModuleType = BaseModule & {
  _type: "LocationsModule";
  headline?: string;
  description?: string;
  locations?: Array<{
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
      email?: string;
    };
    openingHours?: Array<{
      days: string;
      hours: string;
    }>;
    image?: {
      asset?: { _ref: string; _type: string };
      alt?: string;
    };
    description?: string;
    googleMapsUrl?: string;
  }>;
};

type UspFeaturesModuleType = BaseModule & {
  _type: "UspFeaturesModule";
  headline: string;
  subheadline?: string;
  features: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  backgroundColor?: "white" | "gray" | "blue-light";
};

type ValuesModuleType = BaseModule & {
  _type: "ValuesModule";
  headline: string;
  leadText?: string;
  image?: {
    _type: "image";
    asset: { _ref: string; _type: string };
    alt: string;
    hotspot?: unknown;
    crop?: unknown;
  };
  imagePosition?: "left" | "right";
  values: Array<{
    title: string;
    description: string;
  }>;
  ctaButton?: {
    text: string;
    link: string;
  };
};

type ContactQuickInfoModuleType = BaseModule & {
  _type: "ContactQuickInfoModule";
  headline: string;
  subheadline?: string;
  contactMethods: Array<{
    type: "phone" | "whatsapp" | "online" | "email";
    label: string;
    value: string;
    additionalInfo?: string;
    buttonText?: string;
  }>;
  backgroundColor?: "blue" | "orange" | "dark";
  showOnlineBookingHighlight?: boolean;
};

type TextContentModuleType = BaseModule & {
  _type: "TextContentModule";
  headline?: string;
  headlineTag?: "h2" | "h3" | "h4";
  content: PortableTextBlock[];
  image?: {
    _type: "image";
    asset: { _ref: string; _type: string };
    alt: string;
    hotspot?: unknown;
    crop?: unknown;
  };
  imagePosition?: "left" | "right" | "below";
  backgroundColor?: "white" | "gray" | "blue-light";
  maxWidth?: "narrow" | "medium" | "wide";
};

type ModuleType =
  | HeroCtaModuleType
  | LicenseTeaserModuleType
  | PromoBoxModuleType
  | LocationsModuleType
  | UspFeaturesModuleType
  | ValuesModuleType
  | ContactQuickInfoModuleType
  | TextContentModuleType;
interface ModuleRendererProps {
  modules: ModuleType[];
  licenseClasses?: Array<{
    _id: string;
    _type: string;
    title: string;
    slug: string;
    shortDescription?: string;
    icon?: string;
    availableAsExpress?: boolean;
    priceFrom?: number;
  }>;
  locations?: Array<{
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
      asset?: { _ref: string; _type: string };
      alt?: string;
    };
    description?: string;
    googleMapsUrl?: string;
  }>;
}

/**
 * ModuleRenderer
 *
 * Dynamically maps and renders modules from Sanity Page Builder.
 * Each module type is matched to its corresponding React component.
 *
 * Optional prop locations is passed down to LocationsModule
 * when it doesn't have its own data, allowing centralized data fetching.
 */
export function ModuleRenderer({
  modules,
  licenseClasses,
  locations,
}: ModuleRendererProps) {
  if (!modules || modules.length === 0) {
    return null;
  }

  return (
    <>
      {modules.map((module) => {
        switch (module._type) {
          case "HeroCtaModule":
            return <HeroCtaModule key={module._key} {...module} />;

          case "LicenseTeaserModule":
            return (
              <LicenseTeaserModule
                key={module._key}
                _key={module._key}
                headline={module.headline}
                description={module.description}
                classes={
                  module.showAllClasses
                    ? licenseClasses
                    : module.selectedClasses
                }
                showViewAllButton={module.showViewAllButton}
              />
            );

          case "UspFeaturesModule":
            return <UspFeaturesModule key={module._key} {...module} />;

          case "ValuesModule":
            return <ValuesModule key={module._key} {...module} />;

          case "PromoBoxModule":
            return <PromoBoxModule key={module._key} {...module} />;

          case "LocationsModule":
            // Use module's own locations if available, otherwise use passed locations
            return (
              <LocationsModule
                key={module._key}
                {...module}
                locations={
                  module.locations && module.locations.length > 0
                    ? module.locations
                    : locations
                }
              />
            );

          case "ContactQuickInfoModule":
            return <ContactQuickInfoModule key={module._key} {...module} />;

          case "TextContentModule":
            return <TextContentModule key={module._key} {...module} />;

          default:
            console.warn(
              `Unknown module type: ${(module as BaseModule)._type}`,
            );
            return null;
        }
      })}
    </>
  );
}
