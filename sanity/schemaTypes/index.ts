import { type SchemaTypeDefinition } from "sanity";
import { siteMetadata } from "../schemas/siteMetaData";
import cookieConsent from "../schemas/cookieConsent";

// Document types
import { page } from "../schemas/page";
import { licenseClass } from "../schemas/licenseClass";
import { promoPage } from "../schemas/promoPage";
import { location } from "../schemas/location";
import legalPage from "../schemas/legalPage";

// Module types
import { heroCtaModule } from "../schemas/heroCtaModule";
import { licenseTeaserModule } from "../schemas/licenseTeaserModule";
import { promoBoxModule } from "../schemas/promoBoxModule";
import { locationsModule } from "../schemas/locationsModule";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Singleton documents
    siteMetadata,
    cookieConsent,

    // Document types
    page,
    licenseClass,
    promoPage,
    location,
    legalPage,

    // Module types (objects)
    heroCtaModule,
    licenseTeaserModule,
    promoBoxModule,
    locationsModule,
  ],
};
