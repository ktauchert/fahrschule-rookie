/**
 * Sanity fetch configuration
 * Centralizes revalidation settings based on environment
 */

// Revalidation time in seconds
// Development: 10 seconds for faster content updates
// Production: 3600 seconds (1 hour) for better performance
export const SANITY_REVALIDATE_TIME =
  process.env.NODE_ENV === "development" ? 10 : 3600;

/**
 * Default fetch options for Sanity queries
 * Use this for consistent caching across all queries
 */
export const getDefaultFetchOptions = (tags: string[]) => ({
  next: {
    tags,
    revalidate: SANITY_REVALIDATE_TIME,
  },
});
