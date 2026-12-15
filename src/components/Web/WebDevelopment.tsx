import React, { useEffect, useRef } from 'react';
import {
  Blocks,
  Check,
  Code2,
  Layers,
  Layout,
  LayoutGrid,
  Settings,
  Wrench,
} from 'lucide-react';
import {
  SiBootstrap,
  SiCss,
  SiHtml5,
  SiJavascript,
  SiTailwindcss,
  SiWordpress,
} from 'react-icons/si';
import { SectionBadge } from '../UI/SectionBadge';
import { gsap } from '../../animations/gsapConfig';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const stackIcons = [
  {
    name: 'HTML5',
    icon: SiHtml5,
    color: 'text-[#E34F26]',
    pos: '-top-2 left-1 sm:left-2',
    rot: '-rotate-6',
  },
  {
    name: 'CSS3',
    icon: SiCss,
    color: 'text-[#1572B6]',
    pos: 'top-[42%] -left-2 sm:-left-1',
    rot: 'rotate-3',
  },
  {
    name: 'Bootstrap',
    icon: SiBootstrap,
    color: 'text-[#7952B3]',
    pos: '-bottom-2 left-2 sm:left-4',
    rot: '-rotate-6',
  },
  {
    name: 'WordPress',
    icon: SiWordpress,
    color: 'text-[#21759B]',
    pos: '-top-4 right-20 sm:right-24',
    rot: 'rotate-6',
  },
  {
    name: 'Tailwind CSS',
    icon: SiTailwindcss,
    color: 'text-[#06B6D4]',
    pos: 'top-6 right-0 sm:right-1',
    rot: '-rotate-3',
  },
  {
    name: 'JavaScript',
    icon: SiJavascript,
    color: 'text-[#EAB308]',
    pos: '-bottom-2 right-2 sm:right-4',
    rot: 'rotate-6',
  },
];

const stackChecklist = [
  'HTML / CSS',
  'Bootstrap',
  'Tailwind CSS',
  'JavaScript',
  'PHP / WordPress',
];

const landingFeatures = [
  'Figma to HTML implementation',
  'Responsive (Bootstrap / Tailwind CSS)',
  'Interactive UI with JavaScript',
];

const wordpressFeatures = [
  'Custom theme development\n(ACF / SCF)',
  'Elementor & WPBakery',
  'Website maintenance & troubleshooting',
];

const webCapabilities = [
  { icon: Code2, label: 'Custom\nWeb Pages' },
  { icon: Layers, label: 'Responsive\nUI/UX' },
  { icon: SiWordpress, label: 'WordPress\nDevelopment', isBrand: true },
  { icon: LayoutGrid, label: 'ACF / SCF\nIntegration' },
  { icon: Blocks, label: 'Elementor &\nWPBakery' },
  { icon: Settings, label: 'Site\nMaintenance' },
  { icon: Wrench, label: 'Troubleshooting\n& Fixes' },
];

