/**
 * GROQ Query: Landing Page
 *
 * Fetches a page document with deeply resolved module references.
 * Resolves slugs and titles for licenseClass and promoPage documents
 * referenced within modules.
 */

export const GET_LANDING_PAGE_QUERY = `
  *[_type == "page" && slug.current == $slug][0] {
    _id,
    _type,
    title,
    slug,
    seo,
    modules[] {
      _type,
      _key,
      
      // HeroCtaModule fields
      _type == "HeroCtaModule" => {
        headline,
        subheadline,
        ctaText,
        ctaLink,
        backgroundImage {
          asset->,
          alt,
          hotspot,
          crop
        }
      },
      
      // LicenseTeaserModule fields with deep resolution
      _type == "LicenseTeaserModule" => {
        headline,
        description,
        classes[]-> {
          _id,
          _type,
          title,
          "slug": slug.current,
          position,
          shortDescription,
          icon,
          priceFrom
        } | order(position asc)
      },
      
      // PromoBoxModule fields with deep resolution
      _type == "PromoBoxModule" => {
        headline,
        description,
        ctaText,
        targetPage-> {
          _id,
          _type,
          title,
          "slug": slug.current
        },
        accentColor,
        image {
          asset->,
          alt,
          hotspot,
          crop
        }
      },
      
      // LocationsModule fields with deep resolution
      _type == "LocationsModule" => {
        headline,
        description,
        locations[]-> {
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
        } | order(position asc)
      }
    }
  }
`;
