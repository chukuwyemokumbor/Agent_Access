/** Neighbourhoods we cover, also used by the search and filters. */
export const AREAS = [
  "GRA",
  "Ugbowo",
  "Sapele Road",
  "Airport Road",
  "Ikpoba Hill",
  "Uselu",
  "Ekenwan Road",
  "Upper Sakponba",
] as const;

export const PROPERTY_TYPES = ["Flat", "Bungalow", "Duplex", "Self-contain", "Land", "Shop"] as const;

export const PURPOSES = [
  { value: "rent", label: "Rent" },
  { value: "sale", label: "Buy" },
] as const;

export type Area = (typeof AREAS)[number];
export type PropertyType = (typeof PROPERTY_TYPES)[number];
export type Purpose = (typeof PURPOSES)[number]["value"];
