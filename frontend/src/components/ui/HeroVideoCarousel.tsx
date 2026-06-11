import { useState, useRef, useEffect, useCallback } from 'react';
import vid1 from '../videos/13691993_1920_1080_25fps.mp4';
import vid2 from '../videos/13692001_1920_1080_25fps.mp4';
import vid3 from '../videos/13692024_1920_1080_25fps.mp4';

const VIDEOS = [vid1, vid2, vid3];
const SLIDE_DURATION = 6000; // 6 seconds per video
const TRANSITION_DURATION = 1200; // 1.2s crossfade

export default function HeroVideoCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Start progress bar animation
  const startProgress = useCallback(() => {
    setProgress(0);
    if (progressRef.current) clearInterval(progressRef.current);

    const step = 50; // update every 50ms
    let elapsed = 0;
    progressRef.current = setInterval(() => {
      elapsed += step;
      setProgress(Math.min((elapsed / SLIDE_DURATION) * 100, 100));
    }, step);
  }, []);

  // Transition to next video
  const goToNext = useCallback(() => {
    if (isTransitioning) return;

    const next = (currentIndex + 1) % VIDEOS.length;
    setNextIndex(next);
    setIsTransitioning(true);

    // Prepare & play next video
    const nextVideo = videoRefs.current[next];
    if (nextVideo) {
      nextVideo.currentTime = 0.5; // Skip initial blurry frame
      nextVideo.play().catch(() => {});
    }

    // After transition completes, swap
    setTimeout(() => {
      // Pause the old video
      const oldVideo = videoRefs.current[currentIndex];
      if (oldVideo) oldVideo.pause();

      setCurrentIndex(next);
      setNextIndex(null);
      setIsTransitioning(false);
      startProgress();
    }, TRANSITION_DURATION);
  }, [currentIndex, isTransitioning, startProgress]);

  // Go to specific slide
  const goToSlide = useCallback((index: number) => {
    if (isTransitioning || index === currentIndex) return;

    setNextIndex(index);
    setIsTransitioning(true);

    const nextVideo = videoRefs.current[index];
    if (nextVideo) {
      nextVideo.currentTime = 0.5;
      nextVideo.play().catch(() => {});
    }

    setTimeout(() => {
      const oldVideo = videoRefs.current[currentIndex];
      if (oldVideo) oldVideo.pause();

      setCurrentIndex(index);
      setNextIndex(null);
      setIsTransitioning(false);
      startProgress();
    }, TRANSITION_DURATION);
  }, [currentIndex, isTransitioning, startProgress]);

  // Auto-advance timer
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(goToNext, SLIDE_DURATION);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [currentIndex, goToNext]);

  // Initial play
  useEffect(() => {
    const firstVideo = videoRefs.current[0];
    if (firstVideo) {
      firstVideo.currentTime = 0.5;
      firstVideo.play().catch(() => {});
    }
    startProgress();

    return () => {
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [startProgress]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* ── Video Layers ── */}
      {VIDEOS.map((video, index) => {
        const isActive = index === currentIndex;
        const isNext = index === nextIndex;
        const isVisible = isActive || isNext;

        return (
          <video
            key={video}
            ref={(el) => { videoRefs.current[index] = el; }}
            src={video}
            muted
            playsInline
            loop
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              opacity: isActive ? 1 : isNext ? 1 : 0,
              zIndex: isNext ? 2 : isActive ? 1 : 0,
              transition: isNext
                ? `opacity ${TRANSITION_DURATION}ms cubic-bezier(0.4, 0, 0.2, 1)`
                : isActive && isTransitioning
                  ? 'none'
                  : `opacity ${TRANSITION_DURATION}ms cubic-bezier(0.4, 0, 0.2, 1)`,
            }}
          />
        );
      })}

      {/* ── Cinematic Overlays ── */}
      {/* Very light gradient – keeps video ~90% visible */}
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
        {VIDEOS.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className="group relative flex items-center cursor-pointer"
            aria-label={`Go to slide ${index + 1}`}
          >
            {/* Track */}
            <div className={`
              h-[3px] rounded-full overflow-hidden transition-all duration-500
              ${index === currentIndex ? 'w-10 bg-white/20' : 'w-3 bg-white/20 hover:bg-white/30'}
            `}>
              {/* Active progress fill */}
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

      {/* ── Ambient glow at the bottom ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 z-[4] pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(10, 10, 10, 0.5) 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
