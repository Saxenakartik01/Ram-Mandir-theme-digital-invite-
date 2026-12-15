import { useEffect, useRef, useState } from 'react';
import SkyBirds from './SkyBirds';
import { playMandirBellSound } from '../utils/sound';

interface IntroPageProps {
  onOpenStart: () => void;
  onHeroReveal: () => void;
  onComplete: () => void;
}

export default function IntroPage({ onOpenStart, onHeroReveal, onComplete }: IntroPageProps) {
  const [phase, setPhase] = useState<'idle' | 'opening' | 'fading'>('idle');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleOpen = () => {
    if (phase !== 'idle') return;

    playMandirBellSound(0.38);
    onOpenStart();
    setPhase('opening');

    const revealTimer = window.setTimeout(() => {
      setPhase('fading');
      onHeroReveal();
    }, 1250);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 2500);

    timersRef.current.push(revealTimer, doneTimer);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  const isOpening = phase !== 'idle';

  return (
    <div
      className={`intro-overlay${isOpening ? ' is-opening' : ''}${phase === 'fading' ? ' is-fading' : ''}`}
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label="Tap anywhere to open wedding invitation"
    >
      <div className="intro-column">
        <div className="intro-zoom-wrap">
          <div className="intro-ambient-stage">
            <div className="intro-scene">
              <img
                className="intro-bg-img"
                src="/images/intro-gate-bg.avif"
                alt="Temple wedding entrance gate"
                fetchPriority="high"
              />
              <SkyBirds className="intro-birds" />
              <img
                className={`intro-bell intro-bell-left${isOpening ? ' is-ringing' : ''}`}
                src="/images/intro-bell-left.avif"
                alt=""
                aria-hidden="true"
              />
              <img
                className={`intro-bell intro-bell-right${isOpening ? ' is-ringing' : ''}`}
                src="/images/intro-bell-right.avif"
                alt=""
                aria-hidden="true"
              />
              <div className={`intro-couple-names${isOpening ? ' is-hidden' : ''}`}>
                <span>Rohan</span>
                <em>weds</em>
                <span>Sapna</span>
              </div>
            </div>
            <img
              className="intro-floor-ext"
              src="/images/intro-floor-ext.avif"
              alt=""
              aria-hidden="true"
            />
          </div>
        </div>

        <div className={`intro-tap-hint${isOpening ? ' is-hidden' : ''}`} aria-hidden="true">
          <span>Tap to Enter</span>
        </div>
      </div>
    </div>
  );
}
