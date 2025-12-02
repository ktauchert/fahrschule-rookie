import type { PortableTextBlock } from "@portabletext/types";

export interface LegalPage {
  _id: string;
  title: string;
  slug: { current: string };
  metaDescription?: string;
  content: PortableTextBlock[];
  lastUpdated?: string;
}
