import { useEffect, useRef } from 'react';

const address = 'Jaipur, Rajasthan, India';
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=26.9124%2C75.7873';

export default function Venue() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle('is-paused', !entry.isIntersecting);
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const copyAddress = async () => {
    try { await navigator.clipboard.writeText(address); window.alert('Address copied.'); }
    catch { window.alert('Unable to copy automatically. Please select the address and copy it.'); }
  };

  return (
    <section ref={sectionRef} className="venue-section" id="venue">
      <div className="venue-marquee" aria-label="Looking forward to see you">
        <div className="venue-marquee-track">
          <span>Looking forward to see you</span>
          <span aria-hidden="true">•</span>
          <span aria-hidden="true">Looking forward to see you</span>
          <span aria-hidden="true">•</span>
          <span aria-hidden="true">Looking forward to see you</span>
          <span aria-hidden="true">•</span>
          <span aria-hidden="true">Looking forward to see you</span>
          <span aria-hidden="true">•</span>
        </div>
      </div>
      <div className="venue-content">
        <div className="map-panel">
          <iframe title="Wedding venue map" src="https://maps.google.com/maps?q=26.9124,75.7873&z=12&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <a className="map-link" href={mapUrl} target="_blank" rel="noreferrer">Open in Google Maps ↗</a>
        </div>
        <div className="venue-details">
          <div className="address-card">
            <strong>Jaipur, Rajasthan</strong>
            <p>{address}</p>
            <button type="button" onClick={copyAddress} aria-label="Copy address">▢</button>
          </div>
        </div>
      </div>
    </section>
  );
}
