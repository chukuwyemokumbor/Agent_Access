/**
 * The agency's details, used across the whole site.
 * Replace these placeholders with the real name, phone number, email and address.
 */
export const site = {
  name: "CityNest Realty",
  tagline: "Homes, land and rentals across Benin City",
  description:
    "Trusted property agents in Benin City, Edo State. We help you rent, buy and sell houses, flats and land in GRA, Ugbowo, Sapele Road and beyond.",
  /** Shown on the page and used for tel: links. */
  phone: "+234 800 000 0000",
  /** Digits only, with country code, for wa.me links. */
  whatsapp: "2348000000000",
  email: "hello@example.com",
  address: "Office address, GRA, Benin City, Edo State",
  hours: "Mon–Sat, 8:00am – 6:00pm",
  url: "https://example.com",
};

export const NAV_LINKS = [
  { href: "/#properties", label: "Properties" },
  { href: "/#services", label: "Services" },
  { href: "/#areas", label: "Areas" },
  { href: "/#testimonials", label: "Reviews" },
  { href: "/#contact", label: "Contact" },
];

/** A WhatsApp chat link with an optional pre-filled message. */
export function whatsappLink(message = `Hello ${site.name}, I'm interested in a property.`) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const telLink = () => `tel:${site.phone.replace(/\s/g, "")}`;
