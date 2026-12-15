import { useEffect, useRef } from 'react';

const galleryImages = [
  'https://images.unsplash.com/photo-1788952138972-77f923c29a4c?w=420&q=80&fm=avif',
  'https://images.unsplash.com/photo-1774814324523-70073c02e6ad?w=420&q=80&fm=avif',
  'https://images.unsplash.com/photo-1519741414274-5b1ee71137fa?w=420&q=80&fm=avif',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=420&q=80&fm=avif',
  'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=420&q=80&fm=avif',
];

export default function Gallery() {
  const scrollerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let rafId = 0;
    let lastTime = 0;
    let isDragging = false;
    let isVisible = false;
    let startX = 0;
    let startScroll = 0;
    let virtualScroll = el.scrollLeft;
    let halfWidth = el.scrollWidth / 2;
    let pauseUntil = 0;

    const updateHalfWidth = () => {
      halfWidth = el.scrollWidth / 2;
    };
    const resizeObs = new ResizeObserver(updateHalfWidth);
    resizeObs.observe(el);

    const wrapScroll = () => {
      if (halfWidth <= 0) return;
      if (virtualScroll >= halfWidth) {
        virtualScroll -= halfWidth;
        el.scrollLeft = virtualScroll;
      } else if (virtualScroll < 0) {
        virtualScroll += halfWidth;
        el.scrollLeft = virtualScroll;
      }
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      const dt = lastTime ? Math.min((now - lastTime) / 16.667, 3) : 1;
      lastTime = now;
      if (!isDragging && now > pauseUntil) {
        virtualScroll += 0.65 * dt;
        wrapScroll();
        el.scrollLeft = virtualScroll;
      }
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          virtualScroll = el.scrollLeft;
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0 },
    );
    observer.observe(el);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else if (isVisible) startLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      virtualScroll = startScroll;
      pauseUntil = performance.now() + 2000;
      el.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      virtualScroll = startScroll - (e.clientX - startX);
      wrapScroll();
      el.scrollLeft = virtualScroll;
      pauseUntil = performance.now() + 2000;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      virtualScroll = el.scrollLeft;
      pauseUntil = performance.now() + 1400;
      if (el.hasPointerCapture(e.pointerId)) {
        el.releasePointerCapture(e.pointerId);
      }
    };

    const onScroll = () => {
      if (!isDragging && halfWidth > 0) {
        const cur = el.scrollLeft;
        if (cur >= halfWidth) {
          virtualScroll = cur - halfWidth;
          el.scrollLeft = virtualScroll;
        }
      }
    };

    const onTouchStart = () => {
      pauseUntil = performance.now() + 2000;
    };

    document.addEventListener('visibilitychange', onVisibility);
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointercancel', onPointerUp);
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      stopLoop();
      observer.disconnect();
      resizeObs.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointercancel', onPointerUp);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      ref={scrollerRef}
      className="gallery-section"
      id="gallery"
      aria-label="Wedding photo gallery"
    >
      <div className="gallery-strip">
        {[...galleryImages, ...galleryImages].map((image, index) => (
          <img
            key={`${image}-${index}`}
            src={image}
            alt={`Wedding memory ${(index % galleryImages.length) + 1}`}
            loading="eager"
            decoding="async"
            draggable={false}
          />
        ))}
      </div>
    </section>
  );
}
