import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Mail } from 'lucide-react';
import { clientProjects, allEmailBuilds, EmailBuild } from '../../data/projects';
import { BuildsGallery } from './BuildsGallery';
import { SectionBadge } from '../UI/SectionBadge';
import { gsap, revealBlock, revealStagger } from '../../animations/gsapConfig';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const ProjectLightbox = lazy(() =>
  import('./ProjectLightbox').then((module) => ({ default: module.ProjectLightbox }))
);

const brandButtonThemes: Record<
  string,
  { gradient: string; ringColor: string; shadow: string; backdropImage: string }
> = {
  nissan: {
    gradient: 'linear-gradient(135deg, #FF1A4B 0%, #C3002F 100%)',
    ringColor: '#FF1A4B',
    shadow: '0 12px 28px -6px rgba(195, 0, 47, 0.45)',
    backdropImage: '/assets/clients/bg-nissan.jpg',
  },
  officeworks: {
    gradient: 'linear-gradient(135deg, #0054B4 0%, #002D72 100%)',
    ringColor: '#0054B4',
    shadow: '0 12px 28px -6px rgba(0, 75, 145, 0.45)',
    backdropImage: '/assets/clients/bg-officeworks.jpg',
  },
  kfc: {
    gradient: 'linear-gradient(135deg, #F5002F 0%, #B8001F 100%)',
    ringColor: '#E4002B',
    shadow: '0 12px 28px -6px rgba(228, 0, 43, 0.45)',
    backdropImage: '/assets/clients/bg-kfc.jpg',
  },
  mitsubishi: {
    gradient: 'linear-gradient(135deg, #27272A 0%, #09090B 100%)',
    ringColor: '#1E293B',
    shadow: '0 12px 28px -6px rgba(15, 23, 42, 0.45)',
    backdropImage: '/assets/clients/bg-mitsubishi.jpg',
  },
};

const CardBackdrop: React.FC<{ id: string; image: string }> = ({ id, image }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        WebkitMaskImage:
          'linear-gradient(to right, transparent 18%, rgba(0,0,0,0.45) 56%, rgba(0,0,0,0.8) 100%)',
        maskImage:
          'linear-gradient(to right, transparent 18%, rgba(0,0,0,0.45) 56%, rgba(0,0,0,0.8) 100%)',
      }}
    >
      <img
        src={image}
        alt=""
        className={`w-full h-full object-cover ${
          id === 'nissan'
            ? 'object-[70%_55%] opacity-55'
            : id === 'officeworks'
              ? 'object-[78%_35%] opacity-45 mix-blend-luminosity'
              : id === 'kfc'
                ? 'object-center translate-x-8 scale-105 opacity-55 mix-blend-luminosity'
                : 'object-[55%_66%] translate-x-10 scale-105 opacity-45 grayscale contrast-110'
        }`}
        loading="lazy"
      />
    </div>
  );
};

const ClientLogoMark: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'nissan':
      return (
        <div className="h-11 sm:h-12 flex items-center">
          <img
            src="/assets/clients/nissan.png"
            alt="Nissan logo"
            loading="lazy"
            decoding="async"
            className="h-11 sm:h-12 w-auto object-contain scale-[1.18] origin-left"
          />
        </div>
      );
    case 'officeworks':
      return (
        <div className="h-11 sm:h-12 flex items-center">
          <img
            src="/assets/clients/officeworks.png"
            alt="Officeworks logo"
            loading="lazy"
            decoding="async"
            className="h-6 sm:h-7 w-auto max-w-[155px] object-contain object-left"
          />
        </div>
      );
    case 'kfc':
      return (
        <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-white shadow-sm flex items-center justify-center p-1 shrink-0 border border-white/80">
          <img
            src="/assets/clients/kfc.png"
            alt="KFC logo"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain"
          />
        </div>
      );
    case 'mitsubishi':
    default:
      return (
        <div className="h-11 sm:h-12 flex items-center">
          <img
            src="/assets/clients/mitsubishi.png"
            alt="Mitsubishi logo"
            loading="lazy"
            decoding="async"
            className="h-11 sm:h-12 w-auto object-contain scale-[1.14] origin-left"
          />
        </div>
      );
  }
};

const getBuildCountLabel = (project: (typeof clientProjects)[number]): string => {
  const firstMetric = project.metrics[0];
  if (
    firstMetric &&
    (firstMetric.label.toLowerCase().includes('build') ||
      firstMetric.label.toLowerCase().includes('template'))
  ) {
    return `${firstMetric.value} ${firstMetric.label}`;
  }
  const realCount = project.builds.filter((b) => !b.isPlaceholder && b.image).length;
  return realCount === 1 ? '1 Case Study' : `${realCount} Builds`;
};

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: '0%',
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0,
  }),
};