export const WebDevelopment: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = usePrefersReducedMotion();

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

  return (
    <section
      ref={sectionRef}
      id="web-development"
      aria-labelledby="web-dev-heading"
      className="py-[100px] bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Standardized Full-Width Section Header */}
        <div ref={headerRef} className="mb-12 sm:mb-14 lg:mb-16">
          <SectionBadge label="/ 05 — WEB DEVELOPMENT & WORDPRESS" className="mb-4" />
          <h2
            id="web-dev-heading"
            className="text-3xl sm:text-4xl lg:text-[clamp(2.1rem,2.9vw,3.25rem)] font-bold tracking-tight text-slate-900 leading-[1.08] mb-4"
          >
            Beyond email and CRM — full{' '}
            <span className="italic text-slate-900 px-1 -mx-1 bg-[linear-gradient(to_top,rgba(198,241,53,0.7)_36%,transparent_36%)]">
              digital experiences.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            I also build standalone landing pages and WordPress websites, from custom theme
            development to ongoing maintenance and troubleshooting.
          </p>
        </div>

        <div ref={contentRef}>
          {/* Top Stack Pills Strip */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-8 sm:mb-10">
            {stackChecklist.map((item) => (
              <div
                key={item}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#FBFBFB] border border-slate-200/80 shadow-2xs"
              >
                <span className="w-5 h-5 rounded-md bg-[#C6F135]/40 border border-[#C6F135]/75 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-[#0F172A]" strokeWidth={2.75} />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-800">{item}</span>
              </div>
            ))}
          </div>

          {/* Main 2-Column Showcase: Mockup with Floating Icons (Left) + Stacked Feature Cards (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10 sm:mb-12">
            {/* Column 1: Multi-Device Mockup + SVG Lime Blobs + Floating Tech Icons */}
            <div className="lg:col-span-6 relative py-6 sm:py-8">
              {/* Organic Brand Lime SVG Backdrop Shapes */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 580"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -top-4 -bottom-4 -left-3 -right-3 sm:-top-6 sm:-bottom-6 sm:-left-6 sm:-right-6 w-[calc(100%+1.5rem)] sm:w-[calc(100%+3rem)] h-[calc(100%+2rem)] sm:h-[calc(100%+3rem)] z-0"
              >
                <defs>
                  <linearGradient id="web-blob-a" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C6F135" stopOpacity="0.44" />
                    <stop offset="100%" stopColor="#ECFCCB" stopOpacity="0.32" />
                  </linearGradient>
                  <linearGradient id="web-blob-b" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#C6F135" stopOpacity="0.38" />
                    <stop offset="100%" stopColor="#D9F99D" stopOpacity="0.24" />
                  </linearGradient>
                </defs>
                <path
                  d="M95,92 C35,148 14,258 46,356 C78,452 172,530 296,548 C432,568 588,530 742,520 C888,510 982,424 988,308 C994,186 936,52 820,26 C698,-2 590,64 468,54 C338,44 212,4 134,54 C114,66 104,78 95,92 Z"
                  fill="url(#web-blob-a)"
                />
                <path
                  d="M664,44 C746,6 878,-4 940,56 C1002,118 1000,268 952,368 C906,466 802,516 704,484 C612,454 576,330 582,222 C588,128 606,72 664,44 Z"
                  fill="url(#web-blob-b)"
                />
              </svg>

              <div className="relative z-10 px-2 sm:px-8 py-4">
                {/* Floating Tech Stack Badges around Mockup */}
                {stackIcons.map((item, idx) => {
                  const BrandIcon = item.icon;
                  return (
                    <div
                      key={item.name}
                      title={item.name}
                      style={{
                        animationDelay: `${idx * 0.55}s`,
                        animationDuration: `${4.0 + (idx % 3) * 0.65}s`,
                      }}
                      className={`hidden sm:block absolute ${item.pos} z-20 animate-float-bob will-change-transform`}
                    >
                      <div
                        className={`relative overflow-hidden w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-200/90 shadow-[0_14px_32px_rgba(15,23,42,0.14)] flex items-center justify-center transition-transform duration-300 hover:scale-110 ${item.rot}`}
                      >
                        {/* Glossy Diagonal Glare Streak */}
                        <span
                          aria-hidden="true"
                          style={{ animationDelay: `${idx * 0.65}s` }}
                          className="pointer-events-none absolute inset-y-0 w-6 bg-gradient-to-r from-transparent via-white/90 to-[#C6F135]/25 animate-icon-glare"
                        />
                        <BrandIcon
                          className={`relative z-10 w-6 h-6 md:w-7 md:h-7 ${item.color}`}
                          aria-label={item.name}
                        />
                      </div>
                    </div>
                  );
                })}

                {/* Multi-Device Mockup */}
                <img
                  src="/assets/web/noonpress-mockup.png"
                  alt="Responsive web and WordPress showcase displayed across desktop and mobile devices"
                  width={1024}
                  height={512}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain block drop-shadow-[0_24px_45px_rgba(15,23,42,0.15)]"
                />
              </div>
            </div>

            {/* Column 2: Stacked Standalone Landing Pages & WordPress Development Cards */}
            <div className="lg:col-span-6 space-y-5">
              {/* Card 1: Standalone Landing Pages */}
              <div className="rounded-3xl bg-[#FBFBFB] border border-slate-200/80 p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-4 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
                <div className="flex-1 min-w-0 w-full">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-9 h-9 rounded-xl bg-[#C6F135]/25 border border-[#C6F135]/60 flex items-center justify-center text-[#0F172A] shrink-0">
                      <Layout className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                      Standalone Landing Pages
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3.5">
                    Custom, responsive and high-converting landing pages for marketing campaigns.
                  </p>
                  <ul className="space-y-1.5">
                    {landingFeatures.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-slate-700"
                      >
                        <span className="w-4 h-4 mt-0.5 rounded-full bg-[#C6F135] flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 text-[#0F172A]" strokeWidth={3} />
                        </span>
                        <span className="whitespace-pre-line">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="w-full sm:w-[34%] shrink-0">
                  <img
                    src="/assets/web/landing-cards.png"
                    alt="Standalone landing page designs showcasing Eventify, MedCare Clinic, and CeylonBake"
                    width={583}
                    height={652}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-contain block drop-shadow-[0_14px_28px_rgba(15,23,42,0.12)]"
                  />
                </div>
              </div>

              {/* Card 2: WordPress Development */}
              <div className="rounded-3xl bg-[#FBFBFB] border border-slate-200/80 p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-4 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
                <div className="flex-1 min-w-0 w-full">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-9 h-9 rounded-xl bg-[#C6F135]/25 border border-[#C6F135]/60 flex items-center justify-center text-[#0F172A] shrink-0">
                      <SiWordpress className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                      WordPress Development
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3.5">
                    Build, customize and maintain WordPress websites tailored to client needs.
                  </p>
                  <ul className="space-y-1.5">
                    {wordpressFeatures.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-slate-700"
                      >
                        <span className="w-4 h-4 mt-0.5 rounded-full bg-[#C6F135] flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 text-[#0F172A]" strokeWidth={3} />
                        </span>
                        <span className="whitespace-pre-line">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* WordPress ACF Field Group Preview */}
                <div className="w-full sm:w-[36%] shrink-0 rounded-2xl overflow-hidden border border-slate-200/80 shadow-[0_14px_28px_rgba(15,23,42,0.1)]">
                  <img
                    src="/assets/web/acf-fields.jpg"
                    alt="WordPress Advanced Custom Fields (ACF) Field Groups interface showing Homepage Content and Hero Image settings"
                    width={800}
                    height={727}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Horizontal Bar: What I Build */}
          <div className="rounded-2xl sm:rounded-3xl bg-[#F4FCE3]/85 border border-[#C6F135]/55 p-5 sm:p-6 lg:p-7">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
              <div className="shrink-0">
                <div className="text-[11px] font-mono font-bold tracking-[0.2em] text-slate-600 uppercase mb-1">
                  MY WEB CAPABILITIES
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  What I Build
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-2.5 flex-1">
                {webCapabilities.map((item) => {
                  const CapIcon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="relative rounded-2xl bg-white border border-slate-200/80 px-3 py-3.5 flex flex-col items-center justify-center text-center shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6F135]"
                    >
                      <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-[#C6F135]/35 flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-[#0F172A]" strokeWidth={2.5} />
                      </span>
                      <CapIcon className="w-5 h-5 text-[#0F172A] mb-2 mt-1" aria-hidden="true" />
                      <span className="text-[11px] font-semibold text-slate-800 leading-tight whitespace-pre-line">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
