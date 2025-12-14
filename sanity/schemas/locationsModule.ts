import { defineType, defineField } from "sanity";

/**
 * LocationsModule Schema
 *
 * Module to display driving school locations on the page.
 */
export const locationsModule = defineType({
  name: "LocationsModule",
  title: "Locations Module",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      initialValue: "Unsere Standorte",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "locations",
      title: "Locations",
      type: "array",
      description: "Select locations to display",
      of: [
        {
          type: "reference",
          to: [{ type: "location" }],
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "showPickupPoints",
      title: "Pick-up-Punkte anzeigen",
      type: "boolean",
      description: "Zeige zusätzliche Pick-up-Punkte für Fahrstunden",
      initialValue: false,
    }),
    defineField({
      name: "pickupPointsHeadline",
      title: "Pick-up-Punkte Überschrift",
      type: "string",
      description: "Überschrift für Pick-up-Punkte Sektion",
      initialValue: "Flexible Pick-up-Punkte für Deine Fahrstunden",
      hidden: ({ parent }) => !parent?.showPickupPoints,
    }),
    defineField({
      name: "pickupPoints",
      title: "Pick-up-Punkte",
      type: "array",
      description: "Zusätzliche Treffpunkte für Fahrstunden",
      hidden: ({ parent }) => !parent?.showPickupPoints,
      of: [
        {
          type: "object",
          fields: [
            {
              name: "name",
              title: "Name",
              type: "string",
              description: "Z.B. 'Teltow/Kleinmachnow'",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "locations",
              title: "Treffpunkte",
              type: "array",
              description: "Liste der konkreten Treffpunkte in dieser Region",
              of: [
                {
                  type: "object",
                  fields: [
                    {
                      name: "point",
                      title: "Treffpunkt",
                      type: "string",
                      description: "Z.B. 'McDonald's' oder 'Rathausmarkt'",
                      validation: (Rule) => Rule.required(),
                    },
                    {
                      name: "address",
                      title: "Adresse (optional)",
                      type: "string",
                      description: "Genauere Adresse oder Hinweise",
                    },
                  ],
                  preview: {
                    select: {
                      title: "point",
                      subtitle: "address",
                    },
                  },
                },
              ],
              validation: (Rule) => Rule.required().min(1),
            },
            {
              name: "availableFrom",
              title: "Verfügbar ab",
              type: "string",
              description: "Z.B. 'November 2025'",
            },
          ],
          preview: {
            select: {
              title: "name",
              count: "locations.length",
              from: "availableFrom",
            },
            prepare({ title, count, from }) {
              return {
                title: title || "Unbenannte Region",
                subtitle: `${count || 0} Treffpunkte${from ? ` · ab ${from}` : ""}`,
              };
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "headline",
      locations: "locations",
    },
    prepare({ title, locations }) {
      const count = locations?.length || 0;
      return {
        title: title || "Locations Module",
        subtitle: `${count} ${count === 1 ? "location" : "locations"}`,
      };
    },
  },
});
