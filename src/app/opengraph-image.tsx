import { site } from "@/data/site";
import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = `${site.name}: property agents in Benin City`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    brand: site.name,
    eyebrow: "Property agents in Benin City",
    title: "Find your next home in Benin City",
    subtitle: "Flats, houses and land for rent and sale",
  });
}
