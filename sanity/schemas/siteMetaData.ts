import { defineType } from "sanity";

export const siteMetadata = defineType({
  name: "siteMetadata",
  title: "Site Metadata",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "description",
      title: "Description",
      type: "text",
    },
    {
      name: "keywords",
      title: "Keywords",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
      description: "SEO keywords (enter as tags)",
    },
    {
      name: "robots",
      title: "Robots",
      type: "string",
      description: "e.g., index, follow",
    },
    {
      name: "ogImage",
      title: "Open Graph Image",
      type: "image",
      options: {
        hotspot: true,
      },
    },
    {
      name: "appleTouchIcon",
      title: "Apple Touch Icon",
      type: "image",
      options: {
        hotspot: true,
      },
    },
    {
      name: "social",
      title: "Social Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "platform",
              title: "Platform",
              type: "string",
            },
            {
              name: "url",
              title: "URL",
              type: "url",
            },
          ],
        },
      ],
    },
  ],
});
