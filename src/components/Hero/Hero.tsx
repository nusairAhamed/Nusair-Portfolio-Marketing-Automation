import React from 'react';
import { Code2, Layers } from 'lucide-react';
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
      className="relative min-h-[100dvh] flex flex-col justify-center py-[100px] hero-gradient-bg overflow-hidden"
    >
      {/* Subtle atmospheric ambient glow */}
      <div className="absolute top-12 left-1/4 w-96 h-96 bg-blue-200/25 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-36 right-10 w-[28rem] h-[28rem] bg-lime-100/35 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Main Unified Hero Flow (Grid in center) */}
      <div className="w-full flex-1 flex flex-col justify-center my-auto">
        {/* Main Hero Content */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-3">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Editorial Content */}
            <div className="lg:col-span-8 flex flex-col items-start text-left">
              {/* Top Monospace Label with Lime Dot */}
              <div className="mb-4 sm:mb-5">
                <span className="inline-flex items-center gap-2 sm:gap-2.5 text-[11px] sm:text-xs font-mono font-bold tracking-widest text-slate-500 uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#C6F135] shrink-0 shadow-[0_0_10px_rgba(198,241,53,0.8)]" />
                  SENIOR EMAIL DEVELOPER / EDM ENGINEER · HUBSPOT SPECIALIST
                </span>
              </div>

              {/* Dominant Headline */}
              <h1
                id="hero-heading"
                className="text-3xl sm:text-4xl lg:text-[clamp(2.1rem,2.9vw,3.25rem)] font-bold tracking-tight text-slate-900 leading-[1.16] space-y-1 mb-5 sm:mb-6"
              >
                <span className="block">Email engineering.</span>
                <span className="block">HubSpot expertise.</span>
                <span className="block">
                  Built for{' '}
                  <span className="italic text-slate-900 px-1 -mx-1 bg-[linear-gradient(to_top,rgba(198,241,53,0.7)_36%,transparent_36%)]">
                    real-world marketing.
                  </span>
                </span>
              </h1>

              {/* Subtitle */}
              <p
                className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl mb-6 sm:mb-8"
              >
                I build custom HTML email experiences, HubSpot CRM and automation solutions, and campaign-ready landing pages for international teams.
              </p>

              {/* Experience & Capability Highlights */}
              <div className="flex flex-wrap items-center gap-6 sm:gap-10 mb-7 sm:mb-9">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#C6F135]/25 border border-[#C6F135]/60 flex items-center justify-center text-[#0F172A] shrink-0">
                    <Code2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="leading-snug space-y-0.5">
                    <div className="text-sm sm:text-base font-bold text-slate-900">10+ years</div>
                    <div className="text-xs sm:text-sm text-slate-600">in software development</div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#C6F135]/25 border border-[#C6F135]/60 flex items-center justify-center text-[#0F172A] shrink-0">
                    <Layers className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="leading-snug space-y-0.5">
                    <div className="text-sm sm:text-base font-bold text-slate-900">Email development ·</div>
                    <div className="text-sm sm:text-base font-bold text-slate-900">Marketing automation</div>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                <TactileButton
                  variant="lime"
                  size="lg"
                  href="#selected-work"
                  icon="arrow-right"
                  className="text-sm sm:text-base font-semibold"
                >
                  View Work
                </TactileButton>

                <TactileButton
                  variant="secondary"
                  size="lg"
                  href="#contact"
                  icon="arrow-up-right"
                  className="text-sm sm:text-base font-medium"
                >
                  Let's Talk
                </TactileButton>
              </div>
            </div>

            {/* Right Column: Clean Rounded Portrait (Centered in Column) */}
            <div className="lg:col-span-4 flex justify-center items-center">
              <div
                className="relative w-full max-w-[240px] sm:max-w-[280px] lg:max-w-[300px] xl:max-w-[330px] max-h-[30vh] sm:max-h-[34vh] lg:max-h-[38vh] aspect-[4/5] rounded-[24px] sm:rounded-[32px] overflow-hidden bg-white shadow-[0_20px_50px_rgba(15,23,42,0.08)] border border-slate-200/80 group mx-auto"
              >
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
            </div>
          </div>
        </div>

        {/* Moving Platform Logos Slider */}
        <div
          className="w-full mt-8 sm:mt-10 lg:mt-12 xl:mt-14 py-2.5 sm:py-3.5 border-y border-slate-200/60 relative overflow-hidden group bg-[#FBFBFB]/60 backdrop-blur-xs"
        >
          {/* Left & Right Gradient Fade Masks */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-r from-[#FBFBFB] via-[#FBFBFB]/90 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-l from-[#FBFBFB] via-[#FBFBFB]/90 to-transparent z-10" />

          {/* Continuous Marquee Track (Gentle Speed & Pause on Hover) */}
          <div
            className="flex w-max items-center gap-12 sm:gap-16 md:gap-20 lg:gap-24 animate-marquee hover:[animation-play-state:paused] will-change-transform"
            style={{ animationDuration: '65s' }}
          >
            {marqueeItems.map((platform, index) => (
              <div
                key={`${platform.id}-${index}`}
                className="flex items-center justify-center shrink-0 cursor-pointer transition-transform duration-300 hover:scale-105 h-[39px] sm:h-[45px] md:h-[53px]"
                title={`${platform.name} — ${platform.category}`}
              >
                <img
                  src={platform.logo}
                  alt={`${platform.name} logo`}
                  className="h-[39px] sm:h-[45px] md:h-[53px] max-w-[154px] sm:max-w-[196px] md:max-w-[224px] w-auto object-contain filter grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
