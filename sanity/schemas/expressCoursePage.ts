// Express Course Page Schema

import { defineField, defineType } from "sanity";

export default defineType({
  name: "expressCoursePage",
  title: "Express Ausbildung Seite (Singleton)",
  type: "document",
  fields: [
    // === Basic Info ===
    defineField({
      name: "title",
      title: "Seiten Titel",
      type: "string",
      description: "Titel für SEO und Browser-Tab",
      initialValue: "Express Ausbildung - Führerschein in 3 Wochen",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (URL Pfad)",
      type: "slug",
      description: "URL-Pfad für diese Seite",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    // === Hero Module ===
    defineField({
      name: "heroModule",
      title: "Hero Section",
      type: "object",
      description: "Hero-Bereich am Seitenanfang",
      fields: [
        {
          name: "headline",
          type: "string",
          title: "Überschrift (H1)",
          description: 'z.B. "Dein Führerschein in 3 Wochen. Garantiert."',
          validation: (Rule) => Rule.required(),
        },
        {
          name: "subheadline",
          type: "text",
          title: "Unterüberschrift",
          description: "Kurzer Beschreibungstext",
          rows: 2,
        },
        {
          name: "ctaText",
          type: "string",
          title: "CTA Button Text",
          description: 'z.B. "Jetzt anmelden" oder "Mehr erfahren"',
          initialValue: "Jetzt anmelden",
        },
        {
          name: "backgroundImage",
          type: "image",
          title: "Hintergrundbild",
          description: "Hero-Hintergrundbild (16:9 empfohlen)",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              type: "string",
              title: "Alt Text",
            },
          ],
        },
      ],
    }),

    // === Intro Text ===
    defineField({
      name: "introText",
      title: "Einleitungstext",
      type: "array",
      description: "Text-Block nach Hero vor den Varianten",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H2", value: "h2" },
            { title: "H3", value: "h3" },
          ],
          lists: [{ title: "Bullet", value: "bullet" }],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
            ],
          },
        },
      ],
    }),

    // === Varianten ===
    defineField({
      name: "variantsHeadline",
      title: "Varianten-Sektion Überschrift",
      type: "string",
      description: "Überschrift über den Varianten-Boxen",
      initialValue: "Wähle deinen Express-Weg",
    }),
    defineField({
      name: "variants",
      title: "Ausbildungsvarianten",
      type: "array",
      description:
        "Die verschiedenen Express-Varianten (Express 4 Wochen, Express Urlaub 3 Wochen, etc.)",
      of: [{ type: "expressVariant" }],
      validation: (Rule) => Rule.required().min(1).max(3),
    }),

    // === Weitere Infos ===
    defineField({
      name: "additionalContent",
      title: "Zusätzliche Informationen",
      type: "array",
      description: "Weitere Inhalte nach den Varianten (FAQ, Details, etc.)",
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
    }),

    // === Kontakt Info ===
    defineField({
      name: "contactSection",
      title: "Kontakt-Sektion",
      type: "object",
      description: "Kontaktinformationen am Ende der Seite",
      fields: [
        {
          name: "headline",
          type: "string",
          title: "Überschrift",
          initialValue: "Fragen? Wir beraten dich gerne!",
        },
        {
          name: "phone",
          type: "string",
          title: "Telefonnummer",
          description: "z.B. 030 8156094",
        },
        {
          name: "whatsapp",
          type: "string",
          title: "WhatsApp Nummer",
          description: "z.B. 0173 8758012",
        },
        {
          name: "email",
          type: "string",
          title: "E-Mail Adresse",
          description: "z.B. fahrschule-rookie@berlin.de",
        },
        {
          name: "note",
          type: "text",
          title: "Zusätzlicher Hinweis",
          rows: 2,
        },
      ],
    }),

    // === SEO ===
    defineField({
      name: "seo",
      title: "SEO Einstellungen",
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
            "Spezifisches OG-Bild für die Express-Seite (1200x630px). Falls leer, wird das globale OG-Bild verwendet.",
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
      slug: "slug.current",
    },
    prepare({ title, slug }) {
      return {
        title: title,
        subtitle: slug ? `/${slug}` : "Kein Slug",
      };
    },
  },
});
