import { CalendarDays, MessageCircle } from 'lucide-react';
import { QUOTE_URLS } from '../data/site';

type MobileBarProps = {
  onBook: () => void;
};

export function MobileBar({ onBook }: MobileBarProps) {
  return (
    <div className="mobile-bar" aria-label="Quick actions">
      <a className="mobile-bar-quote" href={QUOTE_URLS.general} target="_blank" rel="noreferrer">
        <MessageCircle size={19} aria-hidden="true" />
        WhatsApp
      </a>
      <button type="button" className="mobile-bar-book" onClick={onBook}>
        <CalendarDays size={18} aria-hidden="true" />
        Book now
      </button>
    </div>
  );
}
