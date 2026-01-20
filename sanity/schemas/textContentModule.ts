import { defineType, defineField } from "sanity";

/**
 * Text Content Module Schema
 *
 * Flexible text module with optional image for content-heavy sections.
 * Supports rich text content with headings, paragraphs, and lists.
 */
export const textContentModule = defineType({
  name: "TextContentModule",
  title: "Text Content Module",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      description: "Main heading for this text section",
    }),
    defineField({
      name: "headlineTag",
      title: "Headline Tag",
      type: "string",
      description: "HTML heading level for SEO",
      options: {
        list: [
          { title: "H2", value: "h2" },
          { title: "H3", value: "h3" },
          { title: "H4", value: "h4" },
        ],
      },
      initialValue: "h2",
    }),
    defineField({
      name: "content",
      title: "Content",
      type: "array",
      description: "Rich text content",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H3", value: "h3" },
            { title: "H4", value: "h4" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet List", value: "bullet" },
            { title: "Numbered List", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
            ],
          },
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      description: "Optional image for this section",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Describe the image for accessibility",
        },
      ],
    }),
    defineField({
      name: "imagePosition",
      title: "Image Position",
      type: "string",
      description: "Where to place the image (mobile: always below text)",
      options: {
        list: [
          { title: "Left", value: "left" },
          { title: "Right", value: "right" },
          { title: "Below Text", value: "below" },
        ],
      },
      initialValue: "right",
      hidden: ({ parent }) => !parent?.image,
    }),
    defineField({
      name: "backgroundColor",
      title: "Background Color",
      type: "string",
      description: "Background color for this section",
      options: {
        list: [
          { title: "White", value: "white" },
          { title: "Light Gray", value: "gray" },
          { title: "Light Blue", value: "blue-light" },
        ],
      },
      initialValue: "white",
    }),
    defineField({
      name: "maxWidth",
      title: "Content Width",
      type: "string",
      description: "Maximum width of the content container",
      options: {
        list: [
          { title: "Narrow (prose)", value: "narrow" },
          { title: "Medium", value: "medium" },
          { title: "Wide", value: "wide" },
        ],
      },
      initialValue: "medium",
    }),
  ],
  preview: {
    select: {
      title: "headline",
      hasImage: "image.asset",
    },
    prepare({ title, hasImage }) {
      return {
        title: title || "Text Content",
        subtitle: hasImage ? "With image" : "Text only",
      };
    },
  },
});
