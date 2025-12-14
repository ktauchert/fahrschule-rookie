/**
 * GROQ Query: Homepage License Classes
 *
 * Fetches up to 3 license classes marked for homepage display.
 * Ordered by position, filtered by showOnHomepage flag.
 */

export const GET_HOMEPAGE_LICENSE_CLASSES_QUERY = `
  *[_type == "licenseClass" && showOnHomepage == true] | order(position asc) [0..2] {
    _id,
    _type,
    title,
    "slug": slug.current,
    position,
    category,
    shortDescription,
    icon,
    availableAsExpress,
    minAge,
    theoryLessons,
    specialDrives
  }
`;
