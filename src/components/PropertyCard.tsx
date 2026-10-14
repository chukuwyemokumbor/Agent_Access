import Link from "next/link";
import type { Property } from "@/data/properties";
import { formatPrice, purposeLabel } from "@/lib/format";
import { PropertyArt } from "./PropertyArt";

export function PropertyCard({ property: p }: { property: Property }) {
  return (
    <article className="card">
      <div className="card__media">
        <PropertyArt property={p} className="card__art" />
        <span className={`badge badge--${p.purpose}`}>{purposeLabel(p)}</span>
        <span className="card__type">{p.type}</span>
      </div>
      <div className="card__body">
        <p className="card__price">{formatPrice(p)}</p>
        <h3 className="card__title">
          {/* The link's ::after covers the whole card, so the card is one big tap target. */}
          <Link href={`/properties/${p.slug}`} className="card__link">
            {p.title}
          </Link>
        </h3>
        <p className="card__area">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
            <path d="M12 22s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12Zm0-9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
          </svg>
          {p.area}, Benin City
        </p>
        <ul className="facts" aria-label="Key facts">
          {p.beds !== undefined && <li>{p.beds} bed</li>}
          {p.baths !== undefined && <li>{p.baths} bath</li>}
          <li>{p.size.toLocaleString("en-NG")} m²</li>
        </ul>
        <span className="btn btn--ghost card__cta" aria-hidden="true">
          View details
        </span>
      </div>
    </article>
  );
}
