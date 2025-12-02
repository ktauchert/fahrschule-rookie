"use client";

import React from "react";
import { HeroCtaModule } from "./modules/HeroCtaModule";
import { LicenseTeaserModule } from "./modules/LicenseTeaserModule";
import { PromoBoxModule } from "./modules/PromoBoxModule";
import { LocationsModule } from "./modules/LocationsModule";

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
    hotspot?: any;
    crop?: any;
  };
};

type LicenseTeaserModuleType = BaseModule & {
  _type: "LicenseTeaserModule";
  headline?: string;
  description?: string;
  classes?: Array<{
    _id: string;
    _type: string;
    title: string;
    slug: string;
    shortDescription?: string;
    icon?: string;
    priceFrom?: number;
  }>;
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
    hotspot?: any;
    crop?: any;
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

type ModuleType =
  | HeroCtaModuleType
  | LicenseTeaserModuleType
  | PromoBoxModuleType
  | LocationsModuleType;

interface ModuleRendererProps {
  modules: ModuleType[];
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
  licenseClasses?: Array<{
    _id: string;
    _type: string;
    title: string;
    slug: string;
    shortDescription?: string;
    icon?: string;
    priceFrom?: number;
  }>;
}

/**
 * ModuleRenderer
 *
 * Dynamically maps and renders modules from Sanity Page Builder.
 * Each module type is matched to its corresponding React component.
 *
 * Optional props locations and licenseClasses are passed down to modules
 * that don't have their own data, allowing centralized data fetching.
 */
export function ModuleRenderer({
  modules,
  locations,
  licenseClasses,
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
            // Use module's own classes if available, otherwise use passed licenseClasses
            return (
              <LicenseTeaserModule
                key={module._key}
                {...module}
                classes={
                  module.classes && module.classes.length > 0
                    ? module.classes
                    : licenseClasses
                }
              />
            );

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

          default:
            console.warn(`Unknown module type: ${(module as any)._type}`);
            return null;
        }
      })}
    </>
  );
}
