import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Properties } from "@/components/Properties";
import { Services } from "@/components/Services";
import { Areas } from "@/components/Areas";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";
import { AREAS } from "@/data/options";
import { site } from "@/data/site";

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "RealEstateAgent",
          name: site.name,
          description: site.description,
          url: site.url,
          telephone: site.phone,
          email: site.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address,
            addressLocality: "Benin City",
            addressRegion: "Edo",
            addressCountry: "NG",
          },
          areaServed: AREAS.map((a) => ({ "@type": "Place", name: `${a}, Benin City` })),
          openingHours: "Mo-Sa 08:00-18:00",
        }}
      />
      <Header />
      <main id="main" className="main" tabIndex={-1}>
        <Hero />
        <Properties />
        <Services />
        <Areas />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
