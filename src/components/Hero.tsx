import { ArrowUpRight, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { CONTACT, QUOTE_URLS } from '../data/site';

type HeroProps = {
  onBook: () => void;
};

export function Hero({ onBook }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-glow hero-glow--cyan" aria-hidden="true" />
      <div className="hero-glow hero-glow--orange" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            PS5 rentals + repairs · Kakinada
          </p>

          <h1 id="hero-title">
            <span>Rent the PS5.</span>
            <span>
              <em>Rule</em> the night.
            </span>
          </h1>

          <p className="hero-lead">
            A PS5, a DualSense controller and a lineup of games already installed. Pick it up in
            Kakinada, or get it delivered on 5 and 7-day rentals.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={onBook}>
              Book now
              <ArrowUpRight size={20} aria-hidden="true" />
            </button>
            <a
              className="btn btn-outline btn-lg"
              href={QUOTE_URLS.general}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={19} aria-hidden="true" />
              Get a quote
            </a>
          </div>

          <ul className="hero-facts" aria-label="Rental highlights">
            <li>
              <strong>₹1,799</strong>
              <span>Starting · 2 days</span>
            </li>
            <li>
              <strong>₹1,000</strong>
              <span>Refundable deposit</span>
            </li>
            <li>
              <strong>10 AM – 10 PM</strong>
              <span>Open every day</span>
            </li>
          </ul>
        </div>

        <div className="hero-stage">
          <div className="stage-back" aria-hidden="true" />
          <div className="stage-ghost" aria-hidden="true">
            PS5
          </div>

          <figure className="stage-frame">
            <img
              className="stage-photo"
              src="/assets/hero-ps5.webp"
              alt="PlayStation 5 console standing beside one DualSense controller"
              width="1100"
              height="1372"
              fetchPriority="high"
            />
            <figcaption className="stage-badge">
              <span className="stage-badge-dot" aria-hidden="true" />
              Pre-installed &amp; ready
            </figcaption>
          </figure>

          <div className="stage-ticket">
            <span className="stage-ticket-label">EVERY RENTAL</span>
            <strong>PS5 + 1 CONTROLLER</strong>
            <span className="stage-ticket-sub">
              <ShieldCheck size={14} aria-hidden="true" /> 2, 3, 5 &amp; 7-day runs
            </span>
          </div>

          <div className="stage-delivery" aria-label="Delivery available on 5 and 7 day rentals">
            <Truck size={17} aria-hidden="true" />
            <span>
              Delivery on <strong>5 &amp; 7-day</strong> packages
            </span>
          </div>

          <span className="sr-only">Open daily from {CONTACT.hours} in Kakinada.</span>
        </div>
      </div>
    </section>
  );
}
