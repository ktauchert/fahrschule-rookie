/**
 * Sanity fetch configuration
 * Centralizes revalidation settings based on environment
 */

// Revalidation time in seconds
// Current: 10 seconds for active development/content updates
// Later: Increase to 600 (10 min) → 3600 (60 min) for production
export const SANITY_REVALIDATE_TIME = 900;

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
