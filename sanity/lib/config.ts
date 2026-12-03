/**
 * Sanity fetch configuration
 * Centralizes revalidation settings based on environment
 */

// Revalidation time in seconds: wie oft Inhalte aus Sanity neu geladen werden.
// 3600 = 60 Minuten (weniger Server-Last auf Vercel).
// Änderungen in Sanity sind damit spätestens nach ca. 1 Stunde live,
// sofort nach einem neuen Deploy.
export const SANITY_REVALIDATE_TIME = 3600;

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
