import { AREAS, type Area } from "@/data/options";
import { PROPERTIES } from "@/data/properties";

const ABOUT: Record<Area, string> = {
  GRA: "Quiet, leafy and upscale, with large compounds and well-kept roads.",
  Ugbowo: "Lively and convenient, right by the University of Benin.",
  "Sapele Road": "A long, well-connected corridor with homes and land for every budget.",
  "Airport Road": "Fast-growing, with new estates and plots ready to build on.",
  "Ikpoba Hill": "Busy and commercial, popular for shops and affordable homes.",
  Uselu: "Central and affordable, close to Uselu market and major routes.",
  "Ekenwan Road": "Spacious family homes with easy access to the city centre.",
  "Upper Sakponba": "Calm residential streets with good-value bungalows and flats.",
};

const TONES = ["green", "terracotta", "gold", "teal"] as const;

export function Areas() {
  return (
    <section id="areas" className="section" aria-labelledby="areas-title">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Where we work</p>
          <h2 id="areas-title" className="section__title">
            We know Benin City, street by street
          </h2>
          <p className="section__lead">From GRA to Upper Sakponba, our agents live and work in the areas they show.</p>
        </div>
        <ul className="areas">
          {AREAS.map((area, i) => {
            const count = PROPERTIES.filter((p) => p.area === area).length;
            return (
              <li key={area}>
                <a className={`area area--${TONES[i % TONES.length]}`} href={`/?area=${encodeURIComponent(area)}#properties`}>
                  <span className="area__name">{area}</span>
                  <span className="area__about">{ABOUT[area]}</span>
                  <span className="area__count">
                    {count > 0 ? `${count} ${count === 1 ? "listing" : "listings"} now` : "Ask about listings"} →
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
