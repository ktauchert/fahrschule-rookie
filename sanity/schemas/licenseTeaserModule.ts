import { defineField, defineType } from "sanity";

/**
 * License Teaser Module - Displays license classes in a grid
 * References licenseClass documents and displays them as teasers
 */
export const licenseTeaserModule = defineType({
  name: "LicenseTeaserModule",
  title: "Führerscheinklassen Teaser Modul",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Überschrift",
      type: "string",
      description: "Hauptüberschrift für den Führerscheinklassen-Bereich",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Beschreibung",
      type: "text",
      rows: 2,
      description: "Optionale Beschreibung unter der Überschrift",
    }),
    defineField({
      name: "showAllClasses",
      title: "Alle Klassen anzeigen",
      type: "boolean",
      description:
        "Wenn aktiviert, werden alle Führerscheinklassen automatisch geladen. Wenn deaktiviert, können spezifische Klassen ausgewählt werden.",
      initialValue: true,
    }),
    defineField({
      name: "selectedClasses",
      title: "Ausgewählte Klassen",
      type: "array",
      description:
        "Wähle spezifische Führerscheinklassen aus (nur wenn 'Alle Klassen anzeigen' deaktiviert ist)",
      of: [
        {
          type: "reference",
          to: [{ type: "licenseClass" }],
        },
      ],
      hidden: ({ parent }) => parent?.showAllClasses === true,
    }),
    defineField({
      name: "showViewAllButton",
      title: "Alle anzeigen Button",
      type: "boolean",
      description: "Zeige einen Button zur Führerschein-Übersichtsseite",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      headline: "headline",
      showAllClasses: "showAllClasses",
      selectedCount: "selectedClasses.length",
    },
    prepare({ headline, showAllClasses, selectedCount }) {
      return {
        title: headline || "Führerscheinklassen Teaser",
        subtitle: showAllClasses
          ? "Zeigt alle Klassen"
          : `${selectedCount || 0} ausgewählte Klassen`,
      };
    },
  },
});
