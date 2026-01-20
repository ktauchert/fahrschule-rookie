import { type SchemaTypeDefinition } from "sanity";
import { siteMetadata } from "../schemas/siteMetaData";
import cookieConsent from "../schemas/cookieConsent";

// Document types
import { homePage } from "../schemas/homePage";
import { page } from "../schemas/page";
import { licenseClass } from "../schemas/licenseClass";
import { promoPage } from "../schemas/promoPage";
import { location } from "../schemas/location";
import legalPage from "../schemas/legalPage";
import expressCoursePage from "../schemas/expressCoursePage";

// Object types
import { seoMetadata } from "../schemas/objects/seoMetadata";

// Module types
import { heroCtaModule } from "../schemas/heroCtaModule";
import { licenseTeaserModule } from "../schemas/licenseTeaserModule";
import { promoBoxModule } from "../schemas/promoBoxModule";
import { locationsModule } from "../schemas/locationsModule";
import { uspFeaturesModule } from "../schemas/uspFeaturesModule";
import { valuesModule } from "../schemas/valuesModule";
import { contactQuickInfoModule } from "../schemas/contactQuickInfoModule";
import { textContentModule } from "../schemas/textContentModule";
import expressVariant from "../schemas/expressVariant";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Singleton documents
    siteMetadata,
    cookieConsent,
    homePage,
    expressCoursePage,

    // Document types
    page,
    licenseClass,
    promoPage,
    location,
    legalPage,

    // Object types (reusable)
    seoMetadata,

    // Module types (objects)
    heroCtaModule,
    licenseTeaserModule,
    promoBoxModule,
    locationsModule,
    uspFeaturesModule,
    valuesModule,
    contactQuickInfoModule,
    textContentModule,
    expressVariant,
  ],
};
