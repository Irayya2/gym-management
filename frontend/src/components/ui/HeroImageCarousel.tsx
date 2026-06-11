import { useState, useEffect, useCallback } from 'react';
import img1 from './image1.png';
import img2 from './image2.png';
import img3 from './image3.png';

const IMAGES = [img1, img2, img3];
const SLIDE_DURATION = 6000;
const TRANSITION_DURATION = 1200;

export default function HeroImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = { current: null as ReturnType<typeof setTimeout> | null };
  const progressRef = { current: null as ReturnType<typeof setInterval> | null };

  const startProgress = useCallback(() => {
    setProgress(0);
    if (progressRef.current) clearInterval(progressRef.current);
    const step = 50;
    let elapsed = 0;
    progressRef.current = setInterval(() => {
      elapsed += step;
      setProgress(Math.min((elapsed / SLIDE_DURATION) * 100, 100));
    }, step);
  }, []);

  const goToSlide = useCallback((index: number) => {
    if (isTransitioning || index === currentIndex) return;
    setNextIndex(index);
    setIsTransitioning(true);

    setTimeout(() => {
      setCurrentIndex(index);
      setNextIndex(null);
      setIsTransitioning(false);
      startProgress();
    }, TRANSITION_DURATION);
  }, [currentIndex, isTransitioning, startProgress]);

  const goToNext = useCallback(() => {
    if (isTransitioning) return;
    const next = (currentIndex + 1) % IMAGES.length;
    goToSlide(next);
  }, [currentIndex, isTransitioning, goToSlide]);

  // Auto-advance
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(goToNext, SLIDE_DURATION);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [currentIndex, goToNext]);

  // Initial progress
  useEffect(() => {
    startProgress();
    return () => { if (progressRef.current) clearInterval(progressRef.current); };
  }, [startProgress]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* ── Image Layers ── */}
      {IMAGES.map((image, index) => {
        const isActive = index === currentIndex;
        const isNext = index === nextIndex;

        return (
          <div
            key={index}
            className="absolute inset-0 w-full h-full"
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: isActive ? 1 : isNext ? 1 : 0,
              zIndex: isNext ? 2 : isActive ? 1 : 0,
              transition: isNext
                ? `opacity ${TRANSITION_DURATION}ms cubic-bezier(0.4, 0, 0.2, 1)`
                : isActive && isTransitioning
                  ? 'none'
                  : `opacity ${TRANSITION_DURATION}ms cubic-bezier(0.4, 0, 0.2, 1)`,
              // Subtle Ken Burns zoom effect
              transform: isActive && !isTransitioning ? 'scale(1.05)' : 'scale(1)',
              transformOrigin: 'center center',
              transitionProperty: isNext ? 'opacity' : 'opacity, transform',
              transitionDuration: isNext
                ? `${TRANSITION_DURATION}ms`
                : `${TRANSITION_DURATION}ms, ${SLIDE_DURATION}ms`,
              transitionTimingFunction: isNext
                ? 'cubic-bezier(0.4, 0, 0.2, 1)'
                : 'cubic-bezier(0.4, 0, 0.2, 1), linear',
            }}
          />
        );
      })}

      {/* ── Light overlay – keeps images ~90% visible ── */}
      <div
        className="absolute inset-0 z-[3]"
        style={{
          background: `
            linear-gradient(to bottom,
              rgba(0,0,0,0.08) 0%,
              rgba(0,0,0,0.04) 30%,
              rgba(0,0,0,0.04) 50%,
              rgba(0,0,0,0.18) 80%,
              rgba(0,0,0,0.35) 100%
            )
          `,
        }}
      />

      {/* Very subtle vignette */}
      <div
        className="absolute inset-0 z-[3]"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.15) 100%)',
        }}
      />

      {/* ── Slide Indicators ── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[5] flex items-center gap-3">
        {IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className="group relative flex items-center cursor-pointer"
            aria-label={`Go to slide ${index + 1}`}
          >
            <div className={`
              h-[3px] rounded-full overflow-hidden transition-all duration-500
              ${index === currentIndex ? 'w-10 bg-white/20' : 'w-3 bg-white/20 hover:bg-white/30'}
            `}>
              {index === currentIndex && (
                <div
                  className="h-full bg-white rounded-full"
                  style={{
                    width: `${progress}%`,
                    transition: 'width 50ms linear',
                  }}
                />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* ── Bottom fade ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 z-[4] pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(10, 10, 10, 0.5) 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
