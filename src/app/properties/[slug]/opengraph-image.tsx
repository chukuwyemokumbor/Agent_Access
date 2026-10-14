import { PROPERTIES, propertyBySlug } from "@/data/properties";
import { site } from "@/data/site";
import { formatPrice, purposeLabel } from "@/lib/format";
import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = "Property listing";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = propertyBySlug(slug);
  if (!p) return ogImage({ brand: site.name, eyebrow: "Benin City", title: "Property not found", subtitle: "" });
  return ogImage({
    brand: site.name,
    badge: purposeLabel(p),
    eyebrow: `${p.area}, Benin City`,
    title: p.title,
    // The image font has no ₦ glyph, so spell the currency out here.
    subtitle: formatPrice(p).replace("₦", "NGN "),
  });
}
