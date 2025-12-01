/**
 * GROQ Query: Hero Section
 *
 * Fetches hero/homepage settings from siteMetadata or a dedicated hero document.
 * Adjust based on your content strategy.
 */

export const GET_HERO_DATA_QUERY = `
  *[_type == "page" && slug.current == "home"][0] {
    title,
    modules[_type == "HeroCtaModule"][0] {
      _type,
      _key,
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
    }
  }
`;
