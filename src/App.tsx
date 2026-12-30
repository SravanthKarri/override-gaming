import { useCallback, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { Faq } from './components/Faq';
import { FinalCta } from './components/FinalCta';
import { Games } from './components/Games';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { MobileBar } from './components/MobileBar';
import { Packages } from './components/Packages';
import { Repairs } from './components/Repairs';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { Ticker } from './components/Ticker';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPackage, setBookingPackage] = useState<number | null>(null);

  const openBooking = useCallback((days: number | null = null) => {
    setBookingPackage(days);
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader onBook={() => openBooking(null)} />
      <main id="main">
        <Hero onBook={() => openBooking(null)} />
        <Ticker />
        <Packages onBook={openBooking} />
        <Games />
        <Repairs />
        <HowItWorks />
        <Faq />
        <FinalCta onBook={() => openBooking(null)} />
      </main>
      <SiteFooter />
      <MobileBar onBook={() => openBooking(null)} />
      <BookingModal
        open={bookingOpen}
        initialPackage={bookingPackage}
        onClose={closeBooking}
      />
    </div>
  );
}
