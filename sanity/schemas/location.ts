import { defineType, defineField } from "sanity";

/**
 * Location Document Schema
 *
 * Physical locations of the driving school.
 */
export const location = defineType({
  name: "location",
  title: "Location",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Location Name",
      type: "string",
      description: 'Name of the location (e.g., "Zehlendorf")',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "position",
      title: "Display Position",
      type: "number",
      description: "Order in which this location appears (lower numbers first)",
      validation: (Rule) => Rule.required().min(0),
      initialValue: 0,
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "address",
      title: "Address",
      type: "object",
      fields: [
        {
          name: "street",
          title: "Street",
          type: "string",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "postal",
          title: "Postal Code",
          type: "string",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "city",
          title: "City",
          type: "string",
          initialValue: "Berlin",
          validation: (Rule) => Rule.required(),
        },
      ],
    }),
    defineField({
      name: "contact",
      title: "Contact Information",
      type: "object",
      fields: [
        {
          name: "phone",
          title: "Phone Number",
          type: "string",
          description: "Regular phone number",
        },
        {
          name: "whatsapp",
          title: "WhatsApp Number",
          type: "string",
          description: "WhatsApp contact number",
        },
        {
          name: "email",
          title: "Email",
          type: "string",
        },
      ],
    }),
    defineField({
      name: "openingHours",
      title: "Opening Hours",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "days",
              title: "Days",
              type: "string",
              description: 'e.g., "Mo - Fr"',
            },
            {
              name: "hours",
              title: "Hours",
              type: "string",
              description: 'e.g., "10:00 - 19:00"',
            },
          ],
        },
      ],
    }),
    defineField({
      name: "image",
      title: "Location Image",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative Text",
        },
      ],
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "googleMapsUrl",
      title: "Google Maps URL",
      type: "url",
      description: "Link to Google Maps",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "address.street",
      media: "image",
    },
  },
});
