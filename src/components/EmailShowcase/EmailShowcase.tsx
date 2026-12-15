import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Layers,
  Monitor,
  MousePointerClick,
  Sun,
} from 'lucide-react';
import { emailProjects } from '../../data/emailProjects';
import { SectionBadge } from '../UI/SectionBadge';
import { TactileButton } from '../UI/TactileButton';
import { gsap } from '../../animations/gsapConfig';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const ROTATION_INTERVAL = 6000;

const showcaseCapabilities = [
  {
    icon: Code2,
    title: 'Custom HTML Email Development',
    description:
      'Hand-coded email templates built with email-safe HTML and CSS, focusing on performance, maintainability and consistent rendering.',
  },
  {
    icon: Layers,
    title: 'Responsive Email Development',
    description:
      'Mobile-first email layouts that adapt to different screen sizes, devices and email clients.',
  },
  {
    icon: Sun,
    title: 'Dark & Light Mode Optimisation',
    description:
      'Email styling designed to maintain visual consistency across light and dark viewing environments.',
  },
  {
    icon: Monitor,
    title: 'Outlook Compatibility',
    description:
      'Specialised development techniques and fallbacks to address Outlook rendering limitations and desktop-specific behaviour.',
  },
  {
    icon: MousePointerClick,
    title: 'Interactive Email Experiences',
    description:
      'Advanced email interactions, including AMP for Email, interactive modules, hotspots and progressive enhancement with graceful fallbacks.',
  },
  {
    icon: CheckCircle2,
    title: 'Email Testing & Quality Assurance',
    description:
      'Cross-client testing, rendering validation and troubleshooting using tools such as Litmus and Email on Acid.',
  },
];

