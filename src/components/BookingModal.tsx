import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Info,
  QrCode,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { CONTACT, PACKAGES, formatINR } from '../data/site';

type BookingModalProps = {
  open: boolean;
  initialPackage: number | null;
  onClose: () => void;
};

type Step = 1 | 2 | 3;
type PaymentMethod = 'cash' | 'upi';

const TIME_SLOTS = Array.from({ length: 13 }, (_, index) => {
  const hour = 10 + index;
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return {
    value: `${String(hour).padStart(2, '0')}:00`,
    label: `${displayHour}:00 ${suffix}`,
  };
});

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

const MONTH_FORMAT = new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' });
const DATE_FORMAT = new Intl.DateTimeFormat('en-IN', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

const STEPS: { number: Step; label: string }[] = [
  { number: 1, label: 'Schedule' },
  { number: 2, label: 'Details' },
  { number: 3, label: 'Review & pay' },
];

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1);
const addDays = (date: Date, amount: number) => {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
};
const toKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const fromKey = (key: string) => {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
};
const monthIndex = (date: Date) => date.getFullYear() * 12 + date.getMonth();
const slotLabel = (value: string) => TIME_SLOTS.find((slot) => slot.value === value)?.label ?? value;

export function BookingModal({ open, initialPackage, onClose }: BookingModalProps) {
  const [step, setStep] = useState<Step>(1);
  const [selectedDays, setSelectedDays] = useState(2);
  const [extraController, setExtraController] = useState(false);
  const [viewMonth, setViewMonth] = useState(() => startOfMonth(new Date()));
  const [pickupKey, setPickupKey] = useState<string | null>(null);
  const [pickupTime, setPickupTime] = useState('11:00');
  const [returnTime, setReturnTime] = useState('11:00');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [payment, setPayment] = useState<PaymentMethod>('cash');
  const [upiRef, setUpiRef] = useState('');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const today = startOfDay(new Date());
  const maxDate = addDays(today, 180);
  const todayMonth = monthIndex(today);
  const maxMonth = monthIndex(maxDate);

  const pkg = PACKAGES.find((item) => item.days === selectedDays) ?? PACKAGES[0];
  const pickupDate = pickupKey ? fromKey(pickupKey) : null;
  const returnDate = pickupDate ? addDays(pickupDate, pkg.days) : null;
  const extraControllerTotal = extraController ? CONTACT.extraControllerPerDay * pkg.days : 0;
  const totalDue = pkg.price + extraControllerTotal + CONTACT.deposit;
  const viewMonthIndex = monthIndex(viewMonth);

  const calendarDays = useMemo(() => {
    const firstDay = startOfMonth(viewMonth);
    const offset = (firstDay.getDay() + 6) % 7;
    const gridStart = addDays(firstDay, -offset);
    return Array.from({ length: 42 }, (_, index) => addDays(gridStart, index));
  }, [viewMonth]);

  // Reset the flow whenever the window opens.
  useEffect(() => {
    if (!open) return;

    setStep(1);
    setSelectedDays(
      initialPackage && PACKAGES.some((item) => item.days === initialPackage) ? initialPackage : 2,
    );
    setExtraController(false);
    setViewMonth(startOfMonth(new Date()));
    setPickupKey(null);
    setPickupTime('11:00');
    setReturnTime('11:00');
    setFullName('');
    setPhone('');
    setNotes('');
    setPayment('cash');
    setUpiRef('');
    setAgree(false);
    setError('');
    setCopied(false);
    setConfirmed(false);
  }, [open, initialPackage]);

  // Lock page scroll, close on Escape, and move focus into the dialog.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  if (!open) return null;

  const pickupLabel = pickupDate
    ? `${DATE_FORMAT.format(pickupDate)} · ${slotLabel(pickupTime)}`
    : 'Choose a date';
  const returnLabel = returnDate
    ? `${DATE_FORMAT.format(returnDate)} · ${slotLabel(returnTime)}`
    : 'Calculated from pickup';

  const handleSelectDate = (day: Date) => {
    setPickupKey(toKey(day));
    if (day.getMonth() !== viewMonth.getMonth()) setViewMonth(startOfMonth(day));
    setError('');
  };

  const handleContinueFromSchedule = () => {
    if (!pickupKey) {
      setError('Choose a pickup date to continue.');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleContinueFromDetails = () => {
    if (fullName.trim().length < 2) {
      setError('Enter your full name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    setError('');
    setStep(3);
  };

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.upiId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError('Could not copy automatically. Select the UPI ID and copy it manually.');
    }
  };

  const handleConfirm = () => {
    if (payment === 'upi' && !/^\d{8,18}$/.test(upiRef.trim())) {
      setError('Enter the UPI reference number from your payment app.');
      return;
    }
    if (!agree) {
      setError('Please accept the rental terms to continue.');
      return;
    }
    setError('');
    setConfirmed(true);
  };

  return (
    <div
      className="booking-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
      >
        <div className="booking-head">
          <div>
            <p className="booking-kicker">Override Gaming · Kakinada</p>
            <h2 id="booking-title">Book your console</h2>
          </div>
          <button
            type="button"
            className="booking-close"
            ref={closeButtonRef}
            aria-label="Close booking window"
            onClick={onClose}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        {confirmed ? (
          <div className="booking-body is-confirmed">
            <div className="booking-confirmed">
              <span className="confirm-mark" aria-hidden="true">
                <Check size={34} strokeWidth={2.4} />
              </span>
              <p className="eyebrow eyebrow--center">Preview complete</p>
              <h3>Booking flow ready.</h3>
              <p className="confirm-lead">
                This is a design preview only. No booking was saved and no payment was collected.
              </p>

              <div className="confirm-grid">
                <div>
                  <span>Package</span>
                  <strong>
                    {pkg.days}-day rental · {extraController ? '2 controllers' : '1 controller'}
                  </strong>
                </div>
                <div>
                  <span>Pickup</span>
                  <strong>{pickupLabel}</strong>
                </div>
                <div>
                  <span>Return</span>
                  <strong>{returnLabel}</strong>
                </div>
                <div>
                  <span>Total due</span>
                  <strong>{formatINR(totalDue)}</strong>
                </div>
              </div>

              <p className="confirm-next">
                Once you approve the homepage, live stock, booking saving, UPI verification and
                admin notifications will be connected.
              </p>

              <button type="button" className="btn btn-primary btn-lg" onClick={onClose}>
                Close preview
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="booking-progress">
              <div className="booking-steps" aria-label="Booking progress">
                {STEPS.map((item) => (
                  <div
                    key={item.number}
                    className={`booking-step${step === item.number ? ' is-active' : ''}${
                      step > item.number ? ' is-done' : ''
                    }`}
                    aria-current={step === item.number ? 'step' : undefined}
                  >
                    <span className="booking-step-no">
                      {step > item.number ? <Check size={13} aria-hidden="true" /> : `0${item.number}`}
                    </span>
                    {item.label}
                  </div>
                ))}
              </div>
              <p className="preview-flag">
                <Info size={14} aria-hidden="true" />
                Preview mode · No booking is saved yet
              </p>
            </div>

            <div className="booking-body">
              <div className="booking-main">
                {step === 1 && (
                  <>
                    <div className="booking-section-head">
                      <h3>Pick your slot</h3>
                      <p>Choose a package, then select your pickup date and time.</p>
                    </div>

                    <fieldset className="booking-fieldset">
                      <legend>Package</legend>
                      <div className="modal-packages">
                        {PACKAGES.map((item) => (
                          <button
                            type="button"
                            key={item.days}
                            className={`modal-package${selectedDays === item.days ? ' is-selected' : ''}`}
                            aria-pressed={selectedDays === item.days}
                            onClick={() => {
                              setSelectedDays(item.days);
                              setError('');
                            }}
                          >
                            <strong>{item.days} days</strong>
                            <span>{formatINR(item.price)}</span>
                            <em>{item.delivery ? 'Delivery available' : 'Pickup only'}</em>
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    <button
                      type="button"
                      className={`addon-option${extraController ? ' is-selected' : ''}`}
                      aria-pressed={extraController}
                      onClick={() => setExtraController((value) => !value)}
                    >
                      <span className="addon-box" aria-hidden="true">
                        {extraController && <Check size={14} strokeWidth={3} />}
                      </span>
                      <span className="addon-copy">
                        <strong>Add a second controller</strong>
                        <small>
                          Only one controller is included. Extra controller is ₹149 per day.
                        </small>
                      </span>
                      <span className="addon-price">
                        +{formatINR(CONTACT.extraControllerPerDay * pkg.days)}
                        <em>for {pkg.days} days</em>
                      </span>
                    </button>

                    <div className="schedule-grid">
                      <div className="calendar-block">
                        <h4>Pickup date</h4>
                        <div className="calendar">
                          <div className="calendar-head">
                            <button
                              type="button"
                              className="calendar-nav"
                              aria-label="Previous month"
                              disabled={viewMonthIndex <= todayMonth}
                              onClick={() => setViewMonth(addDays(viewMonth, -1))}
                            >
                              <ChevronLeft size={18} aria-hidden="true" />
                            </button>
                            <span className="calendar-month" aria-live="polite">
                              {MONTH_FORMAT.format(viewMonth)}
                            </span>
                            <button
                              type="button"
                              className="calendar-nav"
                              aria-label="Next month"
                              disabled={viewMonthIndex >= maxMonth}
                              onClick={() => setViewMonth(addDays(viewMonth, 1))}
                            >
                              <ChevronRight size={18} aria-hidden="true" />
                            </button>
                          </div>

                          <div className="calendar-weekdays" aria-hidden="true">
                            {WEEKDAYS.map((day) => (
                              <span key={day}>{day}</span>
                            ))}
                          </div>

                          <div className="calendar-days" role="group" aria-label="Pickup date">
                            {calendarDays.map((day) => {
                              const key = toKey(day);
                              const outside = day.getMonth() !== viewMonth.getMonth();
                              const disabled = day < today || day > maxDate;
                              const selected = key === pickupKey;
                              const isToday = key === toKey(today);

                              return (
                                <button
                                  type="button"
                                  key={key}
                                  className={`calendar-day${outside ? ' is-outside' : ''}${
                                    selected ? ' is-selected' : ''
                                  }${isToday ? ' is-today' : ''}`}
                                  disabled={disabled}
                                  aria-label={DATE_FORMAT.format(day)}
                                  aria-pressed={selected}
                                  onClick={() => handleSelectDate(day)}
                                >
                                  {day.getDate()}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="schedule-times">
                        <h4>Time</h4>

                        <label className="field field--select">
                          <span>Pickup time</span>
                          <div className="select-wrap">
                            <select
                              value={pickupTime}
                              onChange={(event) => setPickupTime(event.target.value)}
                            >
                              {TIME_SLOTS.map((slot) => (
                                <option key={slot.value} value={slot.value}>
                                  {slot.label}
                                </option>
                              ))}
                            </select>
                            <ChevronDown size={16} aria-hidden="true" />
                          </div>
                        </label>

                        <label className="field field--select">
                          <span>Return time</span>
                          <div className="select-wrap">
                            <select
                              value={returnTime}
                              onChange={(event) => setReturnTime(event.target.value)}
                            >
                              {TIME_SLOTS.map((slot) => (
                                <option key={slot.value} value={slot.value}>
                                  {slot.label}
                                </option>
                              ))}
                            </select>
                            <ChevronDown size={16} aria-hidden="true" />
                          </div>
                        </label>

                        <div className="return-card">
                          <span>Return by</span>
                          <strong>
                            {returnDate ? DATE_FORMAT.format(returnDate) : 'Pick a date first'}
                          </strong>
                          <p>
                            {returnDate
                              ? `${slotLabel(returnTime)} · ${pkg.days} days after pickup`
                              : 'Your return date is based on the package you choose.'}
                          </p>
                        </div>

                        <p className="schedule-hint">Pickup and return run from 10 AM to 10 PM.</p>
                      </div>
                    </div>

                    {error && (
                      <p className="form-error" role="alert">
                        {error}
                      </p>
                    )}

                    <div className="booking-actions">
                      <button
                        type="button"
                        className="modal-btn modal-btn--primary"
                        onClick={handleContinueFromSchedule}
                      >
                        Continue to details
                        <ArrowRight size={17} aria-hidden="true" />
                      </button>
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div className="booking-section-head">
                      <h3>Your details</h3>
                      <p>We use these only to confirm your booking and hand over the console.</p>
                    </div>

                    <div className="form-grid">
                      <label className="field">
                        <span>Full name</span>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(event) => {
                            setFullName(event.target.value);
                            setError('');
                          }}
                          placeholder="Your full name"
                          autoComplete="name"
                          autoFocus
                        />
                      </label>

                      <label className="field">
                        <span>Phone number</span>
                        <div className="phone-input">
                          <span aria-hidden="true">+91</span>
                          <input
                            type="tel"
                            inputMode="numeric"
                            value={phone}
                            onChange={(event) => {
                              setPhone(event.target.value.replace(/\D/g, '').slice(0, 10));
                              setError('');
                            }}
                            placeholder="10-digit mobile number"
                            autoComplete="tel-national"
                          />
                        </div>
                      </label>
                    </div>

                    <label className="field">
                      <span>
                        Anything we should know? <em>Optional</em>
                      </span>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(event) => setNotes(event.target.value)}
                        placeholder="For example, your delivery area or a game request"
                      />
                    </label>

                    <fieldset className="booking-fieldset">
                      <legend>Payment method</legend>
                      <div className="pay-options">
                        <button
                          type="button"
                          className={`pay-option${payment === 'cash' ? ' is-selected' : ''}`}
                          aria-pressed={payment === 'cash'}
                          onClick={() => {
                            setPayment('cash');
                            setError('');
                          }}
                        >
                          <span className="pay-icon" aria-hidden="true">
                            <Banknote size={22} />
                          </span>
                          <span className="pay-copy">
                            <strong>Cash at pickup</strong>
                            <small>
                              Pay the rental fee and ₹1,000 deposit when you collect the console.
                            </small>
                          </span>
                          <span className="pay-radio" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          className={`pay-option${payment === 'upi' ? ' is-selected' : ''}`}
                          aria-pressed={payment === 'upi'}
                          onClick={() => {
                            setPayment('upi');
                            setError('');
                          }}
                        >
                          <span className="pay-icon" aria-hidden="true">
                            <QrCode size={22} />
                          </span>
                          <span className="pay-copy">
                            <strong>UPI · PhonePe</strong>
                            <small>
                              Scan the PhonePe QR and pay before pickup. We verify the reference
                              before confirming.
                            </small>
                          </span>
                          <span className="pay-radio" aria-hidden="true" />
                        </button>
                      </div>
                    </fieldset>

                    {error && (
                      <p className="form-error" role="alert">
                        {error}
                      </p>
                    )}

                    <div className="booking-actions">
                      <button
                        type="button"
                        className="modal-btn modal-btn--ghost"
                        onClick={() => {
                          setError('');
                          setStep(1);
                        }}
                      >
                        <ArrowLeft size={17} aria-hidden="true" />
                        Back
                      </button>
                      <button
                        type="button"
                        className="modal-btn modal-btn--primary"
                        onClick={handleContinueFromDetails}
                      >
                        Review booking
                        <ArrowRight size={17} aria-hidden="true" />
                      </button>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <div className="booking-section-head">
                      <h3>Review &amp; pay</h3>
                      <p>Check your slot and choose how you want to pay.</p>
                    </div>

                    <dl className="review-list">
                      <div>
                        <dt>Name</dt>
                        <dd>{fullName.trim()}</dd>
                      </div>
                      <div>
                        <dt>Phone</dt>
                        <dd>+91 {phone}</dd>
                      </div>
                      <div>
                        <dt>Package</dt>
                        <dd>{pkg.days}-day rental</dd>
                      </div>
                      <div>
                        <dt>Controllers</dt>
                        <dd>{extraController ? '2 controllers (1 extra)' : '1 controller included'}</dd>
                      </div>
                      <div>
                        <dt>Pickup</dt>
                        <dd>{pickupLabel}</dd>
                      </div>
                      <div>
                        <dt>Return</dt>
                        <dd>{returnLabel}</dd>
                      </div>
                      <div>
                        <dt>Payment</dt>
                        <dd>{payment === 'cash' ? 'Cash at pickup' : 'UPI · PhonePe'}</dd>
                      </div>
                      {notes.trim() && (
                        <div>
                          <dt>Notes</dt>
                          <dd>{notes.trim()}</dd>
                        </div>
                      )}
                    </dl>

                    {pkg.delivery && (
                      <div className="delivery-note">
                        <Truck size={19} aria-hidden="true" />
                        <p>
                          <strong>Delivery is available on the {pkg.days}-day package.</strong>{' '}
                          We will confirm your delivery address, time and charge on WhatsApp.
                        </p>
                      </div>
                    )}

                    {payment === 'cash' ? (
                      <div className="cash-note">
                        <Banknote size={22} aria-hidden="true" />
                        <div>
                          <strong>Pay {formatINR(totalDue)} at pickup.</strong>
                          <p>
                            Bring a valid government ID. The ₹1,000 deposit is refunded through
                            UPI within 24 hours after the console passes return inspection.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="upi-panel">
                        <div className="upi-qr-wrap">
                          <img
                            src="/assets/phonepe-qr-only.png"
                            alt="PhonePe QR code for Override Gaming"
                            width="560"
                            height="560"
                            loading="lazy"
                          />
                          <span className="demo-ribbon">PREVIEW · DO NOT PAY</span>
                        </div>

                        <div className="upi-info">
                          <p className="upi-kicker">PhonePe accepted · Pay {formatINR(totalDue)}</p>
                          <h4>{CONTACT.upiPayee}</h4>
                          <div className="upi-id-row">
                            <span>UPI ID</span>
                            <code>{CONTACT.upiId}</code>
                            <button type="button" onClick={handleCopyUpi}>
                              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                              {copied ? 'Copied' : 'Copy'}
                            </button>
                          </div>
                          <p className="upi-hint">
                            The UPI payment screen is in preview mode. Do not send money yet.
                          </p>
                        </div>
                      </div>
                    )}

                    {payment === 'upi' && (
                      <label className="field">
                        <span>UPI reference / UTR number</span>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={upiRef}
                          onChange={(event) => {
                            setUpiRef(event.target.value.replace(/\D/g, '').slice(0, 18));
                            setError('');
                          }}
                          placeholder="e.g. 123456789012"
                        />
                        <small>Enter the reference shown in your UPI app after payment.</small>
                      </label>
                    )}

                    <label className="agree-row">
                      <input
                        type="checkbox"
                        checked={agree}
                        onChange={(event) => {
                          setAgree(event.target.checked);
                          setError('');
                        }}
                      />
                      <span>
                        I agree to the rental terms: ₹1,000 refundable security deposit, ₹50 per
                        hour late fee, ₹900 per day extension with prior approval, and the
                        damage and loss policy. I will bring a valid government ID at pickup.
                      </span>
                    </label>

                    {error && (
                      <p className="form-error" role="alert">
                        {error}
                      </p>
                    )}

                    <div className="booking-actions">
                      <button
                        type="button"
                        className="modal-btn modal-btn--ghost"
                        onClick={() => {
                          setError('');
                          setStep(2);
                        }}
                      >
                        <ArrowLeft size={17} aria-hidden="true" />
                        Back
                      </button>
                      <button
                        type="button"
                        className="modal-btn modal-btn--primary"
                        onClick={handleConfirm}
                      >
                        Confirm booking (preview)
                        <Check size={17} aria-hidden="true" />
                      </button>
                    </div>
                  </>
                )}
              </div>

              <aside className="booking-summary" aria-label="Booking summary">
                <p className="summary-label">Your run</p>
                <h3>{pkg.days}-day rental</h3>

                <dl className="summary-list">
                  <div>
                    <dt>Pickup</dt>
                    <dd>{pickupLabel}</dd>
                  </div>
                  <div>
                    <dt>Return</dt>
                    <dd>{returnLabel}</dd>
                  </div>
                  <div>
                    <dt>Controllers</dt>
                    <dd>{extraController ? '2 (1 extra)' : '1 included'}</dd>
                  </div>
                  <div>
                    <dt>Payment</dt>
                    <dd>{payment === 'cash' ? 'Cash at pickup' : 'UPI · PhonePe'}</dd>
                  </div>
                </dl>

                <div className="summary-prices">
                  <div>
                    <span>Rental</span>
                    <span>{formatINR(pkg.price)}</span>
                  </div>
                  {extraController && (
                    <div>
                      <span>Extra controller ({pkg.days} × ₹149)</span>
                      <span>{formatINR(extraControllerTotal)}</span>
                    </div>
                  )}
                  <div>
                    <span>Refundable deposit</span>
                    <span>{formatINR(CONTACT.deposit)}</span>
                  </div>
                  <div className="summary-total">
                    <span>Total due</span>
                    <span>{formatINR(totalDue)}</span>
                  </div>
                </div>

                <p className="summary-note">
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>Deposit is refunded within 24 hours after return inspection.</span>
                </p>

                {pkg.delivery && (
                  <p className="summary-note summary-note--delivery">
                    <Truck size={16} aria-hidden="true" />
                    <span>Delivery available. Address and charge are confirmed on WhatsApp.</span>
                  </p>
                )}
              </aside>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
