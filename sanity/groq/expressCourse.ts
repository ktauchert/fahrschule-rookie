// GROQ Query: Express Course Page

export const GET_EXPRESS_COURSE_PAGE = `
  *[_type == "expressCoursePage"][0] {
    _id,
    title,
    "slug": slug.current,
    heroModule {
      headline,
      subheadline,
      ctaText,
      backgroundImage {
        asset-> {
          _id,
          url
        },
        alt
      }
    },
    introText,
    variantsHeadline,
    variants[] {
      name,
      duration,
      tagline,
      icon,
      features,
      highlight,
      additionalNote
    },
    additionalContent,
    contactSection {
      headline,
      phone,
      whatsapp,
      email,
      note
    },
    seo {
      metaTitle,
      metaDescription
    }
  }
`;
