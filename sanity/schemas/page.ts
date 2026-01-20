import { defineType, defineField } from "sanity";

/**
 * Page Document Schema
 *
 * Main page document with Page Builder modules array.
 */
export const page = defineType({
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      description: "Internal title for this page",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "URL path for this page",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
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
          description: "Title for search engines (50-70 characters)",
          validation: (Rule) => Rule.max(70),
        },
        {
          name: "metaDescription",
          title: "Meta Description",
          type: "text",
          rows: 3,
          description: "Description for search engines (150-160 characters)",
          validation: (Rule) => Rule.max(160),
        },
        {
          name: "ogImage",
          title: "Open Graph Image",
          type: "image",
          description: "Image for social media sharing",
        },
      ],
    }),
    defineField({
      name: "modules",
      title: "Page Modules",
      type: "array",
      description: "Build your page with modules",
      of: [
        { type: "HeroCtaModule" },
        { type: "LicenseTeaserModule" },
        { type: "UspFeaturesModule" },
        { type: "ValuesModule" },
        { type: "PromoBoxModule" },
        { type: "LocationsModule" },
        { type: "ContactQuickInfoModule" },
        { type: "TextContentModule" },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      slug: "slug.current",
    },
    prepare({ title, slug }) {
      return {
        title,
        subtitle: slug ? `/${slug}` : "No slug",
      };
    },
  },
});
