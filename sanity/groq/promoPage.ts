/**
 * GROQ Query: Promo Page Detail
 *
 * Fetches a promo page document with deeply resolved module references.
 */

export const GET_PROMO_PAGE_QUERY = `
  *[_type == "promoPage" && slug.current == $slug][0] {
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
          shortDescription,
          icon,
          priceFrom
        }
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
      }
    }
  }
`;
