/**
 * Links to a whole list (an Amazon wish list or registry) rather than one product.
 * The app can't see what's bought on those, so they're shown as "list links" with
 * no Mark bought button.
 */
export function isListUrl(url: string | null | undefined) {
  if (!url) return false;
  try {
    const u = new URL(url);
    if (!/(^|\.)amazon\.[a-z.]+$/i.test(u.hostname)) return false;
    return /^\/(hz\/wishlist|wishlist|gp\/registry|registry|registries|baby-reg|wedding)(\/|$)/i.test(u.pathname);
  } catch {
    return false;
  }
}

/** "Amazon list" / "Amazon registry" for a list link. */
export function listLabel(url: string) {
  return /registr|baby-reg|wedding/i.test(url) ? "Amazon registry" : "Amazon list";
}
