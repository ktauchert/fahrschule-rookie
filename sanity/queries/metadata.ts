// This file contains the Sanity query for fetching metadata
import { groq } from "next-sanity";
import { makeFetcher } from "../lib/queryClient";

export const metadataQuery = groq`
  *[_type == "siteMetadata"][0] {
    title,
    siteName,
    canonicalUrl,
    description,
    keywords,
    robots,
    ogImage {
      asset -> {
        url,
        metadata {
          dimensions {
            width,
            height
          }
        }
      },
      alt
    },
    appleTouchIcon {
      asset -> {
        url
      }
    },
    social[] {
      platform,
      url
    }
  }
`;

// Convenience fetcher: import `fetchMetadata` from this file to run the query
export const fetchMetadata = makeFetcher(metadataQuery);
