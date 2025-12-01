/**
 * GROQ Query: All License Classes
 *
 * Fetches all license class documents ordered by position.
 */

export const GET_ALL_LICENSE_CLASSES_QUERY = `
  *[_type == "licenseClass"] | order(position asc) {
    _id,
    _type,
    title,
    "slug": slug.current,
    position,
    shortDescription,
    icon,
    priceFrom
  }
`;