export const SelectedWorkHorizontal: React.FC = () => {
  const [activeBuild, setActiveBuild] = useState<EmailBuild | null>(null);
  const [[activeCardIndex, direction], setCardState] = useState<[number, number]>([0, 1]);
  const prefersReducedMotion = usePrefersReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      revealBlock(headerRef.current, { y: 18 });
      revealStagger(
        tabsRef.current?.querySelectorAll('[role="tab"]'),
        tabsRef.current,
        { y: 16, stagger: 0.06 }
      );
      revealBlock(stageRef.current, { y: 20, scale: 0.988, delay: 0.1 });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const activeProject = clientProjects[activeCardIndex];

  const handleSelectClient = (idx: number) => {
    if (idx === activeCardIndex) return;
    setCardState([idx, idx > activeCardIndex ? 1 : -1]);
  };

  const currentIndex = activeBuild
    ? allEmailBuilds.findIndex((b) => b.id === activeBuild.id)
    : 0;

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % allEmailBuilds.length;
    setActiveBuild(allEmailBuilds[nextIdx]);
  };

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + allEmailBuilds.length) % allEmailBuilds.length;
    setActiveBuild(allEmailBuilds[prevIdx]);
  };

  return (
    <section
      ref={sectionRef}
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="py-[100px] bg-white relative overflow-x-clip"
    >
      {/* Section Heading */}
      <div
        ref={headerRef}
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-14 lg:mb-16"
      >
        <SectionBadge label="/ 03 — SELECTED WORK" className="mb-4" />
        <h2
          id="selected-work-heading"
          className="text-2xl sm:text-3xl lg:text-[clamp(1.75rem,2.5vw,2.65rem)] font-bold tracking-tight text-slate-900 leading-[1.15] mb-4"
        >
          Real projects. Real impact.
        </h2>
        <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-3xl">
          A few products, workflows and interfaces I&apos;ve helped make clearer.
        </p>
      </div>

      {/* Client Quick-Navigation Buttons (Logo + Name + Build Count) */}
      <div ref={tabsRef} className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 sm:mb-6">
        <div
          role="tablist"
          aria-label="Navigate client projects"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3"
        >
          {clientProjects.map((project, idx) => {
            const isActive = idx === activeCardIndex;
            const btnTheme = brandButtonThemes[project.id] ?? brandButtonThemes.nissan;

            return (
              <button
                key={project.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSelectClient(idx)}
                style={{
                  background: btnTheme.gradient,
                  boxShadow: isActive
                    ? `0 0 0 2px #FFFFFF, 0 0 0 4px ${btnTheme.ringColor}, ${btnTheme.shadow}`
                    : '0 6px 18px -6px rgba(15, 23, 42, 0.22)',
                }}
                className={`group relative overflow-hidden flex flex-col justify-between gap-2 px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl sm:rounded-[20px] text-left transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'scale-[1.01]'
                    : 'opacity-95 hover:opacity-100 hover:-translate-y-0.5'
                }`}
              >
                <CardBackdrop id={project.id} image={btnTheme.backdropImage} />

                <div className="relative z-10 w-full pr-7">
                  <ClientLogoMark id={project.id} />
                </div>

                {isActive && (
                  <span
                    style={{ color: btnTheme.ringColor }}
                    className="absolute top-3 right-3 z-10 w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0 shadow-xs"
                  >
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                )}

                <div className="relative z-10 min-w-0 w-full flex flex-col items-start gap-1.5">
                  <div className="text-[13px] sm:text-sm font-bold text-white leading-snug">
                    {project.client}
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/20 backdrop-blur-xs border border-white/15 text-[11px] font-medium text-white/95">
                    <Mail className="w-3 h-3 text-white/90 shrink-0" />
                    <span>{getBuildCountLabel(project)}</span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Slide Stage (fits active card height with zero extra whitespace) */}
      <div
        ref={stageRef}
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative overflow-x-clip py-2"
      >
        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <motion.div
            key={activeProject.id}
            role="tabpanel"
            custom={direction}
            variants={prefersReducedMotion ? undefined : slideVariants}
            initial={prefersReducedMotion ? false : 'enter'}
            animate="center"
            exit={prefersReducedMotion ? undefined : 'exit'}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
            }
            style={{ backgroundColor: activeProject.cardTheme.bgColor }}
            className={`flex flex-col relative w-full rounded-[28px] sm:rounded-[36px] lg:rounded-[40px] border ${activeProject.cardTheme.border} pt-4 sm:pt-5 px-5 sm:px-7 lg:px-8 pb-5 sm:pb-6 lg:pb-7 shadow-[0_24px_50px_-12px_rgba(15,23,42,0.12),0_8px_20px_-4px_rgba(15,23,42,0.05)] will-change-transform`}
          >
            {/* Eyebrow Label & Metrics Pill */}
            <div className="flex items-center justify-between gap-4 mb-1.5 sm:mb-2">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-slate-800 uppercase">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: activeProject.cardTheme.brandColor || '#C6F135' }}
                />
                0{activeCardIndex + 1} · {activeProject.client}
              </span>
              <span className="px-3 py-0.5 sm:py-1 rounded-full text-xs font-mono font-bold uppercase bg-white/90 border border-slate-200/80 text-slate-800 shadow-xs">
                {activeProject.metrics[0].value} {activeProject.metrics[0].label}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 mb-1.5">
              {activeProject.title}
            </h3>

            {/* Description */}
            <p className="text-xs sm:text-sm lg:text-base text-slate-600 max-w-3xl leading-relaxed mb-3.5 sm:mb-4 line-clamp-2 sm:line-clamp-none font-normal">
              {activeProject.description}
            </p>

            {/* Visual Cards Grid / Slider (> 4 builds) */}
            <BuildsGallery
              builds={activeProject.builds}
              brandColor={activeProject.cardTheme.brandColor}
              onSelectBuild={setActiveBuild}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full Image Lightbox (lazy-loaded on first build selection) */}
      {activeBuild !== null && (
        <Suspense fallback={null}>
          <ProjectLightbox
            project={activeBuild}
            currentIndex={currentIndex}
            totalCount={allEmailBuilds.length}
            onClose={() => setActiveBuild(null)}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        </Suspense>
      )}
    </section>
  );
};
