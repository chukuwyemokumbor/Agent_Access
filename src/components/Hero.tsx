import { AREAS, PROPERTY_TYPES, PURPOSES } from "@/data/options";
import { HeroArt } from "./HeroArt";

const TRUST = ["Verified listings", "Free inspections", "Honest, upfront pricing"];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">Property agents in Benin City</p>
          <h1 id="hero-title" className="hero__title">
            Find your next <span className="highlight">home</span> in Benin City
          </h1>
          <p className="hero__lead">
            Flats, bungalows, duplexes and land for rent and sale, from GRA to Ugbowo. We show you real homes, at real
            prices, and walk you through every step.
          </p>

          {/* A plain GET form, so it works even before JavaScript loads. */}
          <form className="search" action="/#properties" method="get" aria-label="Quick property search">
            <label className="search__field">
              <span>Looking to</span>
              <select name="purpose" defaultValue="rent">
                {PURPOSES.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="search__field">
              <span>Property type</span>
              <select name="type" defaultValue="">
                <option value="">Any type</option>
                {PROPERTY_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="search__field">
              <span>Area</span>
              <select name="area" defaultValue="">
                <option value="">Any area</option>
                {AREAS.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </label>
            <button type="submit" className="btn btn--primary search__submit">
              Search
            </button>
          </form>

          <ul className="trust">
            {TRUST.map((t) => (
              <li key={t}>
                <span className="trust__tick" aria-hidden="true">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <HeroArt />
      </div>
    </section>
  );
}
