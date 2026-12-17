import { useEffect, useRef, useState } from 'react';
import SkyBirds from './SkyBirds';
import { playMandirBellSound } from '../utils/sound';
import { assetUrl } from '../utils/assetUrl';

interface IntroPageProps {
  onOpenStart: () => void;
  onHeroReveal: () => void;
  onComplete: () => void;
}

export default function IntroPage({ onOpenStart, onHeroReveal, onComplete }: IntroPageProps) {
  const [phase, setPhase] = useState<'idle' | 'opening' | 'fading'>('idle');
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const revealedRef = useRef(false);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const triggerReveal = () => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setPhase('fading');
    onHeroReveal();

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1250);
    timersRef.current.push(doneTimer);
  };

  const handleOpen = () => {
    if (phase !== 'idle') return;

    playMandirBellSound(0.38);
    onOpenStart();
    setPhase('opening');

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch(() => {
          // Fallback timer below will still reveal the invitation
        });
      }
    }

    // Fallback reveal in case video playback stalls or is blocked
    const fallbackRevealTimer = window.setTimeout(() => {
      triggerReveal();
    }, 3200);

    timersRef.current.push(fallbackRevealTimer);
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
        <div className="intro-scene">
          <video
            ref={videoRef}
            className="intro-video"
            src={assetUrl('video/intro-entrance.webm')}
            poster={assetUrl('images/intro-poster.webp')}
            playsInline
            muted
            preload="none"
            aria-label="Temple wedding entrance"
            onTimeUpdate={(e) => {
              const vid = e.currentTarget;
              if (vid.duration && vid.currentTime >= vid.duration - 1.0) {
                triggerReveal();
              }
            }}
            onEnded={triggerReveal}
            onError={triggerReveal}
          />
          <SkyBirds className="intro-birds" />
          <button
            type="button"
            className="hero-hanging-bell hero-bell-left"
            aria-label="Ring left temple bell"
            onClick={(e) => {
              e.stopPropagation();
              playMandirBellSound(0.32);
            }}
          >
            <img src={assetUrl('images/hero-hanging-bell-v2.avif')} alt="" decoding="async" />
          </button>
          <button
            type="button"
            className="hero-hanging-bell hero-bell-right"
            aria-label="Ring right temple bell"
            onClick={(e) => {
              e.stopPropagation();
              playMandirBellSound(0.32);
            }}
          >
            <img src={assetUrl('images/hero-hanging-bell-v2.avif')} alt="" decoding="async" />
          </button>
          <div className={`intro-couple-names${isOpening ? ' is-hidden' : ''}`}>
            <span>Rohan</span>
            <em>weds</em>
            <span>Sapna</span>
          </div>
        </div>

        <div className={`intro-tap-hint${isOpening ? ' is-hidden' : ''}`} aria-hidden="true">
          <span>Tap to Enter</span>
        </div>
      </div>
    </div>
  );
}
