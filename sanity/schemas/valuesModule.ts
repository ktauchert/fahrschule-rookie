import { defineField, defineType } from "sanity";

/**
 * Values Module - Displays company values and why-us reasons
 * Two-column layout with image and text
 */
export const valuesModule = defineType({
  name: "ValuesModule",
  title: "Werte/Warum-Wir Modul",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Überschrift",
      type: "string",
      description: "Hauptüberschrift (z.B. 'Warum Fahrschule Rookie?')",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "leadText",
      title: "Einleitungstext",
      type: "text",
      rows: 3,
      description: "Kurzer Einleitungstext vor den Werten",
    }),
    defineField({
      name: "image",
      title: "Bild",
      type: "image",
      description: "Bild für den visuellen Teil (z.B. Fahrlehrer mit Schüler)",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alt-Text",
          type: "string",
          description: "Beschreibung des Bildes für Barrierefreiheit",
          validation: (Rule) => Rule.required(),
        },
      ],
    }),
    defineField({
      name: "imagePosition",
      title: "Bild-Position",
      type: "string",
      description: "Wo soll das Bild angezeigt werden?",
      options: {
        list: [
          { title: "Links", value: "left" },
          { title: "Rechts", value: "right" },
        ],
      },
      initialValue: "left",
    }),
    defineField({
      name: "values",
      title: "Werte/Gründe",
      type: "array",
      description: "Liste der Werte oder Gründe (3-5 empfohlen)",
      validation: (Rule) => Rule.required().min(2).max(6),
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Titel",
              type: "string",
              validation: (Rule) => Rule.required().max(80),
            }),
            defineField({
              name: "description",
              title: "Beschreibung",
              type: "text",
              rows: 4,
              validation: (Rule) => Rule.required().max(300),
            }),
          ],
          preview: {
            select: {
              title: "title",
            },
            prepare({ title }) {
              return {
                title: title || "Unbenannter Wert",
              };
            },
          },
        },
      ],
    }),
    defineField({
      name: "ctaButton",
      title: "Call-to-Action Button",
      type: "object",
      description: "Optionaler CTA-Button am Ende",
      fields: [
        {
          name: "text",
          title: "Button-Text",
          type: "string",
        },
        {
          name: "link",
          title: "Link",
          type: "string",
          description: "Interner Pfad (z.B. /anmeldung) oder externe URL",
        },
      ],
    }),
  ],
  preview: {
    select: {
      headline: "headline",
      valueCount: "values.length",
    },
    prepare({ headline, valueCount }) {
      return {
        title: headline || "Werte Modul",
        subtitle: `${valueCount || 0} Werte`,
      };
    },
  },
});
