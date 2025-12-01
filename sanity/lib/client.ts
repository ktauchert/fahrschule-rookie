import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "../env";

const config = {
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // Set to false if statically generating pages, using ISR or tag-based revalidation
};

export const client = createClient(config);
export const sanityClient = createClient(config);
