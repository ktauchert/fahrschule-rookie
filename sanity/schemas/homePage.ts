import { defineType, defineField } from "sanity";

/**
 * Home Page Singleton Schema
 *
 * Singleton document for the homepage - only one instance allowed.
 * Uses the Page Builder pattern with modules array.
 * Independent from the 'page' document type to avoid slug conflicts.
 */
export const homePage = defineType({
  name: "homePage",
  title: "Homepage",
  type: "document",
  // Singleton: Only one document allowed
  __experimental_actions: [
    "update",
    "publish",
    /* 'create' and 'delete' are excluded */
  ],
  fields: [
    defineField({
      name: "title",
      title: "Titel (intern)",
      type: "string",
      description: "Interner Titel für die Homepage (nur im Studio sichtbar)",
      initialValue: "Homepage",
      readOnly: true,
    }),
    defineField({
      name: "seo",
      title: "SEO Einstellungen",
      type: "object",
      description: "Meta-Tags für Suchmaschinen",
      fields: [
        {
          name: "metaTitle",
          title: "Meta Title",
          type: "string",
          description: "Titel für Suchmaschinen (50-60 Zeichen)",
          validation: (Rule) => Rule.max(60),
        },
        {
          name: "metaDescription",
          title: "Meta Description",
          type: "text",
          rows: 3,
          description: "Beschreibung für Suchmaschinen (150-160 Zeichen)",
          validation: (Rule) => Rule.max(160),
        },
        {
          name: "ogImage",
          title: "Open Graph Bild",
          type: "image",
          description: "Bild für Social Media Sharing",
          options: {
            hotspot: true,
          },
        },
      ],
    }),
    defineField({
      name: "modules",
      title: "Seitenmodule",
      type: "array",
      description: "Baue die Homepage mit Modulen auf",
      validation: (Rule) => Rule.required().min(1),
      of: [
        { type: "HeroCtaModule" },
        { type: "LicenseTeaserModule" },
        { type: "UspFeaturesModule" },
        { type: "ValuesModule" },
        { type: "PromoBoxModule" },
        { type: "LocationsModule" },
        { type: "ContactQuickInfoModule" },
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Homepage",
        subtitle: "Die Startseite der Website",
      };
    },
  },
});
