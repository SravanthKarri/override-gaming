import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT, QUOTE_URLS } from '../data/site';

const EXPLORE_LINKS = [
  { label: 'Rentals', href: '#rentals' },
  { label: 'Games', href: '#games' },
  { label: 'Repairs', href: '#repairs' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
];

const SERVICE_LINKS = [
  'PS5 rentals',
  'Console cleaning & servicing',
  'Overheating fixes',
  'Controller repairs',
  'TMR anti-drift stick install',
];

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#top" aria-label="Override Gaming home">
            <img
              src="/assets/override-logo.png"
              alt="Override Gaming — Console Rentals & Repairs"
              width="1713"
              height="252"
              loading="lazy"
            />
          </a>
          <p>
            PS5 rentals with pre-installed games, plus console and controller repairs in
            Kakinada. Pickup in Jagannaickpur or delivery on 5 and 7-day rentals.
          </p>
          <div className="footer-socials">
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Override Gaming on Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href={QUOTE_URLS.general}
              target="_blank"
              rel="noreferrer"
              aria-label="Message Override Gaming on WhatsApp"
            >
              <MessageCircle size={18} aria-hidden="true" />
            </a>
            <a href={CONTACT.phoneHref} aria-label="Call Override Gaming">
              <Phone size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <ul>
            {EXPLORE_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            {SERVICE_LINKS.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>

        <div className="footer-col footer-visit">
          <h3>Visit or call</h3>
          <ul>
            <li>
              <MapPin size={17} aria-hidden="true" />
              <a href={CONTACT.mapsUrl} target="_blank" rel="noreferrer">
                {CONTACT.addressLine1}, {CONTACT.addressLine2}
              </a>
            </li>
            <li>
              <Phone size={17} aria-hidden="true" />
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            </li>
            <li>
              <Clock size={17} aria-hidden="true" />
              <span>Open daily · {CONTACT.hours}</span>
            </li>
            <li>
              <InstagramIcon />
              <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">
                {CONTACT.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 Override Gaming. All rights reserved.</p>
        <p>PS5 rentals · Console &amp; controller repairs · Kakinada</p>
      </div>
    </footer>
  );
}
