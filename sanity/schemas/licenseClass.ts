import { defineType, defineField } from "sanity";

/**
 * License Class Document Schema
 *
 * Structured document for driver's license classes (SEO silos).
 */
export const licenseClass = defineType({
  name: "licenseClass",
  title: "License Class",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: 'License class name (e.g., "Führerschein Klasse B")',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "position",
      title: "Display Position",
      type: "number",
      description: "Order in which this class appears (lower numbers first)",
      validation: (Rule) => Rule.required().min(0),
      initialValue: 0,
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "URL path for this license class",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description",
      type: "text",
      description: "Brief description for teaser cards",
      rows: 3,
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      description: "Emoji or icon character (e.g., 🚗)",
    }),
    defineField({
      name: "priceFrom",
      title: "Price From",
      type: "number",
      description: "Starting price in euros",
    }),
    defineField({
      name: "seo",
      title: "SEO Settings",
      type: "object",
      fields: [
        {
          name: "metaTitle",
          title: "Meta Title",
          type: "string",
          validation: (Rule) => Rule.max(60),
        },
        {
          name: "metaDescription",
          title: "Meta Description",
          type: "text",
          rows: 3,
          validation: (Rule) => Rule.max(160),
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      icon: "icon",
      slug: "slug.current",
    },
    prepare({ title, icon, slug }) {
      return {
        title: `${icon ? icon + " " : ""}${title}`,
        subtitle: slug ? `/fuehrerschein/${slug}` : "No slug",
      };
    },
  },
});
