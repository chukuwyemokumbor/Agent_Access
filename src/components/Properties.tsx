import { PROPERTIES } from "@/data/properties";
import { PropertyCard } from "./PropertyCard";

export function Properties() {
  return (
    <section id="properties" className="section" aria-labelledby="properties-title">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Available now</p>
          <h2 id="properties-title" className="section__title">
            Homes, land and shops across Benin City
          </h2>
          <p className="section__lead">Every listing is checked by our team before it goes up. Inspections are free.</p>
        </div>
        <div className="grid">
          {PROPERTIES.map((p) => (
            <PropertyCard key={p.slug} property={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
