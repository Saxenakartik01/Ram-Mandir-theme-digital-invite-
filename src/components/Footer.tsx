import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../utils/assetUrl';

const WEDDING_TARGET = new Date('2027-01-20T00:00:00+05:30').getTime();

function getRemaining() {
  const diff = Math.max(0, WEDDING_TARGET - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [timeLeft, setTimeLeft] = useState(getRemaining);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    let id: number | null = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeLeft(getRemaining());
          if (id === null) {
            id = window.setInterval(() => setTimeLeft(getRemaining()), 1000);
          }
        } else if (id !== null) {
          window.clearInterval(id);
          id = null;
        }
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (id !== null) window.clearInterval(id);
    };
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <footer ref={footerRef} className="footer-section">
      <img className="footer-background" src={assetUrl('images/footer-bg-clean-v3.avif')} alt="" loading="lazy" decoding="async" />
      <div className="footer-copy">
        <h2>The Countdown<br />to forever begins</h2>
        <p>Our families are excited that you are able to<br className="desktop-break" /> join us in celebrating what we hope will be one<br className="desktop-break" /> of the happiest days of our lives</p>
        <div className="footer-divider" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>
        <div className="footer-countdown" aria-label="Countdown to 20 January">
          <div>
            <strong>{timeLeft.days}</strong>
            <span>DAYS</span>
          </div>
          <div>
            <strong>{pad(timeLeft.hours)}</strong>
            <span>HOURS</span>
          </div>
          <div>
            <strong>{pad(timeLeft.minutes)}</strong>
            <span>MINUTES</span>
          </div>
          <div>
            <strong>{pad(timeLeft.seconds)}</strong>
            <span>SECONDS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
