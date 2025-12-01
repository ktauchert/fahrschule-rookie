import { defineType, defineField } from "sanity";

/**
 * LicenseTeaserModule Schema
 *
 * Grid display of license classes with references to licenseClass documents.
 */
export const licenseTeaserModule = defineType({
  name: "LicenseTeaserModule",
  title: "License Teaser Module",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      description: "Section headline",
      validation: (Rule) => Rule.max(100),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      description: "Supporting text below headline",
      rows: 3,
      validation: (Rule) => Rule.max(300),
    }),
    defineField({
      name: "classes",
      title: "License Classes",
      type: "array",
      description: "Select license classes to display",
      of: [
        {
          type: "reference",
          to: [{ type: "licenseClass" }],
        },
      ],
      validation: (Rule) => Rule.required().min(1).max(12),
    }),
  ],
  preview: {
    select: {
      title: "headline",
      classes: "classes",
    },
    prepare({ title, classes }) {
      const classCount = classes?.length || 0;
      return {
        title: title || "License Teaser",
        subtitle: `${classCount} ${classCount === 1 ? "class" : "classes"}`,
      };
    },
  },
});