export const EmailShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = usePrefersReducedMotion();
  const activeProject = emailProjects[activeIndex];

  // Defer upcoming GIF preload until user approaches this section
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEnteredView) return;
    const nextProject = emailProjects[(activeIndex + 1) % emailProjects.length];
    if (!nextProject) return;
    const img = new Image();
    img.src = nextProject.image;
  }, [hasEnteredView, activeIndex]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
            clearProps: 'transform',
          }
        );
      }

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
            clearProps: 'transform',
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Gentle auto-rotation across interactive GIF demos (resets on click, pauses on hover)
  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % emailProjects.length);
    }, ROTATION_INTERVAL);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, prefersReducedMotion]);

  const handleSelectProject = (idx: number) => {
    setActiveIndex(idx);
  };

  const handlePrev = () => {
    setActiveIndex((current) => (current - 1 + emailProjects.length) % emailProjects.length);
  };

  const handleNext = () => {
    setActiveIndex((current) => (current + 1) % emailProjects.length);
  };

  const handleImageError = (id: string) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      ref={sectionRef}
      id="email-showcase"
      aria-labelledby="email-showcase-heading"
      className="py-[100px] bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Standardized Full-Width Section Header */}
        <div ref={headerRef} className="mb-12 sm:mb-14 lg:mb-16">
          <SectionBadge label="/ 02 — EMAIL DEVELOPMENT" className="mb-4" />
          <h2
            id="email-showcase-heading"
            className="text-3xl sm:text-4xl lg:text-[clamp(2.1rem,2.9vw,3.25rem)] font-bold tracking-tight text-slate-900 leading-[1.08] mb-4"
          >
            Building email experiences that work{' '}
            <span className="italic text-slate-900 px-1 -mx-1 bg-[linear-gradient(to_top,rgba(198,241,53,0.7)_36%,transparent_36%)]">
              beyond the design file.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            I transform Figma designs and marketing concepts into responsive, production-ready HTML
            email campaigns. With a strong understanding of email client limitations, rendering
            inconsistencies and platform-specific requirements, I build emails that maintain their
            intended design and functionality across different environments.
          </p>
        </div>

        {/* Main 2-Column Layout */}
        <div
          ref={contentRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center"
        >
          {/* Left Column: 1-Col Capabilities + CTA */}
          <div className="lg:col-span-5 lg:self-center">
            <div className="grid grid-cols-1 gap-4 sm:gap-5">
              {showcaseCapabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3.5 group">
                    <div className="w-10 h-10 rounded-xl bg-[#C6F135]/25 border border-[#C6F135]/60 flex items-center justify-center text-[#0F172A] shrink-0 transition-transform duration-200 group-hover:scale-105">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight mb-0.5">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 sm:mt-8">
              <TactileButton
                variant="lime"
                size="lg"
                href="#selected-work"
                icon="arrow-right"
                className="text-sm sm:text-base font-semibold px-6 py-3.5"
              >
                View more email work
              </TactileButton>
            </div>
          </div>

          {/* Right Column: Smooth Interactive GIF Slider */}
          <div className="lg:col-span-7">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)]"
            >
              <div className="flex items-center justify-between gap-4 mb-3">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  Selected email experiences
                </h3>
                <span className="text-xs font-mono font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full shrink-0 tabular-nums">
                  {activeProject.number} / 0{emailProjects.length}
                </span>
              </div>

              {/* Active Slide Heading & Explanatory Copy (Smooth crossfade, zero layout jump) */}
              <div className="mb-4 pb-4 border-b border-slate-100 min-h-[72px] sm:min-h-[60px] flex items-center">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeProject.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-start gap-3 w-full"
                  >
                    <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-[#C6F135]/35 border border-[#C6F135]/70 text-xs font-mono font-bold text-slate-900 shrink-0 mt-0.5 tabular-nums">
                      {activeProject.number}
                    </span>
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                        {activeProject.title}
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                        {activeProject.description}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Smooth Horizontal Sliding GIF Stage */}
              <div className="relative group rounded-2xl overflow-hidden bg-slate-950 p-2 sm:p-3 border border-slate-900/80">
                <div className="relative w-full h-[320px] sm:h-[390px] lg:h-[430px] rounded-xl overflow-hidden">
                  <div
                    className={`flex h-full w-full ${
                      prefersReducedMotion
                        ? ''
                        : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform'
                    }`}
                    style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                  >
                    {emailProjects.map((project, idx) => {
                      const isActive = idx === activeIndex;
                      const shouldLoad = idx === 0 || hasEnteredView || Math.abs(idx - activeIndex) <= 1;

                      return (
                        <div
                          key={project.id}
                          aria-hidden={!isActive}
                          className="w-full h-full shrink-0 flex items-center justify-center px-1"
                        >
                          {!imageErrors[project.id] ? (
                            <img
                              src={shouldLoad ? project.image : undefined}
                              alt={project.title}
                              onError={() => handleImageError(project.id)}
                              className={`max-w-full max-h-full w-auto h-full object-contain rounded-xl select-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                isActive ? 'opacity-100 scale-100' : 'opacity-40 scale-[0.96]'
                              }`}
                              loading={idx === 0 ? 'eager' : 'lazy'}
                              decoding="async"
                            />
                          ) : (
                            <div className="p-8 text-center flex flex-col items-center justify-center">
                              <p className="text-slate-400 text-xs font-mono mb-2">
                                Asset unavailable: {project.image}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handlePrev}
                    title="Previous preview"
                    aria-label="Previous preview"
                    className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white/85 hover:text-white backdrop-blur-md border border-white/15 flex items-center justify-center opacity-80 group-hover:opacity-100 hover:scale-105 transition-all shadow-md cursor-pointer z-10"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    title="Next preview"
                    aria-label="Next preview"
                    className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white/85 hover:text-white backdrop-blur-md border border-white/15 flex items-center justify-center opacity-80 group-hover:opacity-100 hover:scale-105 transition-all shadow-md cursor-pointer z-10"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>

                  <div className="absolute bottom-2 sm:bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 z-10">
                    {emailProjects.map((project, idx) => {
                      const isCurrent = idx === activeIndex;
                      return (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => handleSelectProject(idx)}
                          title={`Go to ${project.title}`}
                          aria-label={`Go to ${project.title}`}
                          className={`transition-all duration-300 rounded-full cursor-pointer ${
                            isCurrent
                              ? 'w-5 h-1.5 bg-[#C6F135]'
                              : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/80'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
