import { useEffect, useRef, useState, type FormEvent } from 'react';
import { assetUrl } from '../utils/assetUrl';

const WHATSAPP_NUMBER = ''; // Add the phone number with country code, without + or spaces.
const eventOptions = [
  'MEHNDI',
  'MAYRA',
  'HALDI',
  'SHAGUN',
  'COCKTAIL',
  'SANGEET',
  'TILAK',
  'ENGAGEMENT',
  'BARAAT',
  'WEDDING',
  'VARMALA',
  'PHERAS',
  'RECEPTION',
  'VIDAI',
  'ROKA',
];

export default function RSVP() {
  const [name, setName] = useState('');
  const [selectedEvents, setSelectedEvents] = useState<string[]>([...eventOptions]);
  const [guests, setGuests] = useState('1');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, []);

  const allSelected = selectedEvents.length === eventOptions.length;

  const toggleAll = () => {
    setSelectedEvents(allSelected ? [] : [...eventOptions]);
  };

  const toggleEvent = (item: string) => {
    setSelectedEvents((prev) =>
      prev.includes(item) ? prev.filter((e) => e !== item) : [...prev, item],
    );
  };

  const summaryLabel =
    selectedEvents.length === 0
      ? 'Select Events'
      : allSelected
        ? 'All Events (15)'
        : selectedEvents.length <= 2
          ? selectedEvents.join(', ')
          : `${selectedEvents.length} Events Selected`;

  const submitRsvp = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (selectedEvents.length === 0) {
      window.alert('Please select at least one event.');
      setDropdownOpen(true);
      return;
    }
    const eventsText = allSelected ? 'All Events' : selectedEvents.join(', ');
    const message = `Hello! I would like to confirm my presence.\nName: ${name}\nEvents: ${eventsText}\nNumber of people: ${guests}`;
    if (!WHATSAPP_NUMBER) {
      window.alert(`Please add your WhatsApp number in src/components/RSVP.tsx.\n\nRSVP details:\n${message}`);
      return;
    }
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="rsvp-section" id="rsvp">
      <img className="rsvp-frame rsvp-frame-top" src={assetUrl('images/events-divider-v3.avif')} alt="" loading="lazy" decoding="async" />
      <form className="rsvp-form" onSubmit={submitRsvp}>
        <p>Please confirm your presence</p>
        <label className="sr-only" htmlFor="guest-name">Full Name</label>
        <input id="guest-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" required />
        <div className="rsvp-row">
          <div ref={pickerRef} className="rsvp-multi">
            <button
              type="button"
              className="rsvp-multi-trigger"
              aria-expanded={dropdownOpen}
              aria-haspopup="listbox"
              onClick={() => setDropdownOpen((o) => !o)}
            >
              <span>{summaryLabel}</span>
              <span className="rsvp-caret" aria-hidden="true">{dropdownOpen ? '▴' : '▾'}</span>
            </button>
            {dropdownOpen && (
              <div className="rsvp-multi-menu" role="listbox" aria-multiselectable="true">
                <button
                  type="button"
                  className={`rsvp-multi-option is-all${allSelected ? ' is-checked' : ''}`}
                  onClick={toggleAll}
                >
                  <span className="rsvp-tick" aria-hidden="true">{allSelected ? '✓' : ''}</span>
                  <span>All Events</span>
                </button>
                {eventOptions.map((item) => {
                  const checked = selectedEvents.includes(item);
                  return (
                    <button
                      type="button"
                      key={item}
                      className={`rsvp-multi-option${checked ? ' is-checked' : ''}`}
                      onClick={() => toggleEvent(item)}
                    >
                      <span className="rsvp-tick" aria-hidden="true">{checked ? '✓' : ''}</span>
                      <span>{item}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <label className="sr-only" htmlFor="guest-count">Number of people</label>
          <select id="guest-count" value={guests} onChange={(e) => setGuests(e.target.value)}>
            {Array.from({ length: 50 }, (_, i) => String(i + 1)).map((n) => <option key={n} value={n}>{n} {n === '1' ? 'Guest' : 'Guests'}</option>)}
          </select>
        </div>
        <button className="rsvp-submit-btn" type="submit">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 2L11 13" />
            <path d="M22 2L15 22L11 13L2 9L22 2Z" />
          </svg>
          <span>Send via WhatsApp</span>
        </button>
      </form>
      <img className="rsvp-frame rsvp-frame-bottom" src={assetUrl('images/events-divider-v3.avif')} alt="" loading="lazy" decoding="async" />
    </section>
  );
}
