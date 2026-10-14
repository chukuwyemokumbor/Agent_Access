import type { Property } from "@/data/properties";

const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });

/** ₦2,500,000 / year for rentals, ₦45,000,000 for sales. */
export function formatPrice(p: Pick<Property, "price" | "purpose">) {
  return p.purpose === "rent" ? `${naira.format(p.price)} / year` : naira.format(p.price);
}

export const purposeLabel = (p: Pick<Property, "purpose">) => (p.purpose === "rent" ? "For rent" : "For sale");
