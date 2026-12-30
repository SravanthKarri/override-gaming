import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT, QUOTE_URLS } from '../data/site';

type FinalCtaProps = {
  onBook: () => void;
};

export function FinalCta({ onBook }: FinalCtaProps) {
  return (
    <section className="final-cta" id="contact" aria-labelledby="final-cta-title">
      <div className="final-ghost" aria-hidden="true">
        OVERRIDE
      </div>
      <div className="container final-grid">
        <div className="final-copy">
          <p className="eyebrow eyebrow--deep">Your turn</p>
          <h2 id="final-cta-title">
            Ready to
            <br />
            press start?
          </h2>
          <p>
            Book a console for tonight, or send us the problem with your PS5 or controller.
            We are open every day.
          </p>
        </div>

        <div className="final-actions">
          <div className="final-buttons">
            <button type="button" className="btn btn-dark btn-lg" onClick={onBook}>
              Book now
              <ArrowUpRight size={20} aria-hidden="true" />
            </button>
            <a
              className="btn btn-outline-dark btn-lg"
              href={QUOTE_URLS.general}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={19} aria-hidden="true" />
              Get a quote
            </a>
          </div>

          <ul className="final-contact">
            <li>
              <Phone size={17} aria-hidden="true" />
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            </li>
            <li>
              <MapPin size={17} aria-hidden="true" />
              <a href={CONTACT.mapsUrl} target="_blank" rel="noreferrer">
                {CONTACT.addressLine1}, {CONTACT.addressLine2}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
