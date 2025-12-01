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
