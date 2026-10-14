import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROPERTIES, propertyBySlug } from "@/data/properties";
import { site, telLink, whatsappLink } from "@/data/site";
import { formatPrice, purposeLabel } from "@/lib/format";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { PropertyCard } from "@/components/PropertyCard";
import { JsonLd } from "@/components/JsonLd";

// Every listing page is built ahead of time; unknown slugs are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/properties/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = propertyBySlug(slug);
  if (!p) return {};
  const title = `${p.title} ${purposeLabel(p).toLowerCase()} in ${p.area}, Benin City`;
  const description = `${formatPrice(p)}. ${p.description}`;
  return {
    title,
    description,
    alternates: { canonical: `/properties/${p.slug}` },
    openGraph: { title, description, url: `/properties/${p.slug}`, type: "article" },
  };
}

export default async function PropertyPage(props: PageProps<"/properties/[slug]">) {
  const { slug } = await props.params;
  const p = propertyBySlug(slug);
  if (!p) notFound();

  // Same area first, then same type, excluding this one.
  const similar = PROPERTIES.filter((o) => o.slug !== p.slug)
    .sort((a, b) => Number(b.area === p.area) - Number(a.area === p.area) || Number(b.type === p.type) - Number(a.type === p.type))
    .slice(0, 3);

  const message = `Hello, I'm interested in the ${p.title} in ${p.area} (${formatPrice(p)}). Is it still available?`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "RealEstateListing",
          name: `${p.title} in ${p.area}, Benin City`,
          description: p.description,
          url: `${site.url}/properties/${p.slug}`,
          offers: {
            "@type": "Offer",
            price: p.price,
            priceCurrency: "NGN",
            businessFunction: p.purpose === "rent" ? "http://purl.org/goodrelations/v1#LeaseOut" : "http://purl.org/goodrelations/v1#Sell",
            availability: "https://schema.org/InStock",
          },
          address: { "@type": "PostalAddress", addressLocality: "Benin City", addressRegion: "Edo", addressCountry: "NG" },
        }}
      />
      <Header />
      <main id="main" className="main" tabIndex={-1}>
        <div className="container detail">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/#properties">Properties</Link>
              </li>
              <li aria-current="page">{p.title}</li>
            </ol>
          </nav>

          <div className="detail__grid">
            <div className="detail__main">
              <Gallery property={p} />

              <div className="detail__head">
                <span className={`badge badge--${p.purpose} badge--inline`}>{purposeLabel(p)}</span>
                <span className="detail__type">{p.type}</span>
              </div>
              <h1 className="detail__title">{p.title}</h1>
              <p className="card__area">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
                  <path d="M12 22s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12Zm0-9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
                </svg>
                {p.area}, Benin City, Edo State
              </p>

              <ul className="facts facts--big" aria-label="Key facts">
                {p.beds !== undefined && <li>{p.beds} bedrooms</li>}
                {p.baths !== undefined && <li>{p.baths} bathrooms</li>}
                <li>{p.size.toLocaleString("en-NG")} m²</li>
              </ul>

              <h2 className="detail__subtitle">About this property</h2>
              <p className="detail__text">{p.description}</p>

              <h2 className="detail__subtitle">Features</h2>
              <ul className="features">
                {p.features.map((f) => (
                  <li key={f}>
                    <span aria-hidden="true">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="enquiry" aria-label="Enquire about this property">
              <p className="enquiry__price">{formatPrice(p)}</p>
              {p.purpose === "rent" && <p className="enquiry__note">Rent is paid yearly. Agency and legal fees apply.</p>}
              <a className="btn btn--whatsapp enquiry__btn" href={whatsappLink(message)} target="_blank" rel="noreferrer">
                Enquire on WhatsApp
              </a>
              <a className="btn btn--ghost enquiry__btn" href={telLink()}>
                Call {site.phone}
              </a>
              <p className="enquiry__hint">Inspections are free. We&apos;ll arrange a time that suits you.</p>
            </aside>
          </div>

          {similar.length > 0 && (
            <section className="section" aria-labelledby="similar-title">
              <h2 id="similar-title" className="section__title section__title--small">
                You might also like
              </h2>
              <div className="grid">
                {similar.map((o) => (
                  <PropertyCard key={o.slug} property={o} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
