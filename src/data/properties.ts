import type { Area, PropertyType, Purpose } from "./options";

export interface Property {
  slug: string;
  title: string;
  purpose: Purpose;
  type: PropertyType;
  area: Area;
  /** In naira. Rent is per year, as is usual in Benin City. */
  price: number;
  beds?: number;
  baths?: number;
  /** Floor or plot size in square metres. */
  size: number;
  features: string[];
  description: string;
  /** Picks the colour scheme for the illustration. */
  tone: number;
}

/** Sample listings. Replace with real properties (and real photos) before going live. */
export const PROPERTIES: Property[] = [
  {
    slug: "4-bedroom-duplex-gra",
    title: "4-bedroom detached duplex",
    purpose: "sale",
    type: "Duplex",
    area: "GRA",
    price: 120_000_000,
    beds: 4,
    baths: 5,
    size: 450,
    features: ["Boys' quarters", "Fitted kitchen", "Interlocked compound", "Borehole", "Gated estate"],
    description:
      "A spacious, well-finished duplex on a quiet street in GRA, with a large living room, all rooms en suite and parking for four cars.",
    tone: 0,
  },
  {
    slug: "3-bedroom-flat-gra",
    title: "3-bedroom flat",
    purpose: "rent",
    type: "Flat",
    area: "GRA",
    price: 2_500_000,
    beds: 3,
    baths: 3,
    size: 140,
    features: ["Prepaid meter", "POP ceilings", "Security", "Water heater"],
    description: "Modern top-floor flat in a block of four, close to Ihama Road, with steady water and a secure compound.",
    tone: 1,
  },
  {
    slug: "2-bedroom-flat-ugbowo",
    title: "2-bedroom flat near UNIBEN",
    purpose: "rent",
    type: "Flat",
    area: "Ugbowo",
    price: 800_000,
    beds: 2,
    baths: 2,
    size: 90,
    features: ["Prepaid meter", "Tiled floors", "Borehole", "Walking distance to UNIBEN"],
    description: "Clean, newly painted flat a short walk from the University of Benin main gate. Ideal for staff or a small family.",
    tone: 2,
  },
  {
    slug: "self-contain-uselu",
    title: "Self-contain apartment",
    purpose: "rent",
    type: "Self-contain",
    area: "Uselu",
    price: 350_000,
    beds: 1,
    baths: 1,
    size: 35,
    features: ["Prepaid meter", "Kitchenette", "Tiled floors"],
    description: "Affordable self-contain with its own kitchenette and bathroom, close to Uselu market and transport.",
    tone: 3,
  },
  {
    slug: "3-bedroom-bungalow-sapele-road",
    title: "3-bedroom bungalow",
    purpose: "sale",
    type: "Bungalow",
    area: "Sapele Road",
    price: 45_000_000,
    beds: 3,
    baths: 3,
    size: 220,
    features: ["C of O", "Fenced and gated", "Borehole", "Space for extension"],
    description: "Solid bungalow on a full plot off Sapele Road with a Certificate of Occupancy and room to extend.",
    tone: 4,
  },
  {
    slug: "plot-of-land-airport-road",
    title: "Full plot of land",
    purpose: "sale",
    type: "Land",
    area: "Airport Road",
    price: 15_000_000,
    size: 600,
    features: ["Survey plan", "Dry land", "Good road access", "Fast-developing area"],
    description: "A dry, fully surveyed 600 m² plot in a fast-growing part of Airport Road, ready for building.",
    tone: 5,
  },
  {
    slug: "shop-ikpoba-hill",
    title: "Roadside shop",
    purpose: "rent",
    type: "Shop",
    area: "Ikpoba Hill",
    price: 600_000,
    size: 30,
    features: ["Busy road frontage", "Prepaid meter", "Shutter door"],
    description: "Ground-floor shop facing the main road at Ikpoba Hill, with heavy foot traffic all day.",
    tone: 1,
  },
  {
    slug: "5-bedroom-duplex-ekenwan-road",
    title: "5-bedroom duplex with BQ",
    purpose: "sale",
    type: "Duplex",
    area: "Ekenwan Road",
    price: 85_000_000,
    beds: 5,
    baths: 6,
    size: 520,
    features: ["Boys' quarters", "Swimming pool", "Solar inverter", "Governor's consent"],
    description: "Large family home with a pool, solar backup and a two-room boys' quarters, on a tarred road.",
    tone: 2,
  },
  {
    slug: "2-bedroom-bungalow-upper-sakponba",
    title: "2-bedroom bungalow",
    purpose: "rent",
    type: "Bungalow",
    area: "Upper Sakponba",
    price: 700_000,
    beds: 2,
    baths: 2,
    size: 110,
    features: ["Own compound", "Prepaid meter", "Parking space"],
    description: "Detached two-bedroom bungalow with its own small compound and parking, in a calm neighbourhood.",
    tone: 4,
  },
];

export const propertyBySlug = (slug: string) => PROPERTIES.find((p) => p.slug === slug);
