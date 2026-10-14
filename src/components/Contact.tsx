import { site, telLink, whatsappLink } from "@/data/site";
import { EnquiryForm } from "./EnquiryForm";

export function Contact() {
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
  const channels = [
    { label: "Call us", value: site.phone, href: telLink(), tone: "green" },
    { label: "WhatsApp", value: "Chat with an agent", href: whatsappLink(), tone: "whatsapp", external: true },
    { label: "Email", value: site.email, href: `mailto:${site.email}`, tone: "gold" },
    { label: "Visit our office", value: site.address, href: mapLink, tone: "terracotta", external: true },
  ];

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="section__title">
            Let&apos;s find your next property
          </h2>
          <p className="section__lead">Send us a message, call, or chat on WhatsApp. {site.hours}.</p>
          <ul className="channels">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  className={`channel channel--${c.tone}`}
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <span className="channel__label">{c.label}</span>
                  <span className="channel__value">{c.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="contact__form">
          <h3 className="contact__form-title">Send an enquiry</h3>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
