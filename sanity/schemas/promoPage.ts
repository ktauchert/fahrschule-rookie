import { defineType, defineField } from "sanity";

/**
 * Promo Page Document Schema
 *
 * Document for promotional pages (e.g., special offers, intensive courses).
 */
export const promoPage = defineType({
  name: "promoPage",
  title: "Promo Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Promo page title",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "URL path for this promo page",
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
    defineField({
      name: "modules",
      title: "Page Modules",
      type: "array",
      description: "Build your promo page with modules",
      of: [
        { type: "HeroCtaModule" },
        { type: "LicenseTeaserModule" },
        { type: "PromoBoxModule" },
        { type: "LocationsModule" },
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
        subtitle: slug ? `/aktionen/${slug}` : "No slug",
      };
    },
  },
});
