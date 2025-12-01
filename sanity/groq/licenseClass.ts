/**
 * GROQ Query: License Class Detail
 *
 * Fetches a single license class document by slug.
 */

export const GET_LICENSE_CLASS_QUERY = `
  *[_type == "licenseClass" && slug.current == $slug][0] {
    _id,
    _type,
    title,
    slug,
    shortDescription,
    icon,
    priceFrom,
    seo
  }
`;
