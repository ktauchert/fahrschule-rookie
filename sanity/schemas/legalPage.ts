import { defineType } from "sanity";

export default defineType({
  name: "legalPage",
  title: "Legal Page",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "metaDescription",
      title: "Meta Description",
      type: "text",
      rows: 3,
      description:
        "SEO description for search engines (150-160 characters recommended)",
      validation: (Rule) => Rule.max(160),
    },
    {
      name: "content",
      title: "Content",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H2", value: "h2" },
            { title: "H3", value: "h3" },
            { title: "H4", value: "h4" },
            { title: "Quote", value: "blockquote" },
          ],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
              { title: "Underline", value: "underline" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    title: "URL",
                    validation: (Rule) =>
                      Rule.uri({
                        scheme: ["http", "https", "mailto", "tel"],
                      }),
                  },
                  {
                    name: "openInNewTab",
                    type: "boolean",
                    title: "Open in new tab",
                    initialValue: false,
                  },
                ],
              },
            ],
          },
        },
        {
          type: "object",
          name: "htmlBlock",
          title: "HTML Block",
          fields: [
            {
              name: "html",
              title: "HTML Content",
              type: "text",
              rows: 10,
              description:
                "Raw HTML content - will be rendered directly in the frontend",
            },
          ],
          preview: {
            select: {
              html: "html",
            },
            prepare({ html }) {
              return {
                title: "HTML Block",
                subtitle: html?.substring(0, 60) + "...",
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required(),
    },
    {
      name: "lastUpdated",
      title: "Last Updated",
      type: "datetime",
      description: "When this legal document was last updated",
      initialValue: () => new Date().toISOString(),
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "slug.current",
    },
  },
});
