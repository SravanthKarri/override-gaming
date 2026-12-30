import { Info } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Lock your slot',
    text: 'Choose a package, pickup date and time. We check console stock before confirming your booking.',
  },
  {
    number: '02',
    title: 'Pay your way',
    text: 'Pay cash at pickup, or pay by UPI through PhonePe. UPI bookings are confirmed after we verify the payment.',
  },
  {
    number: '03',
    title: 'Pick up or get delivery',
    text: 'Collect from Jagannaickpur, Kakinada. Delivery is available on 5 and 7-day rentals.',
  },
  {
    number: '04',
    title: 'Play. Return. Refund.',
    text: 'Return on time for a quick inspection. Your ₹1,000 deposit is refunded through UPI within 24 hours.',
  },
];

export function HowItWorks() {
  return (
    <section className="section process-section" id="how-it-works" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <span className="section-no">04</span>
              How it works
            </p>
            <h2 id="process-title">
              From booked
              <br />
              to <em>boss fight.</em>
            </h2>
          </div>
          <div className="section-head-copy">
            <p>
              Four simple steps. A clear price. A refundable deposit. No surprises when you
              come to pick up your console.
            </p>
          </div>
        </div>

        <ol className="process-grid">
          {STEPS.map((step) => (
            <li className="process-step" key={step.number}>
              <span className="process-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="process-note">
          <Info size={18} aria-hidden="true" />
          <p>
            <strong>Need more time?</strong> Extensions are ₹900 per extra day and need our
            approval before your return time. Late returns are charged ₹50 per hour.
          </p>
        </div>
      </div>
    </section>
  );
}
