import { defineField, defineType } from "sanity";

/**
 * Contact Quick Info Module - Compact contact information with CTAs
 * Displays phone, WhatsApp, online booking with modern design
 */
export const contactQuickInfoModule = defineType({
  name: "ContactQuickInfoModule",
  title: "Kontakt-Info Modul",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Überschrift",
      type: "string",
      description: "Hauptüberschrift (z.B. 'Bereit durchzustarten?')",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subheadline",
      title: "Unterüberschrift",
      type: "text",
      rows: 2,
      description: "Beschreibungstext unter der Überschrift",
    }),
    defineField({
      name: "contactMethods",
      title: "Kontaktmöglichkeiten",
      type: "array",
      description: "Liste der Kontaktmöglichkeiten (empfohlen: 3)",
      validation: (Rule) => Rule.required().min(1).max(4),
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "type",
              title: "Typ",
              type: "string",
              description: "Art der Kontaktmöglichkeit",
              options: {
                list: [
                  { title: "📞 Telefon", value: "phone" },
                  { title: "📱 WhatsApp", value: "whatsapp" },
                  { title: "💻 Online Anmeldung", value: "online" },
                  { title: "📧 E-Mail", value: "email" },
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              description: "Angezeigter Text (z.B. 'Telefonisch')",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "value",
              title: "Wert",
              type: "string",
              description: "Telefonnummer, WhatsApp, URL, E-Mail",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "additionalInfo",
              title: "Zusatzinfo",
              type: "string",
              description: "Z.B. Öffnungszeiten (Mo-Fr 15-18 Uhr)",
            }),
            defineField({
              name: "buttonText",
              title: "Button-Text",
              type: "string",
              description:
                "Text für den Button (z.B. 'Jetzt anrufen', 'Nachricht senden')",
            }),
          ],
          preview: {
            select: {
              type: "type",
              label: "label",
              value: "value",
            },
            prepare({ type, label, value }) {
              return {
                title: label || type || "Unbenannte Kontaktmöglichkeit",
                subtitle: value,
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
          { title: "Rookie Blue", value: "blue" },
          { title: "Rookie Orange", value: "orange" },
          { title: "Dunkel (Anthrazit)", value: "dark" },
        ],
      },
      initialValue: "blue",
    }),
    defineField({
      name: "showOnlineBookingHighlight",
      title: "Online-Buchung hervorheben",
      type: "boolean",
      description: "Online-Buchung als Haupt-CTA anzeigen?",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      headline: "headline",
      methodCount: "contactMethods.length",
    },
    prepare({ headline, methodCount }) {
      return {
        title: headline || "Kontakt-Info Modul",
        subtitle: `${methodCount || 0} Kontaktmöglichkeiten`,
      };
    },
  },
});
