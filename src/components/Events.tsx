import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../utils/assetUrl';

const events = [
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

export default function Events() {
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const pavilionRef = useRef<HTMLImageElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);

    let raf = 0;
    let cachedTop = el.offsetTop;
    let lastBgY = Number.NaN;
    let lastPavY = Number.NaN;
    const measureTop = () => {
      cachedTop = el.offsetTop;
    };

    const updateScroll = () => {
      raf = 0;
      const bg = backdropRef.current;
      if (!bg) return;
      const rectTop = cachedTop - window.scrollY;
      const progress = Math.min(
        Math.max((window.innerHeight - rectTop) / (window.innerHeight + 600), 0),
        1,
      );
      const bgY = Math.round(progress * 2600) / 10;
      if (bgY !== lastBgY) {
        lastBgY = bgY;
        bg.style.transform = `translate3d(-50%, ${bgY}px, 0)`;
      }
      const pavY = Math.round(progress * 3800) / 10;
      if (pavilionRef.current && pavY !== lastPavY) {
        lastPavY = pavY;
        pavilionRef.current.style.transform = `translate3d(-50%, ${pavY}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measureTop, { passive: true });

    // Smooth damped wheel scrolling inside the event-grid container
    const gridEl = gridRef.current;

    // Observe each event card so cards animate in as they enter the scroll view
    let cardObserver: IntersectionObserver | null = null;
    if (gridEl) {
      const cards = gridEl.querySelectorAll<HTMLElement>('.event-card');
      cardObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-card-visible');
              cardObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 },
      );
      cards.forEach((card) => cardObserver?.observe(card));
    }
    let gridCurrent = gridEl ? gridEl.scrollTop : 0;
    let gridTarget = gridCurrent;
    let gridRaf = 0;
    let gridAnimating = false;
    let gridLastTime = 0;
    let knownMaxScroll = Number.POSITIVE_INFINITY;
    let lastRawMaxScroll = -1;

    const getEffectiveMaxScroll = () => {
      if (!gridEl) return 0;
      const rawMax = gridEl.scrollHeight - gridEl.clientHeight;
      if (rawMax !== lastRawMaxScroll) {
        lastRawMaxScroll = rawMax;
        knownMaxScroll = Number.POSITIVE_INFINITY;
      }
      return Math.min(rawMax, knownMaxScroll);
    };

    const stepGrid = (now: number) => {
      if (!gridEl) return;
      const dt = gridLastTime ? Math.min((now - gridLastTime) / 16.667, 3) : 1;
      gridLastTime = now;
      const ease = 1 - Math.pow(1 - 0.058, dt);
      const diff = gridTarget - gridCurrent;
      gridCurrent += diff * ease;
      const maxScroll = getEffectiveMaxScroll();
      if (Math.abs(diff) < 0.25) {
        gridCurrent = gridTarget;
        gridEl.scrollTop = gridCurrent;
        gridAnimating = false;
        gridRaf = 0;
        gridLastTime = 0;
        return;
      }
      const beforeTop = gridEl.scrollTop;
      gridEl.scrollTop = gridCurrent;
      const afterTop = gridEl.scrollTop;
      // Detect browser subpixel/zoom clamping so scrolling never traps at the boundary
      if (
        (gridTarget >= maxScroll - 0.5 && afterTop === beforeTop && gridCurrent > afterTop + 0.5) ||
        (gridTarget <= 0.5 && afterTop === beforeTop && gridCurrent < afterTop - 0.5)
      ) {
        if (gridTarget >= maxScroll - 0.5) {
          knownMaxScroll = afterTop;
        }
        gridCurrent = afterTop;
        gridTarget = afterTop;
        gridAnimating = false;
        gridRaf = 0;
        gridLastTime = 0;
        return;
      }
      gridRaf = requestAnimationFrame(stepGrid);
    };

    const onGridWheel = (e: WheelEvent) => {
      if (!gridEl || e.ctrlKey || e.metaKey || e.deltaY === 0) return;
      if (window.matchMedia('(pointer: coarse)').matches) return;
      const maxScroll = getEffectiveMaxScroll();
      if (maxScroll <= 2) return;
      const canDown = e.deltaY > 0 && gridEl.scrollTop < maxScroll - 2;
      const canUp = e.deltaY < 0 && gridEl.scrollTop > 2;
      if (!canDown && !canUp) return;

      e.preventDefault();
      e.stopPropagation();
      if (!gridAnimating) {
        gridCurrent = gridEl.scrollTop;
        gridTarget = gridCurrent;
      }
      const rawDelta = e.deltaMode === 1 ? e.deltaY * 28 : e.deltaY;
      const stepDelta = Math.max(-80, Math.min(80, rawDelta * 0.55));
      gridTarget = Math.min(Math.max(gridTarget + stepDelta, 0), maxScroll);
      if (!gridAnimating) {
        gridAnimating = true;
        gridRaf = requestAnimationFrame(stepGrid);
      }
    };

    const onGridScroll = () => {
      if (gridEl && !gridAnimating) {
        gridCurrent = gridEl.scrollTop;
        gridTarget = gridEl.scrollTop;
      }
    };

    if (gridEl) {
      gridEl.addEventListener('wheel', onGridWheel, { passive: false });
      gridEl.addEventListener('scroll', onGridScroll, { passive: true });
    }

    return () => {
      observer.disconnect();
      cardObserver?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measureTop);
      if (raf) cancelAnimationFrame(raf);
      if (gridEl) {
        gridEl.removeEventListener('wheel', onGridWheel);
        gridEl.removeEventListener('scroll', onGridScroll);
      }
      if (gridRaf) cancelAnimationFrame(gridRaf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`events-section${visible ? ' is-visible' : ''}`}
      id="events"
    >
      <img ref={pavilionRef} className="events-top-pavilion" src={assetUrl('images/events-bottom-pavilion.avif')} alt="" loading="lazy" decoding="async" />
      <div ref={backdropRef} className="events-backdrop">
        <img className="events-backdrop-img" src={assetUrl('images/events-peacock-bg-v5.avif')} alt="" loading="lazy" decoding="async" />
      </div>
      <header className="section-heading events-heading">
        <svg className="events-ornament" viewBox="0 0 240 28" aria-hidden="true">
          <path d="M12 14 H92 M148 14 H228" stroke="#c28443" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M120 3 C124 9, 130 12, 136 14 C130 16, 124 19, 120 25 C116 19, 110 16, 104 14 C110 12, 116 9, 120 3 Z" fill="#c28443" fillOpacity="0.22" stroke="#9e602f" strokeWidth="1.2" />
          <circle cx="98" cy="14" r="2.2" fill="#c28443" />
          <circle cx="142" cy="14" r="2.2" fill="#c28443" />
        </svg>
        <h2>A Journey of Celebration</h2>
        <p>Mark Your Calendars, We Can’t Wait to Celebrate</p>
        <span className="events-heading-rule" aria-hidden="true" />
      </header>
      <div className="event-grid-wrap">
        <div className="events-bg-motifs" aria-hidden="true">
          {[0, 1, 2].map((row) => (
            <div className="events-motif-row" key={row}>
              <svg className="motif-sunburst motif-sunburst-left" viewBox="0 0 60 120">
                <g stroke="#c28443" strokeWidth="1" strokeOpacity="0.45">
                  <line x1="0" y1="60" x2="48" y2="60" />
                  <line x1="0" y1="60" x2="44" y2="38" />
                  <line x1="0" y1="60" x2="34" y2="20" />
                  <line x1="0" y1="60" x2="20" y2="8" />
                  <line x1="0" y1="60" x2="44" y2="82" />
                  <line x1="0" y1="60" x2="34" y2="100" />
                  <line x1="0" y1="60" x2="20" y2="112" />
                </g>
                <circle cx="0" cy="60" r="14" fill="rgba(217, 155, 82, 0.28)" />
              </svg>
              <svg className="motif-center-diamond" viewBox="0 0 180 72">
                <path d="M18 36 H54 M126 36 H162" stroke="#c28443" strokeWidth="1" strokeOpacity="0.45" strokeDasharray="2 5" />
                <path d="M90 10 C96 24, 106 31, 120 36 C106 41, 96 48, 90 62 C84 48, 74 41, 60 36 C74 31, 84 24, 90 10 Z" fill="rgba(217, 155, 82, 0.42)" stroke="#c28443" strokeOpacity="0.5" strokeWidth="1" />
                <circle cx="90" cy="36" r="5" fill="#fff4e4" fillOpacity="0.7" />
                <circle cx="90" cy="5" r="2.2" fill="#c28443" fillOpacity="0.65" />
                <circle cx="90" cy="67" r="2.2" fill="#c28443" fillOpacity="0.65" />
                <path d="M46 36 L49 33 L52 36 L49 39 Z M128 36 L131 33 L134 36 L131 39 Z" fill="#c28443" fillOpacity="0.6" />
              </svg>
              <svg className="motif-sunburst motif-sunburst-right" viewBox="0 0 60 120">
                <g stroke="#c28443" strokeWidth="1" strokeOpacity="0.45">
                  <line x1="60" y1="60" x2="12" y2="60" />
                  <line x1="60" y1="60" x2="16" y2="38" />
                  <line x1="60" y1="60" x2="26" y2="20" />
                  <line x1="60" y1="60" x2="40" y2="8" />
                  <line x1="60" y1="60" x2="16" y2="82" />
                  <line x1="60" y1="60" x2="26" y2="100" />
                  <line x1="60" y1="60" x2="40" y2="112" />
                </g>
                <circle cx="60" cy="60" r="14" fill="rgba(217, 155, 82, 0.28)" />
              </svg>
            </div>
          ))}
        </div>
        <div ref={gridRef} className="event-grid">
          {events.map((event, idx) => (
            <article
              className="event-card"
              key={event}
              style={{ transitionDelay: `${(idx % 2) * 0.1}s` }}
            >
              <img className="event-card-bg" src={assetUrl('images/event-card-v6.avif')} alt="" loading="lazy" decoding="async" />
              <div className="event-card-copy">
                <h3>{event}</h3>
                <span className="event-card-divider" aria-hidden="true" />
                <p>20th Jan 2027</p>
                <p className="event-time">6 PM Onwards</p>
                <p>Jaipur, Rajasthan</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="events-bottom-ornament" aria-hidden="true">
        <svg viewBox="0 0 360 64">
          <defs>
            <linearGradient id="evGoldLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#c28443" stopOpacity="0" />
              <stop offset="50%" stopColor="#b97832" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#c28443" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M12 22 H122 M238 22 H348" stroke="url(#evGoldLine)" strokeWidth="1.4" />
          <path d="M124 22 C136 10, 152 12, 162 22 C152 32, 136 34, 124 22 Z" fill="none" stroke="#c28443" strokeWidth="1.3" />
          <path d="M236 22 C224 10, 208 12, 198 22 C208 32, 224 34, 236 22 Z" fill="none" stroke="#c28443" strokeWidth="1.3" />
          <path d="M180 6 C188 15, 192 21, 180 30 C168 21, 172 15, 180 6 Z" fill="#e89a78" fillOpacity="0.45" stroke="#9e602f" strokeWidth="1.2" />
          <path d="M167 22 C173 18, 177 20, 180 30 C172 30, 168 27, 167 22 Z" fill="#f3c19d" fillOpacity="0.5" stroke="#b97832" strokeWidth="1.1" />
          <path d="M193 22 C187 18, 183 20, 180 30 C188 30, 192 27, 193 22 Z" fill="#f3c19d" fillOpacity="0.5" stroke="#b97832" strokeWidth="1.1" />
          <circle cx="114" cy="22" r="2.2" fill="#b97832" />
          <circle cx="246" cy="22" r="2.2" fill="#b97832" />
          <line x1="154" y1="30" x2="154" y2="42" stroke="#c28443" strokeWidth="1" />
          <circle cx="154" cy="45" r="2.3" fill="#fff7ec" stroke="#c28443" strokeWidth="1" />
          <line x1="180" y1="32" x2="180" y2="50" stroke="#c28443" strokeWidth="1.1" />
          <path d="M180 51 L184 57 L180 62 L176 57 Z" fill="#d99b52" stroke="#9e602f" strokeWidth="1" />
          <line x1="206" y1="30" x2="206" y2="42" stroke="#c28443" strokeWidth="1" />
          <circle cx="206" cy="45" r="2.3" fill="#fff7ec" stroke="#c28443" strokeWidth="1" />
        </svg>
      </div>
      <div className="events-stage-frame">
        <img className="events-bottom-stage" src={assetUrl('images/events-bottom-stage.avif')} alt="" loading="lazy" decoding="async" />
      </div>
    </section>
  );
}
