/**
 * GROQ Query: All Locations
 *
 * Fetches all location documents for footer, header, or location pages.
 */

export const GET_ALL_LOCATIONS_QUERY = `
  *[_type == "location"] | order(position asc) {
    _id,
    name,
    "slug": slug.current,
    position,
    address,
    contact,
    openingHours,
    image {
      asset->,
      alt,
      hotspot,
      crop
    },
    description,
    googleMapsUrl
  }
`;
