/**
 * Active font pairing.
 *
 * Swap the import between:
 * - "./font-pairings/editorial" (Fraunces + Plus Jakarta Sans — storytelling, heritage tours, boutique travel)
 * - "./font-pairings/modern"    (Outfit + Inter — clean directories, real estate, automotive)
 *
 * Only the active pairing is imported so next/font does not preload unused fonts.
 */
export { fontBody, fontHeading, fontVariables } from "./font-pairings/editorial";
