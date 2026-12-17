import { useEffect, useRef } from 'react';
import Patrika from './Patrika';
import SkyBirds from './SkyBirds';
import { playMandirBellSound } from '../utils/sound';
import { assetUrl } from '../utils/assetUrl';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mountainRef = useRef<HTMLImageElement>(null);

  const playBellSound = () => playMandirBellSound(0.32);

  useEffect(() => {
    let raf = 0;
    let lastMtnY = Number.NaN;
    const update = () => {
      raf = 0;
      const y = Math.min(
        Math.max(window.scrollY || 0, 0),
        1000,
      );
      const mtnY = Math.round((-55 - y * 0.35) * 10) / 10;
      if (mountainRef.current && mtnY !== lastMtnY) {
        lastMtnY = mtnY;
        mountainRef.current.style.transform = `translate3d(0, ${mtnY}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    const heroEl = sectionRef.current;
    let heroObserver: IntersectionObserver | null = null;
    if (heroEl) {
      heroObserver = new IntersectionObserver(
        ([entry]) => {
          heroEl.classList.toggle('is-paused', !entry.isIntersecting);
        },
        { threshold: 0 },
      );
      heroObserver.observe(heroEl);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
      heroObserver?.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className="hero-section" id="home">
      <img className="hero-sky-cloud" src={assetUrl('images/hero-cloud-v5.avif')} alt="" aria-hidden="true" />
      <SkyBirds className="hero-birds" />
      <img className="hero-top-arch" src={assetUrl('images/hero-top-arch.avif')} alt="" aria-hidden="true" />
      <button
        type="button"
        className="hero-hanging-bell hero-bell-left"
        aria-label="Ring left temple bell"
        onClick={playBellSound}
      >
        <img src={assetUrl('images/hero-hanging-bell-v2.avif')} alt="" decoding="async" />
      </button>
      <button
        type="button"
        className="hero-hanging-bell hero-bell-right"
        aria-label="Ring right temple bell"
        onClick={playBellSound}
      >
        <img src={assetUrl('images/hero-hanging-bell-v2.avif')} alt="" decoding="async" />
      </button>
      <div className="hero-content">
        <div className="hero-names"><span>Rohan</span><em>weds</em><span>Sapna</span></div>
      </div>
      <div className="hero-temple-wrap">
        <img ref={mountainRef} className="hero-mountain-bg" src={assetUrl('images/hero-mountain-bg-v3.avif')} alt="" aria-hidden="true" decoding="async" />
        <div className="hero-temple-flag" aria-hidden="true">
          <svg className="temple-flag-pole" viewBox="0 0 14 54">
            <defs>
              <linearGradient id="goldPole" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9e6014" />
                <stop offset="45%" stopColor="#ffe28a" />
                <stop offset="100%" stopColor="#b5711d" />
              </linearGradient>
            </defs>
            <rect x="5" y="5" width="3.6" height="48" rx="1.8" fill="url(#goldPole)" />
            <circle cx="6.8" cy="4" r="2.8" fill="#ffd978" stroke="#9e6014" strokeWidth="0.8" />
          </svg>
          <img className="temple-flag-img" src={assetUrl('images/temple-flag-v2.webp')} alt="" decoding="async" />
        </div>
        <img className="hero-art-bottom" src={assetUrl('images/hero-bottom-v18.webp')} alt="Temple wedding backdrop" decoding="async" />
        <Patrika />
      </div>
    </section>
  );
}
