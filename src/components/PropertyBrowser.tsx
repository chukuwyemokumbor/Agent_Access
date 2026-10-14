"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PROPERTIES } from "@/data/properties";
import { AREAS, PROPERTY_TYPES } from "@/data/options";
import { whatsappLink } from "@/data/site";
import { PropertyCard } from "./PropertyCard";

const SORTS = [
  { value: "", label: "Recommended" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

const TABS = [
  { value: "", label: "All" },
  { value: "rent", label: "For rent" },
  { value: "sale", label: "For sale" },
] as const;

/**
 * Filterable listings. The URL is the source of truth, so the hero search can pre-fill it
 * and a filtered view can be shared as a link.
 */
export function PropertyBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const purpose = params.get("purpose") ?? "";
  const type = params.get("type") ?? "";
  const area = params.get("area") ?? "";
  const sort = params.get("sort") ?? "";

  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    const query = next.toString();
    router.replace(`${pathname}${query ? `?${query}` : ""}#properties`, { scroll: false });
  }

  const results = PROPERTIES.filter(
    (p) => (!purpose || p.purpose === purpose) && (!type || p.type === type) && (!area || p.area === area),
  );
  if (sort === "price-asc") results.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") results.sort((a, b) => b.price - a.price);

  const filtered = Boolean(purpose || type || area);

  return (
    <>
      <div className="filters" role="search" aria-label="Filter properties">
        <div className="tabs" role="radiogroup" aria-label="Rent or buy">
          {TABS.map((t) => (
            <button
              key={t.value}
              type="button"
              role="radio"
              aria-checked={purpose === t.value}
              className={purpose === t.value ? "tab tab--active" : "tab"}
              onClick={() => update("purpose", t.value)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <select value={type} onChange={(e) => update("type", e.target.value)} aria-label="Property type">
          <option value="">All types</option>
          {PROPERTY_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select value={area} onChange={(e) => update("area", e.target.value)} aria-label="Area">
          <option value="">All areas</option>
          {AREAS.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
        <select value={sort} onChange={(e) => update("sort", e.target.value)} aria-label="Sort by">
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        {filtered && (
          <button type="button" className="filters__clear" onClick={() => router.replace(`${pathname}#properties`, { scroll: false })}>
            Clear filters
          </button>
        )}
      </div>

      <p className="filters__count" aria-live="polite">
        Showing {results.length} of {PROPERTIES.length} properties
      </p>

      {results.length > 0 ? (
        <div className="grid">
          {results.map((p) => (
            <PropertyCard key={p.slug} property={p} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p className="empty__title">No listings match right now</p>
          <p>New properties come in every week. Tell us what you need and we&apos;ll find it for you.</p>
          <a
            className="btn btn--whatsapp"
            href={whatsappLink(
              `Hello, I'm looking for ${type ? `a ${type.toLowerCase()}` : "a property"}${
                purpose === "sale" ? " to buy" : purpose === "rent" ? " to rent" : ""
              }${area ? ` in ${area}` : ""}.`,
            )}
            target="_blank"
            rel="noreferrer"
          >
            Tell us on WhatsApp
          </a>
        </div>
      )}
    </>
  );
}
