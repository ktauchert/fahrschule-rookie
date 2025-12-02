import { groq } from "next-sanity";

export const legalPageQuery = groq`*[_type == "legalPage" && slug.current == $slug][0]{
  _id,
  title,
  slug,
  metaDescription,
  content,
  lastUpdated
}`;
