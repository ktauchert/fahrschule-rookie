import { defineType, defineField } from "sanity";

/**
 * HeroCtaModule Schema
 *
 * Large hero section with headline, subheadline, CTA, and background image.
 */
export const heroCtaModule = defineType({
  name: "HeroCtaModule",
  title: "Hero CTA Module",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      description: "Main headline text",
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: "subheadline",
      title: "Subheadline",
      type: "text",
      description: "Supporting text below headline",
      rows: 3,
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: "ctaText",
      title: "CTA Button Text",
      type: "string",
      description: "Call-to-action button text",
      initialValue: "Jetzt starten",
    }),
    defineField({
      name: "ctaLink",
      title: "CTA Button Link",
      type: "string",
      description: "URL or path for the CTA button",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "backgroundImage",
      title: "Background Image",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative Text",
          description: "Important for SEO and accessibility",
          validation: (Rule) => Rule.required(),
        },
      ],
    }),
    defineField({
      name: "textTheme",
      title: "Text Theme",
      type: "string",
      description: "Choose text color based on background brightness",
      options: {
        list: [
          { title: "Light (white text for dark images)", value: "light" },
          { title: "Dark (dark text for bright images)", value: "dark" },
        ],
      },
      initialValue: "light",
    }),
  ],
  preview: {
    select: {
      title: "headline",
      subtitle: "subheadline",
      media: "backgroundImage",
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || "Hero CTA",
        subtitle: subtitle || "No subheadline",
        media,
      };
    },
  },
});
