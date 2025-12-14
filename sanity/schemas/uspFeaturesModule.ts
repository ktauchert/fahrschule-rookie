import { defineField, defineType } from "sanity";

/**
 * USP Features Module - Displays unique selling points in a grid
 * Highlights key features like automatic transmission, modern fleet, eco-friendly
 */
export const uspFeaturesModule = defineType({
  name: "UspFeaturesModule",
  title: "USP Features Modul",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Überschrift",
      type: "string",
      description: "Hauptüberschrift für den Features-Bereich",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subheadline",
      title: "Unterüberschrift",
      type: "text",
      rows: 2,
      description: "Optionale Beschreibung unter der Überschrift",
    }),
    defineField({
      name: "features",
      title: "Features",
      type: "array",
      description: "Liste der USPs/Features (max. 6 empfohlen)",
      validation: (Rule) => Rule.required().min(2).max(8),
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "icon",
              title: "Icon",
              type: "string",
              description:
                "Icon-Name (z.B. 'car', 'heart', 'leaf', 'clock', 'shield', 'star', 'zap')",
              options: {
                list: [
                  { title: "🚗 Auto", value: "car" },
                  { title: "❤️ Herz", value: "heart" },
                  { title: "🌱 Blatt (Umwelt)", value: "leaf" },
                  { title: "⚡ Blitz (Schnell)", value: "zap" },
                  { title: "🛡️ Schild (Sicherheit)", value: "shield" },
                  { title: "⭐ Stern", value: "star" },
                  { title: "🕐 Uhr (Zeit)", value: "clock" },
                  { title: "👥 Team", value: "users" },
                  { title: "📱 Smartphone", value: "smartphone" },
                  { title: "✓ Check", value: "check" },
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "title",
              title: "Titel",
              type: "string",
              validation: (Rule) => Rule.required().max(60),
            }),
            defineField({
              name: "description",
              title: "Beschreibung",
              type: "text",
              rows: 3,
              validation: (Rule) => Rule.required().max(200),
            }),
          ],
          preview: {
            select: {
              title: "title",
              icon: "icon",
            },
            prepare({ title, icon }) {
              return {
                title: title || "Unbenanntes Feature",
                subtitle: icon ? `Icon: ${icon}` : "Kein Icon",
              };
            },
          },
        },
      ],
    }),
    defineField({
      name: "backgroundColor",
      title: "Hintergrundfarbe",
      type: "string",
      description: "Wähle die Hintergrundfarbe für diesen Bereich",
      options: {
        list: [
          { title: "Weiß", value: "white" },
          { title: "Hellgrau", value: "gray" },
          { title: "Rookie Blue (hell)", value: "blue-light" },
        ],
      },
      initialValue: "gray",
    }),
  ],
  preview: {
    select: {
      headline: "headline",
      featureCount: "features.length",
    },
    prepare({ headline, featureCount }) {
      return {
        title: headline || "USP Features Modul",
        subtitle: `${featureCount || 0} Features`,
      };
    },
  },
});
