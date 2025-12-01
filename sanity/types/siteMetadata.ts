// Central type definitions for Sanity data used by the app

export type SiteMetadata = {
  title?: string;
  description?: string;
  robots?: string;
  ogImage?: { asset?: { url?: string } };
  appleTouchIcon?: { asset?: { url?: string } };
  social?: { platform: string; url: string }[];
  keywords?: string[];
};

export default SiteMetadata;
