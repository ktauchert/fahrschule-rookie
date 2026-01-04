import { defineType } from "sanity";

/**
 * SEO Metadata Object
 *
 * Reusable SEO fields for all document types.
 * Can be included in any schema with: { type: 'seoMetadata' }
 *
 * Falls back to siteMetadata globals if fields are empty.
 */
export const seoMetadata = defineType({
  name: "seoMetadata",
  title: "SEO Metadaten",
  type: "object",
  description:
    "Suchmaschinen-Optimierung für diese Seite. Leer lassen für Standard-Werte.",
  fields: [
    {
      name: "metaTitle",
      title: "Meta Title",
      type: "string",
      description: "Titel in Google-Suchergebnissen (50-60 Zeichen optimal)",
      validation: (Rule) =>
        Rule.max(60).warning(
          "Für optimale Anzeige in Google unter 60 Zeichen bleiben"
        ),
    },
    {
      name: "metaDescription",
      title: "Meta Description",
      type: "text",
      rows: 3,
      description:
        "Beschreibung in Google-Suchergebnissen (150-160 Zeichen optimal)",
      validation: (Rule) =>
        Rule.max(160).warning(
          "Für optimale Anzeige in Google unter 160 Zeichen bleiben"
        ),
    },
    {
      name: "keywords",
      title: "Focus Keywords",
      type: "array",
      of: [{ type: "string" }],
      description:
        "Haupt-Keywords für diese Seite (optional, für interne SEO-Analyse)",
      options: {
        layout: "tags",
      },
    },
    {
      name: "ogImage",
      title: "Social Media Bild (OG Image)",
      type: "image",
      description:
        "Vorschaubild für Facebook, LinkedIn, etc. (1200×630px empfohlen)",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Bildbeschreibung für Barrierefreiheit",
        },
      ],
    },
    {
      name: "noIndex",
      title: "Von Suchmaschinen ausschließen",
      type: "boolean",
      description:
        "Wenn aktiv: Diese Seite wird NICHT in Google indexiert (z.B. für Danke-Seiten)",
      initialValue: false,
    },
  ],
  options: {
    collapsible: true,
    collapsed: false, // Standardmäßig ausgeklappt, da wichtig
  },
});
