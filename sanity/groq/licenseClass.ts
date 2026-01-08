/**
 * GROQ Query: License Class Detail (Simplified)
 *
 * Fetches a single license class document by slug with essential fields.
 */

export const GET_LICENSE_CLASS_QUERY = `
  *[_type == "licenseClass" && slug.current == $slug][0] {
    _id,
    _type,
    title,
    slug,
    category,
    shortDescription,
    icon,
    availableAsExpress,
    showOnHomepage,
    heroImage {
      asset-> {
        _id,
        url
      },
      alt
    },
    minAge,
    theoryLessons,
    specialDrives,
    description,
    seo {
      metaTitle,
      metaDescription,
      ogImage {
        asset-> {
          url,
          metadata {
            dimensions {
              width,
              height
            }
          }
        },
        alt
      }
    }
  }
`;
