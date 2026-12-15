import React from 'react';
import { Code2, Layers, Mail } from 'lucide-react';
import { FaHubspot, FaWordpress } from 'react-icons/fa';
import { TactileButton } from '../UI/TactileButton';
import { platformsData } from '../../data/platforms';

export const Hero: React.FC = () => {
  // Duplicate platforms for a perfectly seamless infinite loop
  const marqueeItems = [
    ...platformsData,
    ...platformsData,
    ...platformsData,
    ...platformsData,
  ];

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[100dvh] flex flex-col justify-center py-[100px] bg-white overflow-hidden"
    >

      {/* Main Unified Hero Flow */}
      <div className="w-full flex-1 flex flex-col justify-center my-auto">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-3">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Editorial Content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              {/* Identity Pill + Role Eyebrow */}
              <div className="mb-4 sm:mb-5 animate-hero-settle" style={{ animationDelay: '40ms' }}>
                <div className="inline-flex items-center gap-2.5 mb-1.5">
                  <span className="w-4 h-1.5 rounded-full bg-[#C6F135] shrink-0 shadow-[0_0_8px_rgba(198,241,53,0.85)]" />
                  <span className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                    Nusair Ahamed
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs font-mono font-semibold tracking-widest text-slate-500 uppercase">
                  SENIOR EMAIL DEVELOPER · EDM ENGINEER · HUBSPOT SPECIALIST
                </p>
              </div>

              {/* Dominant Headline */}
              <h1
                id="hero-heading"
                className="text-2xl sm:text-3xl lg:text-[clamp(1.75rem,2.5vw,2.65rem)] font-bold tracking-tight text-slate-900 leading-[1.15] mb-5 sm:mb-6"
              >
                <span className="block lg:whitespace-nowrap">Engineering email experiences.</span>
                <span>
                  Building{' '}
                  <span className="italic text-slate-900 px-1 -mx-1 bg-[linear-gradient(to_top,rgba(198,241,53,0.75)_36%,transparent_36%)] box-decoration-clone">
                    smarter marketing automation.
                  </span>
                </span>
              </h1>

              {/* Intro Copy */}
              <div
                className="space-y-3 text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-[600px] mb-6 sm:mb-7 animate-hero-settle"
                style={{ animationDelay: '100ms' }}
              >
                <p>
                  I specialise in developing responsive, production-ready HTML email campaigns and
                  building scalable HubSpot solutions for marketing teams and global brands.
                </p>
                <p>
                  From complex email designs and cross-client compatibility to CRM implementation,
                  workflow automation and custom HubSpot development, I turn marketing requirements
                  into reliable, practical digital solutions.
                </p>
              </div>

              {/* Experience & Capability Highlights (with subtle vertical divider) */}
              <div
                className="flex flex-wrap items-center gap-5 sm:gap-0 sm:divide-x sm:divide-slate-200/90 mb-7 sm:mb-8 animate-hero-settle"
                style={{ animationDelay: '160ms' }}
              >
                <div className="flex items-center gap-3.5 sm:pr-7">
                  <div className="w-10 h-10 rounded-xl bg-[#C6F135]/25 border border-[#C6F135]/60 flex items-center justify-center text-[#0F172A] shrink-0">
                    <Code2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="leading-snug space-y-0.5">
                    <div className="text-sm sm:text-base font-bold text-slate-900">10+ Years</div>
                    <div className="text-xs sm:text-sm font-semibold text-slate-800">
                      Experience
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 sm:pl-7">
                  <div className="w-10 h-10 rounded-xl bg-[#C6F135]/25 border border-[#C6F135]/60 flex items-center justify-center text-[#0F172A] shrink-0">
                    <Layers className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="leading-snug space-y-0.5">
                    <div className="text-sm sm:text-base font-bold text-slate-900">
                      Email Engineering ·
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-slate-800">
                      HubSpot &amp; Marketing Automation
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div
                className="flex flex-wrap items-center gap-3.5 sm:gap-4 animate-hero-settle"
                style={{ animationDelay: '220ms' }}
              >
                <TactileButton
                  variant="lime"
                  size="lg"
                  href="#selected-work"
                  icon="arrow-right"
                  className="text-sm sm:text-base font-semibold"
                >
                  Explore My Work
                </TactileButton>

                <TactileButton
                  variant="secondary"
                  size="lg"
                  href="#contact"
                  icon="arrow-up-right"
                  className="text-sm sm:text-base font-medium"
                >
                  Let&apos;s Connect
                </TactileButton>
              </div>
            </div>

            {/* Right Column: Original Portrait + Organic Lime Backdrop + Floating Badges */}
            <div className="lg:col-span-5 flex justify-center items-center py-4 lg:py-0">
              <div className="relative w-full max-w-[290px] sm:max-w-[330px] lg:max-w-[350px] xl:max-w-[375px]">
                {/* Organic Lime Vector Blob behind portrait */}
                <svg
                  viewBox="0 0 420 440"
                  aria-hidden="true"
                  className="absolute -inset-6 sm:-inset-8 w-[116%] h-[116%] -left-[8%] -top-[8%] text-[#E2F7AC]/85 pointer-events-none select-none"
                >
                  <path
                    fill="currentColor"
                    d="M328.4 39.6C379.5 72.1 407.6 135.4 401.2 199.1C394.8 262.8 353.9 326.8 296.4 366.3C238.9 405.8 164.7 420.7 104.2 394.5C43.7 368.3 -3.2 301.1 3.7 232.1C10.6 163.1 71.4 92.3 136.3 50.8C201.2 9.3 277.3 7.1 328.4 39.6Z"
                  />
                </svg>

                {/* Subtle Top-Right Lime Spark Accents */}
                <svg
                  viewBox="0 0 44 44"
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-6 -right-5 w-10 h-10 text-[#C6F135] pointer-events-none select-none z-20"
                >
                  <path
                    d="M8 18 L14 6 M22 21 L34 12 M28 33 L41 30"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Portrait Card (Original Image, borderless clean rounded corners) */}
                <div className="relative z-10 w-full aspect-[4/4.6] rounded-[28px] sm:rounded-[32px] overflow-hidden bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)] group">
                  <img
                    src="/assets/nusair.jpg"
                    alt="Nusair Ahamed - Senior Email Developer, EDM Engineer & HubSpot Specialist"
                    width={1024}
                    height={969}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                {/* Floating Badge 1: Email Development (Top-Left) */}
                <div
                  className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-100 shadow-[0_14px_34px_rgba(15,23,42,0.1)] absolute -left-8 lg:-left-10 top-6 z-20 animate-hero-pop"
                  style={{ animationDelay: '180ms' }}
                >
                  <div className="w-8 h-8 rounded-lg bg-[#EFFBE0] flex items-center justify-center text-[#0F172A] shrink-0">
                    <Mail className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-slate-900 leading-[1.25]">
                    <span className="block">Email</span>
                    <span className="block">Development</span>
                  </span>
                </div>

                {/* Floating Badge 2: HubSpot Automation (Middle-Right) */}
                <div
                  className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-100 shadow-[0_14px_34px_rgba(15,23,42,0.1)] absolute -right-7 lg:-right-9 top-1/2 -translate-y-1/2 z-20 animate-hero-pop"
                  style={{ animationDelay: '280ms' }}
                >
                  <div className="w-8 h-8 rounded-lg bg-[#FFF2EE] flex items-center justify-center text-[#FF7A59] shrink-0">
                    <FaHubspot className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-slate-900 leading-[1.25]">
                    <span className="block">HubSpot</span>
                    <span className="block">Automation</span>
                  </span>
                </div>

                {/* Floating Badge 3: WordPress & CMS (Bottom-Left) */}
                <div
                  className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-100 shadow-[0_14px_34px_rgba(15,23,42,0.1)] absolute -left-7 lg:-left-9 bottom-7 z-20 animate-hero-pop"
                  style={{ animationDelay: '360ms' }}
                >
                  <div className="w-8 h-8 rounded-lg bg-[#EFF6FA] flex items-center justify-center text-[#1B72A5] shrink-0">
                    <FaWordpress className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-slate-900 leading-[1.25]">
                    <span className="block">WordPress</span>
                    <span className="block">&amp; CMS</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Compact Platforms Lockup + Marquee */}
        <div
          className="w-full mt-8 sm:mt-10 lg:mt-12 bg-white animate-hero-settle"
          style={{ animationDelay: '280ms' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8">
            {/* Left Intro Copy */}
            <div className="lg:w-[320px] xl:w-[360px] shrink-0 lg:border-r lg:border-slate-200/80 lg:pr-8 lg:py-1.5">
              <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight leading-snug">
                Experienced across leading email and marketing platforms.
              </h2>
            </div>

            {/* Right Inline Logo Marquee Track */}
            <div className="flex-1 min-w-0 relative overflow-hidden group py-2">
              <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-16 bg-gradient-to-r from-white to-transparent z-10" />
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-16 bg-gradient-to-l from-white to-transparent z-10" />

              <div
                className="flex w-max items-center gap-12 sm:gap-16 md:gap-20 animate-marquee hover:[animation-play-state:paused] will-change-transform"
                style={{ animationDuration: '55s' }}
              >
                {marqueeItems.map((platform, index) => (
                  <div
                    key={`${platform.id}-${index}`}
                    className="flex items-center justify-center shrink-0 cursor-pointer transition-transform duration-300 hover:scale-105 h-[42px] sm:h-[48px] md:h-[54px]"
                    title={`${platform.name} — ${platform.category}`}
                  >
                    <img
                      src={platform.logo}
                      alt={`${platform.name} logo`}
                      className="h-[42px] sm:h-[48px] md:h-[54px] max-w-[155px] sm:max-w-[190px] md:max-w-[215px] w-auto object-contain filter grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
