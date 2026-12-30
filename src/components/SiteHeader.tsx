import { useEffect, useState } from 'react';
import { CalendarDays, Clock, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { CONTACT, QUOTE_URLS } from '../data/site';

type SiteHeaderProps = {
  onBook: () => void;
};

const NAV_LINKS = [
  { label: 'Rentals', href: '#rentals' },
  { label: 'Games', href: '#games' },
  { label: 'Repairs', href: '#repairs' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
];

export function SiteHeader({ onBook }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1024) setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const handleBook = () => {
    setMenuOpen(false);
    onBook();
  };

  return (
    <>
      <div className="status-strip">
        <div className="container status-inner">
          <p>
            <span className="status-dot" aria-hidden="true" />
            Open daily · {CONTACT.hours}
            <span className="status-sep">/</span>
            Jagannaickpur, Kakinada
          </p>
          <p className="status-extra">
            ₹1,000 refundable deposit
            <span className="status-sep">/</span>
            No inspection fee on repairs
          </p>
        </div>
      </div>

      <header className={`site-header${menuOpen ? ' is-menu-open' : ''}`}>
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Override Gaming home" onClick={() => setMenuOpen(false)}>
            <img
              src="/assets/override-logo.png"
              alt="Override Gaming — Console Rentals & Repairs"
              width="1713"
              height="252"
            />
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a className="header-phone" href={CONTACT.phoneHref}>
              <Phone size={15} aria-hidden="true" />
              {CONTACT.phoneDisplay}
            </a>
            <button type="button" className="btn btn-primary btn-sm header-book" onClick={handleBook}>
              <CalendarDays size={16} aria-hidden="true" />
              Book now
            </button>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-menu" id="mobile-menu">
            <div className="container">
              <nav aria-label="Mobile navigation">
                {NAV_LINKS.map((link, index) => (
                  <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="mobile-menu-actions">
                <button type="button" className="btn btn-primary" onClick={handleBook}>
                  <CalendarDays size={18} aria-hidden="true" />
                  Book now
                </button>
                <a
                  className="btn btn-outline"
                  href={QUOTE_URLS.general}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Get a quote
                </a>
              </div>
              <a className="mobile-menu-phone" href={CONTACT.phoneHref}>
                <Phone size={16} aria-hidden="true" />
                {CONTACT.phoneDisplay}
              </a>
              <div className="mobile-menu-meta">
                <p>
                  <Clock size={15} aria-hidden="true" />
                  Open daily · {CONTACT.hours}
                </p>
                <p>
                  <MapPin size={15} aria-hidden="true" />
                  {CONTACT.addressLine2}
                </p>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
