import { sanityClient } from "@/sanity/lib/client";
import { SANITY_REVALIDATE_TIME } from "@/sanity/lib/config";

const FALLBACK_LOCATION_NAMES = ["Zehlendorf"];

const LOCATION_NAMES_QUERY = `*[_type == "location" && defined(name)] | order(position asc).name`;

/**
 * Namen aller veröffentlichten Locations aus Sanity (sortiert nach Position).
 * Wird eine Location in Sanity unpublished, verschwindet sie automatisch aus
 * allen Texten, die diese Funktion verwenden.
 */
export async function getLocationNames(): Promise<string[]> {
  try {
    const names = await sanityClient.fetch<string[]>(
      LOCATION_NAMES_QUERY,
      {},
      { next: { tags: ["locations"], revalidate: SANITY_REVALIDATE_TIME } }
    );
    return names?.length ? names : FALLBACK_LOCATION_NAMES;
  } catch (error) {
    console.log("Failed to fetch location names:", error);
    return FALLBACK_LOCATION_NAMES;
  }
}

/**
 * ["A"] -> "A", ["A", "B"] -> "A & B", ["A", "B", "C"] -> "A, B & C"
 * Mit conjunction "oder": "A, B oder C"
 */
export function formatLocationList(
  names: string[],
  conjunction: "&" | "oder" = "&"
): string {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} ${conjunction} ${names[names.length - 1]}`;
}
