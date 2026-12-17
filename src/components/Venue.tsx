const address = 'Jaipur, Rajasthan, India';
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=26.9124%2C75.7873';

export default function Venue() {
  const copyAddress = async () => {
    try { await navigator.clipboard.writeText(address); window.alert('Address copied.'); }
    catch { window.alert('Unable to copy automatically. Please select the address and copy it.'); }
  };

  return (
    <section className="venue-section" id="venue">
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
