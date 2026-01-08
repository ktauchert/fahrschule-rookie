import { defineType, defineField } from "sanity";

/**
 * License Class Document Schema (Simplified)
 *
 * Structured document for driver's license classes (SEO silos).
 * Most content goes into the rich text description field.
 */
export const licenseClass = defineType({
  name: "licenseClass",
  title: "License Class",
  type: "document",
  fields: [
    // === Basic Information ===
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
      name: "category",
      title: "Category",
      type: "string",
      description: "License category for filtering",
      options: {
        list: [
          { title: "PKW", value: "pkw" },
          { title: "Motorrad", value: "motorrad" },
          { title: "Anhänger", value: "anhaenger" },
          { title: "Erweiterung", value: "erweiterung" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "availableAsExpress",
      title: "Available as Express Course",
      type: "boolean",
      description: "Can this license class be completed as Express Ausbildung?",
      initialValue: false,
    }),
    defineField({
      name: "showOnHomepage",
      title: "Show on Homepage",
      type: "boolean",
      description:
        "Display this license class on the homepage (max. 3 will be shown)",
      initialValue: false,
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description",
      type: "text",
      description: "Brief description for teaser cards (max 200 characters)",
      rows: 3,
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      description: "Emoji or icon character (e.g., 🚗, 🏍️)",
    }),
    defineField({
      name: "heroImage",
      title: "Hero Image",
      type: "image",
      description: "Hero section background image (16:9 recommended)",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Alternative text for accessibility",
        },
      ],
    }),

    // === Key Facts (for comparison & quick overview) ===
    defineField({
      name: "minAge",
      title: "Minimum Age",
      type: "number",
      description: "Minimum age for this license class (e.g., 17, 18, 24)",
    }),
    defineField({
      name: "theoryLessons",
      title: "Theory Lessons (Total)",
      type: "number",
      description: "Total number of theory lessons (Grundstoff + Zusatzstoff)",
    }),
    defineField({
      name: "specialDrives",
      title: "Special Drives (Total)",
      type: "number",
      description: "Total number of special drives (Sonderfahrten)",
    }),

    // === Main Content ===
    defineField({
      name: "description",
      title: "Detailed Description",
      type: "array",
      description:
        "Full description with all details (Ausbildung, Unterlagen, Hinweise, etc.)",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H2", value: "h2" },
            { title: "H3", value: "h3" },
            { title: "H4", value: "h4" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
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
                  },
                ],
              },
            ],
          },
        },
      ],
      validation: (Rule) => Rule.required(),
    }),

    // === SEO ===
    defineField({
      name: "seo",
      title: "SEO Settings",
      type: "object",
      fields: [
        {
          name: "metaTitle",
          title: "Meta Title",
          type: "string",
          description: "Titel für Suchmaschinen (50-70 Zeichen)",
          validation: (Rule) => Rule.max(70),
        },
        {
          name: "metaDescription",
          title: "Meta Description",
          type: "text",
          rows: 3,
          validation: (Rule) => Rule.max(160),
        },
        {
          name: "ogImage",
          title: "Open Graph Image",
          type: "image",
          description:
            "Spezifisches OG-Bild für diese Führerscheinklasse (1200x630px). Falls leer, wird das globale OG-Bild verwendet.",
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
