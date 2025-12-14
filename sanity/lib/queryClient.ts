import { sanityClient } from "./client";

/**
 * Run a GROQ query against the centralized `sanityClient`.
 * Prefer using `makeFetcher(query)` to create small, focused fetch functions.
 */
export async function runQuery<T = unknown>(
  query: string,
  params: Record<string, unknown> = {},
  options: Record<string, unknown> = {}
): Promise<T> {
  return sanityClient.fetch(query, params, options) as Promise<T>;
}

/**
 * Create a small fetcher for a fixed GROQ query so callers only import the function.
 * Example:
 *   // in `sanity/queries/metadata.ts`
 *   export const fetchMetadata = makeFetcher(metadataQuery)
 *
 *   // elsewhere
 *   const metadata = await fetchMetadata({}, { next: { revalidate: 3600 } })
 */
export function makeFetcher<T = unknown>(query: string) {
  return async (
    params: Record<string, unknown> = {},
    options: Record<string, unknown> = {}
  ) => {
    return runQuery<T>(query, params, options);
  };
}

const queryClient = { runQuery, makeFetcher };
export default queryClient;
