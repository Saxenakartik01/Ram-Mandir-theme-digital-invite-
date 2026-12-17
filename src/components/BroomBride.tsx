import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../utils/assetUrl';

interface FlameSpec {
  left: string;
  top: string;
  delay: string;
  heightScale: number;
}

const FLAMES: FlameSpec[] = [
  { left: '11.3%', top: '72%', delay: '0s', heightScale: 0.94 },
  { left: '26.6%', top: '72.4%', delay: '-0.35s', heightScale: 0.98 },
  { left: '49.2%', top: '72.7%', delay: '-0.7s', heightScale: 1.08 },
  { left: '72.5%', top: '72.4%', delay: '-0.2s', heightScale: 0.98 },
  { left: '88.2%', top: '71.8%', delay: '-0.55s', heightScale: 0.94 },
];

function HangingDiya({ side }: { side: 'left' | 'right' }) {
  const [fireHigh, setFireHigh] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerFireHigh = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setFireHigh(false);
    window.requestAnimationFrame(() => {
      setFireHigh(true);
      timerRef.current = window.setTimeout(() => {
        setFireHigh(false);
        timerRef.current = null;
      }, 3200);
    });
  };

  return (
    <button
      type="button"
      className={`couple-diya couple-diya-${side}${fireHigh ? ' is-fire-high' : ''}`}
      onClick={triggerFireHigh}
      aria-label={`Light ${side} hanging temple diya high`}
      aria-pressed={fireHigh}
    >
      <img src={assetUrl('images/couple-diya-lamp.avif')} alt="" loading="lazy" decoding="async" />
      <span className="diya-ambient-glow" aria-hidden="true" />
      {FLAMES.map((flame, idx) => (
        <span
          key={idx}
          className="diya-flame"
          aria-hidden="true"
          style={{
            left: flame.left,
            top: flame.top,
            animationDelay: flame.delay,
            ['--flame-scale' as string]: flame.heightScale,
          }}
        >
          <span className="diya-flame-aura" />
          <span className="diya-flame-tongue" />
          <span className="diya-flame-spark" />
        </span>
      ))}
    </button>
  );
}

export default function BroomBride() {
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

  return (
    <section ref={sectionRef} className="couple-section" id="couple">
      <HangingDiya side="left" />
      <HangingDiya side="right" />
      <div className="couple-title"><span>Meet the</span><strong>BRIDE &amp; GROOM</strong></div>
      <div className="couple-story-card">
        <svg className="couple-card-frame" viewBox="0 0 340 420" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M170 10 C186 24, 206 32, 224 38 C246 46, 266 60, 278 78 C294 86, 308 104, 312 128 L312 292 C308 316, 294 334, 278 342 C266 360, 246 374, 224 382 C206 388, 186 396, 170 410 C154 396, 134 388, 116 382 C94 374, 74 360, 62 342 C46 334, 32 316, 28 292 L28 128 C32 104, 46 86, 62 78 C74 60, 94 46, 116 38 C134 32, 154 24, 170 10 Z"
            fill="rgba(255, 248, 238, 0.92)"
            stroke="#c28443"
            strokeWidth="2.2"
          />
          <path
            d="M170 22 C184 34, 202 41, 219 47 C239 54, 257 67, 268 83 C283 91, 296 107, 300 130 L300 290 C296 313, 283 329, 268 337 C257 353, 239 366, 219 373 C202 379, 184 386, 170 398 C156 386, 138 379, 121 373 C101 366, 83 353, 72 337 C57 329, 44 313, 40 290 L40 130 C44 107, 57 91, 72 83 C83 67, 101 54, 121 47 C138 41, 156 34, 170 22 Z"
            fill="none"
            stroke="#d9a86c"
            strokeWidth="1.1"
          />
          <path
            d="M170 48 C176 58, 182 64, 170 72 C158 64, 164 58, 170 48 Z M158 66 C163 63, 167 65, 170 72 C164 73, 159 71, 158 66 Z M182 66 C177 63, 173 65, 170 72 C176 73, 181 71, 182 66 Z"
            fill="#d9895b"
            fillOpacity="0.45"
            stroke="#9e602f"
            strokeWidth="1.1"
          />
          <line x1="88" y1="90" x2="252" y2="90" stroke="#c28443" strokeWidth="1" strokeOpacity="0.55" />
          <circle cx="170" cy="90" r="2.6" fill="#9e602f" />
          <line x1="88" y1="332" x2="252" y2="332" stroke="#c28443" strokeWidth="1" strokeOpacity="0.55" />
          <g stroke="#c28443" strokeWidth="1" strokeOpacity="0.65">
            <line x1="170" y1="332" x2="170" y2="366" />
            <line x1="170" y1="332" x2="152" y2="362" />
            <line x1="170" y1="332" x2="188" y2="362" />
            <line x1="170" y1="332" x2="136" y2="354" />
            <line x1="170" y1="332" x2="204" y2="354" />
          </g>
          <circle cx="170" cy="332" r="2.6" fill="#9e602f" />
        </svg>
        <div className="couple-story">
          Our hearts are full and our smiles wide as we begin forever together. Ready to make memories that last a lifetime, this day would be incomplete without you by our side—come celebrate our love, share our joy, and make it unforgettable!
        </div>
      </div>
      <div className="couple-divider" aria-hidden="true">
        <img src={assetUrl('images/events-divider-v3.avif')} alt="" loading="lazy" decoding="async" />
      </div>
    </section>
  );
}
