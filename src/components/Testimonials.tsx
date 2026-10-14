import { TESTIMONIALS } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section id="testimonials" className="section section--warm" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Reviews</p>
          <h2 id="testimonials-title" className="section__title">
            What our clients say
          </h2>
        </div>
        {/* A grid on wide screens, a swipeable row on phones. */}
        <ul className="reviews" aria-label="Client reviews">
          {TESTIMONIALS.map((t) => (
            <li key={t.name} className="review">
              <p className="review__stars" aria-label="5 out of 5 stars">
                ★★★★★
              </p>
              <blockquote className="review__quote">
                <p>“{t.quote}”</p>
              </blockquote>
              <p className="review__name">{t.name}</p>
              <p className="review__detail">{t.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
