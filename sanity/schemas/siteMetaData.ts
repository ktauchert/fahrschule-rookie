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
      validation: (Rule) => Rule.required(),
    },
    {
      name: "siteName",
      title: "Site Name",
      type: "string",
      description: "Name der Website (z.B. 'Fahrschule Rookie')",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "canonicalUrl",
      title: "Canonical URL",
      type: "url",
      description:
        "Haupt-URL der Website (z.B. 'https://fahrschule-rookie.de')",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      validation: (Rule) => Rule.required().max(160),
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
      description:
        "Empfohlen: 1200x630px für optimale Social Media Darstellung",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Beschreibung des Bildes für Barrierefreiheit",
        },
      ],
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
