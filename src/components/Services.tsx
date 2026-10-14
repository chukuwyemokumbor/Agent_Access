const SERVICES = [
  {
    title: "Find a home to rent",
    text: "Tell us your budget and area. We shortlist real, available flats and houses, and take you to see them.",
    icon: "M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z",
    tone: "green",
  },
  {
    title: "Buy a house or land",
    text: "We check titles and survey plans, negotiate a fair price and guide you through every document.",
    icon: "M6 21V8l6-4 6 4v13M9 21v-6h6v6M3 21h18",
    tone: "terracotta",
  },
  {
    title: "Sell or let your property",
    text: "We photograph, list and market your property, screen tenants or buyers, and handle the viewings.",
    icon: "M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2",
    tone: "gold",
  },
  {
    title: "Property management",
    text: "Rent collection, repairs and tenant issues taken care of, with clear updates for landlords at home or abroad.",
    icon: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-5v3m0 12v3m9-9h-3M6 12H3m15.4-6.4-2.1 2.1M7.7 16.3l-2.1 2.1m0-12.8 2.1 2.1m8.6 8.6 2.1 2.1",
    tone: "green",
  },
  {
    title: "Land & document checks",
    text: "Before you pay, we verify the C of O, survey plan and family consent at the right offices.",
    icon: "M9 12l2 2 4-4M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z",
    tone: "terracotta",
  },
  {
    title: "Valuation & advice",
    text: "Know what a property is really worth in today's Benin City market before you buy, sell or set a rent.",
    icon: "M4 19h16M7 16V9m5 7V5m5 11v-4",
    tone: "gold",
  },
] as const;

const STEPS = [
  { title: "Tell us what you need", text: "Call, WhatsApp or fill the form with your budget, area and timing." },
  { title: "Inspect for free", text: "We line up suitable properties and go with you to see them." },
  { title: "Move in with confidence", text: "We check the papers, agree the terms and hand over the keys." },
];

export function Services() {
  return (
    <section id="services" className="section section--tinted" aria-labelledby="services-title">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">What we do</p>
          <h2 id="services-title" className="section__title">
            Everything you need, from search to keys
          </h2>
          <p className="section__lead">
            Whether you&apos;re renting your first flat or buying land to build on, we handle the hard parts.
          </p>
        </div>

        <ul className="services">
          {SERVICES.map((s) => (
            <li key={s.title} className={`service service--${s.tone}`}>
              <span className="service__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d={s.icon} />
                </svg>
              </span>
              <h3 className="service__title">{s.title}</h3>
              <p className="service__text">{s.text}</p>
            </li>
          ))}
        </ul>

        <h3 className="steps__title">How it works</h3>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step__num" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h4 className="step__title">{s.title}</h4>
                <p className="step__text">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
