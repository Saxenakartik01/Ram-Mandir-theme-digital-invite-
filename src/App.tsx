import { useEffect, useRef, useState } from 'react';
import IntroPage from './components/IntroPage';
import Hero from './components/Hero';
import Events from './components/Events';
import BroomBride from './components/BroomBride';
import Gallery from './components/Gallery';
import Venue from './components/Venue';
import RSVP from './components/RSVP';
import Footer from './components/Footer';

export default function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const unlockingRef = useRef(false);
  const autoplayTimerRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [heroRevealed, setHeroRevealed] = useState(false);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (autoplayTimerRef.current !== null) {
      window.clearTimeout(autoplayTimerRef.current);
      autoplayTimerRef.current = null;
    }
    if (isPlaying) {
      audio.pause();
    } else {
      audio.muted = false;
      audio.play().catch(() => {
        // Ignore playback errors if interrupted
      });
    }
  };

  const handleIntroOpenStart = () => {
    const audio = audioRef.current;
    if (!audio) return;
    // Unlock HTMLAudioElement during synchronous click gesture so 0.7s delayed autoplay succeeds on iOS/Chrome
    unlockingRef.current = true;
    audio.muted = true;
    const playPromise = audio.play();
    if (playPromise) {
      playPromise
        .then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = false;
          unlockingRef.current = false;
        })
        .catch(() => {
          audio.muted = false;
          unlockingRef.current = false;
        });
    } else {
      audio.pause();
      audio.currentTime = 0;
      audio.muted = false;
      unlockingRef.current = false;
    }
  };

  const handleIntroComplete = () => {
    setIntroDone(true);
    window.scrollTo(0, 0);
    autoplayTimerRef.current = window.setTimeout(() => {
      autoplayTimerRef.current = null;
      const audio = audioRef.current;
      if (!audio) return;
      audio.muted = false;
      audio.play().catch(() => {
        // Autoplay blocked cleanly ignored
      });
    }, 700);
  };

  useEffect(() => {
    return () => {
      if (autoplayTimerRef.current !== null) {
        window.clearTimeout(autoplayTimerRef.current);
      }
    };
  }, []);

  // Lock page scrolling completely until intro page open animation finishes
  useEffect(() => {
    if (introDone) {
      document.documentElement.classList.remove('intro-locked');
      document.body.classList.remove('intro-locked');
      return;
    }

    document.documentElement.classList.add('intro-locked');
    document.body.classList.add('intro-locked');
    window.scrollTo(0, 0);

    const preventScroll = (e: Event) => {
      e.preventDefault();
    };
    const scrollKeys = new Set([
      'ArrowUp',
      'ArrowDown',
      'PageUp',
      'PageDown',
      'Space',
      ' ',
      'Home',
      'End',
    ]);
    const preventKeyScroll = (e: KeyboardEvent) => {
      if (scrollKeys.has(e.key) || scrollKeys.has(e.code)) {
        e.preventDefault();
      }
    };

    window.addEventListener('wheel', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });
    window.addEventListener('keydown', preventKeyScroll, { passive: false });

    return () => {
      document.documentElement.classList.remove('intro-locked');
      document.body.classList.remove('intro-locked');
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);
      window.removeEventListener('keydown', preventKeyScroll);
    };
  }, [introDone]);

  useEffect(() => {
    if (!introDone) return;
    // Only apply damped wheel smoothing on fine-pointer (mouse/desktop) devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = 0;
    let isAnimating = false;
    let lastTime = 0;

    const step = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 16.667, 3) : 1;
      lastTime = now;
      const ease = 1 - Math.pow(1 - 0.072, dt);
      const diff = targetY - currentY;
      currentY += diff * ease;
      if (Math.abs(diff) < 0.35) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        isAnimating = false;
        rafId = 0;
        lastTime = 0;
        return;
      }
      window.scrollTo(0, currentY);
      rafId = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      const scrollBox = (e.target as HTMLElement | null)?.closest('.event-grid');
      if (scrollBox && scrollBox.scrollHeight > scrollBox.clientHeight) {
        const canScrollDown = e.deltaY > 0 && scrollBox.scrollTop + scrollBox.clientHeight < scrollBox.scrollHeight - 1;
        const canScrollUp = e.deltaY < 0 && scrollBox.scrollTop > 1;
        if (canScrollDown || canScrollUp) return;
      }
      e.preventDefault();
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = currentY;
      }
      const rawDelta = e.deltaMode === 1 ? e.deltaY * 28 : e.deltaY;
      const singleScroll = Math.max(-90, Math.min(90, rawDelta * 0.62));
      targetY = Math.min(Math.max(targetY + singleScroll, 0), maxScroll);
      if (!isAnimating) {
        isAnimating = true;
        rafId = requestAnimationFrame(step);
      }
    };

    const onNativeScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onNativeScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [introDone]);

  return (
    <>
      {!introDone && (
        <IntroPage
          onOpenStart={handleIntroOpenStart}
          onHeroReveal={() => setHeroRevealed(true)}
          onComplete={handleIntroComplete}
        />
      )}
      <main className={`wedding-site${heroRevealed ? ' is-hero-revealed' : ' is-hero-waiting'}`}>
        <Hero />
        <Events />
        <BroomBride />
        <Gallery />
        <Venue />
        <RSVP />
        <Footer />
        <audio
          ref={audioRef}
          src="/audio/wedding-music.mp3"
          loop
          preload="auto"
          onPlay={() => {
            if (!unlockingRef.current) setIsPlaying(true);
          }}
          onPause={() => {
            if (!unlockingRef.current) setIsPlaying(false);
          }}
        />
        {introDone && (
          <button
            type="button"
            className={`music-toggle-btn${isPlaying ? ' is-playing' : ''}`}
            onClick={toggleMusic}
            aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
            aria-pressed={isPlaying}
            title={isPlaying ? 'Pause music' : 'Play music'}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <rect x="6.5" y="5" width="3.8" height="14" rx="1.2" />
                <rect x="13.7" y="5" width="3.8" height="14" rx="1.2" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5-11-6.5z" />
              </svg>
            )}
          </button>
        )}
      </main>
    </>
  );
}
