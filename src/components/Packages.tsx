import { ArrowRight, Check } from 'lucide-react';
import { PACKAGES, formatINR } from '../data/site';

type PackagesProps = {
  onBook: (days: number) => void;
};

export function Packages({ onBook }: PackagesProps) {
  return (
    <section className="section packages-section" id="rentals" aria-labelledby="packages-title">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <span className="section-no">01</span>
              Rentals
            </p>
            <h2 id="packages-title">
              Pick your
              <br />
              <em>play time.</em>
            </h2>
          </div>
          <div className="section-head-copy">
            <p>
              Flat-rate rental packages. No hidden charges, no confusing tiers. Choose how
              long you want to play and we will have the console ready.
            </p>
            <p className="section-head-note">
              Every booking adds a <strong>₹1,000 refundable security deposit</strong>.
            </p>
          </div>
        </div>

        <div className="packages-grid">
          {PACKAGES.map((pkg) => {
            const featured = pkg.days === 5;
            const perDay = Math.round(pkg.price / pkg.days);

            return (
              <article
                className={`package-card${featured ? ' package-card--featured' : ''}`}
                key={pkg.days}
              >
                <div className="package-top">
                  <p className="package-days">
                    {pkg.days}
                    <span>days</span>
                  </p>
                  <span className="package-tag">{pkg.tag}</span>
                </div>

                <div className="package-price">
                  {formatINR(pkg.price)}
                  <span>/-</span>
                </div>
                <p className="package-perday">About ₹{perDay.toLocaleString('en-IN')} per day</p>

                <ul className="package-list">
                  <li>
                    <Check size={15} aria-hidden="true" />1 PS5 console + 1 DualSense controller
                  </li>
                  <li>
                    <Check size={15} aria-hidden="true" />
                    Pre-installed games
                  </li>
                  <li>
                    <Check size={15} aria-hidden="true" />
                    Power &amp; HDMI cables
                  </li>
                  <li>
                    <Check size={15} aria-hidden="true" />
                    Pickup in Kakinada
                  </li>
                  {pkg.delivery && (
                    <li>
                      <Check size={15} aria-hidden="true" />
                      Delivery available
                    </li>
                  )}
                </ul>

                <button
                  type="button"
                  className={`package-cta${featured ? ' package-cta--primary' : ''}`}
                  onClick={() => onBook(pkg.days)}
                >
                  Book {pkg.days} days
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>

        <div className="packages-foot">
          <p>
            <strong>Keep it longer?</strong> Extension is ₹900 per extra day, with prior
            approval and subject to stock.
          </p>
          <p>
            <strong>Extra controller?</strong> ₹149 per day.
          </p>
          <p>
            <strong>Late return?</strong> ₹50 per hour, adjusted against your deposit.
          </p>
        </div>
      </div>
    </section>
  );
}
