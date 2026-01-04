/**
 * GROQ Query: Home Page
 *
 * Fetches the homepage singleton document with deeply resolved module references.
 * This is separate from the regular landingPage query to avoid slug conflicts.
 */

export const GET_HOME_PAGE_QUERY = `
  *[_type == "homePage"][0] {
    _id,
    _type,
    title,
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
    },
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
      
      // LicenseTeaserModule fields
      _type == "LicenseTeaserModule" => {
        headline,
        description,
        showAllClasses,
        selectedClasses[]-> {
          _id,
          title,
          "slug": slug.current,
          shortDescription,
          icon
        },
        showViewAllButton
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
      }
    }
  }
`;
