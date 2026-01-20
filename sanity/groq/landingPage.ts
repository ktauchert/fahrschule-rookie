/**
 * GROQ Query: Landing Page
 *
 * Fetches a page document with deeply resolved module references.
 * Resolves slugs and titles for promoPage documents referenced within modules.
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
        textTheme,
        backgroundImage {
          asset->,
          alt,
          hotspot,
          crop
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
        } | order(position asc),
        showPickupPoints,
        pickupPointsHeadline,
        pickupPoints[] {
          name,
          locations[] {
            point,
            address
          },
          availableFrom
        }
      },
      
      // UspFeaturesModule fields
      _type == "UspFeaturesModule" => {
        headline,
        subheadline,
        features[] {
          icon,
          title,
          description
        },
        backgroundColor
      },
      
      // ValuesModule fields with image resolution
      _type == "ValuesModule" => {
        headline,
        leadText,
        image {
          asset->,
          alt,
          hotspot,
          crop
        },
        imagePosition,
        values[] {
          title,
          description
        },
        ctaButton {
          text,
          link
        }
      },
      
      // ContactQuickInfoModule fields
      _type == "ContactQuickInfoModule" => {
        headline,
        subheadline,
        contactMethods[] {
          type,
          label,
          value,
          additionalInfo,
          buttonText
        },
        backgroundColor,
        showOnlineBookingHighlight
      },
      
      // TextContentModule fields
      _type == "TextContentModule" => {
        headline,
        headlineTag,
        content,
        image {
          asset->,
          alt,
          hotspot,
          crop
        },
        imagePosition,
        backgroundColor,
        maxWidth
      }
    }
  }
`;
