const TICKER_ITEMS = [
  'PS5 + 1 CONTROLLER',
  'PRE-INSTALLED GAMES',
  'EXTRA CONTROLLER · ₹149/DAY',
  'DELIVERY ON 5 & 7 DAYS',
  '₹1,000 REFUNDABLE DEPOSIT',
  'CONSOLE & CONTROLLER REPAIRS',
  'NO INSPECTION FEE',
];

export function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="ticker" aria-label="Override Gaming rental highlights">
      <div className="ticker-track" aria-hidden="true">
        {items.map((item, index) => (
          <span className="ticker-item" key={`${item}-${index}`}>
            {item}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}
