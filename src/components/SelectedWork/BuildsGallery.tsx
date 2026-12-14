import React, { useState, useEffect, useRef } from 'react';
import { motion, MotionValue } from 'motion/react';
import { Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { EmailBuild } from '../../data/projects';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface BuildsGalleryProps {
  builds: EmailBuild[];
  brandColor?: string;
  onSelectBuild: (build: EmailBuild) => void;
  imageScale?: MotionValue<number>;
}

const BuildCardItem: React.FC<{
  build: EmailBuild;
  hasTwoBuilds: boolean;
  onSelectBuild: (build: EmailBuild) => void;
  imageScale?: MotionValue<number>;
}> = ({ build, hasTwoBuilds, onSelectBuild, imageScale }) => {
  if (build.isPlaceholder || !build.image) {
    return (
      <div className="rounded-2xl sm:rounded-3xl bg-white/40 border border-slate-300/30 h-[260px] sm:h-[300px] lg:h-[360px] w-full transition-all duration-300 hover:bg-white/60" />
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelectBuild(build)}
      aria-label={`View ${build.title}`}
      className={`build-preview-card group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/60 shadow-xs cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135] ${
        hasTwoBuilds
          ? 'h-[280px] sm:h-[330px] lg:h-[400px]'
          : 'h-[260px] sm:h-[300px] lg:h-[360px]'
      } w-full transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(15,23,42,0.18)]`}
    >
      <div className="w-full h-full overflow-hidden">
        {imageScale ? (
          <motion.img
            src={build.image}
            alt={build.title}
            style={{ scale: imageScale }}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <img
            src={build.image}
            alt={build.title}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
        )}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-y-1 group-hover:translate-y-0 pointer-events-none">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-900/90 text-white backdrop-blur-md shadow-lg border border-white/20 text-[10px] font-mono font-medium">
          <Eye className="w-3 h-3 text-[#C6F135]" />
          <span>View Build</span>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0 pointer-events-none flex items-end">
        <span className="text-[10px] font-mono text-white/95 font-medium truncate drop-shadow-sm bg-slate-900/80 backdrop-blur-md px-2 py-0.5 rounded-lg border border-white/10 max-w-full">
          {build.title}
        </span>
      </div>
    </button>
  );
};

export const BuildsGallery: React.FC<BuildsGalleryProps> = ({
  builds,
  brandColor = '#0F172A',
  onSelectBuild,
  imageScale,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  const realBuilds = builds.filter((b) => !b.isPlaceholder && b.image);
  const visibleBuilds = realBuilds.length > 0 ? realBuilds : builds;

  const isSlider = visibleBuilds.length > 4;
  const visibleCount = isDesktop ? 4 : 2;
  const maxSlideIndex = Math.max(0, visibleBuilds.length - visibleCount);
  const safeSlideIndex = Math.min(slideIndex, maxSlideIndex);

  if (!isSlider) {
    const hasFourBuilds = visibleBuilds.length === 4;
    const hasTwoBuilds = visibleBuilds.length === 2;
    const hasOneBuild = visibleBuilds.length === 1;

    return (
      <div
        className={`grid gap-3 sm:gap-4 ${
          hasFourBuilds
            ? 'grid-cols-2 lg:grid-cols-4'
            : hasTwoBuilds
              ? 'grid-cols-1 sm:grid-cols-2 max-w-[1240px]'
              : hasOneBuild
                ? 'grid-cols-1 max-w-md'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {visibleBuilds.map((build) => (
          <BuildCardItem
            key={build.id}
            build={build}
            hasTwoBuilds={hasTwoBuilds || hasOneBuild}
            onSelectBuild={onSelectBuild}
            imageScale={imageScale}
          />
        ))}
      </div>
    );
  }

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSlideIndex((prev) => Math.max(0, Math.min(prev, maxSlideIndex) - 1));
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSlideIndex((prev) => Math.min(maxSlideIndex, prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 36) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  const rangeStart = safeSlideIndex + 1;
  const rangeEnd = Math.min(visibleBuilds.length, safeSlideIndex + visibleCount);

  return (
    <div className="w-full">
      {/* Slider Viewport */}
      <div
        className="overflow-hidden -mx-1.5 sm:-mx-2 py-1"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <motion.div
          animate={{ x: `-${safeSlideIndex * (100 / visibleCount)}%` }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
          }
          className="flex will-change-transform"
        >
          {visibleBuilds.map((build) => (
            <div
              key={build.id}
              className="w-1/2 lg:w-1/4 shrink-0 px-1.5 sm:px-2"
            >
              <BuildCardItem
                build={build}
                hasTwoBuilds={false}
                onSelectBuild={onSelectBuild}
                imageScale={imageScale}
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Slider Controls Bar */}
      <div className="mt-2.5 sm:mt-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono font-semibold text-slate-600">
            {rangeStart}–{rangeEnd} / {visibleBuilds.length}
          </span>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: maxSlideIndex + 1 }).map((_, dotIdx) => {
              const isDotActive = dotIdx === safeSlideIndex;
              return (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlideIndex(dotIdx);
                  }}
                  aria-label={`Slide to builds ${dotIdx + 1}–${Math.min(visibleBuilds.length, dotIdx + visibleCount)}`}
                  style={isDotActive ? { backgroundColor: brandColor } : undefined}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    isDotActive ? 'w-5' : 'w-1.5 bg-slate-300/80 hover:bg-slate-400'
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            disabled={safeSlideIndex === 0}
            aria-label="Previous builds"
            className="w-8 h-8 rounded-full bg-white/90 border border-slate-200/80 text-slate-700 flex items-center justify-center shadow-xs transition-all cursor-pointer hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={safeSlideIndex >= maxSlideIndex}
            aria-label="Next builds"
            className="w-8 h-8 rounded-full bg-white/90 border border-slate-200/80 text-slate-700 flex items-center justify-center shadow-xs transition-all cursor-pointer hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
