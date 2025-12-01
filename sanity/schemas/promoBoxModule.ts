import { defineType, defineField } from "sanity";

/**
 * PromoBoxModule Schema
 *
 * Promotional box with dynamic linking to promoPage documents.
 */
export const promoBoxModule = defineType({
  name: "PromoBoxModule",
  title: "Promo Box Module",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      description: "Promo box headline",
      validation: (Rule) => Rule.required().max(80),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      description: "Promotional text",
      rows: 3,
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: "ctaText",
      title: "CTA Button Text",
      type: "string",
      description: "Call-to-action button text",
      initialValue: "Mehr erfahren",
    }),
    defineField({
      name: "targetPage",
      title: "Target Page",
      type: "reference",
      description: "Link to a promotion page",
      to: [{ type: "promoPage" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "accentColor",
      title: "Accent Color",
      type: "string",
      description: "Choose the accent color for the promo box",
      options: {
        list: [
          { title: "Orange (Default)", value: "rookie-orange" },
          { title: "Blue", value: "rookie-blue" },
        ],
        layout: "radio",
      },
      initialValue: "rookie-orange",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      description: "Optional promotional image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative Text",
          description: "Important for SEO and accessibility",
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "headline",
      subtitle: "description",
      media: "image",
      targetPage: "targetPage.title",
    },
    prepare({ title, subtitle, media, targetPage }) {
      return {
        title: title || "Promo Box",
        subtitle: targetPage ? `Links to: ${targetPage}` : subtitle,
        media,
      };
    },
  },
});
