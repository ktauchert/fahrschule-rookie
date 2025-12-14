import { defineField, defineType } from "sanity";

// Express Variant Object
export default defineType({
  name: "expressVariant",
  title: "Express Variante",
  type: "object",
  fields: [
    defineField({
      name: "name",
      type: "string",
      title: "Name der Variante",
      description: 'z.B. "Express" oder "Express Urlaub/Ferien"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "duration",
      type: "string",
      title: "Ausbildungszeitraum",
      description: 'z.B. "bis maximal 4 Wochen" oder "bis maximal 3 Wochen"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tagline",
      type: "string",
      title: "Tagline / Slogan",
      description:
        'Kurzer Werbetext, z.B. "Intensives Ausbildungskonzept für eine schnelle und effektive Ausbildung!"',
    }),
    defineField({
      name: "icon",
      type: "string",
      title: "Icon (Emoji)",
      description: "z.B. ⚡, 🚀, 🏆",
    }),
    defineField({
      name: "features",
      type: "array",
      title: "Merkmale & Vorteile",
      description: "Aufzählung der Features dieser Variante",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "highlight",
      type: "boolean",
      title: 'Als "Beliebt" markieren?',
      description: "Diese Variante als empfohlen/beliebt hervorheben",
      initialValue: false,
    }),
    defineField({
      name: "additionalNote",
      type: "text",
      title: "Zusätzlicher Hinweis",
      description:
        'z.B. "Bitte beachten: Hierfür benötigen wir einen etwas längeren Vorlauf!"',
      rows: 2,
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "duration",
      icon: "icon",
    },
    prepare({ title, subtitle, icon }) {
      return {
        title: `${icon ? icon + " " : ""}${title}`,
        subtitle: subtitle,
      };
    },
  },
});
