import React, { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  Check,
  ClipboardList,
  Clock,
  Database,
  GitBranch,
  Layout,
  ListPlus,
  Mail,
  MousePointerClick,
  Send,
  Layers,
  Users,
} from 'lucide-react';
import { SectionBadge } from '../UI/SectionBadge';
import { gsap, revealBlock, revealStagger } from '../../animations/gsapConfig';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const coreFeatures = [
  {
    icon: Users,
    title: 'HubSpot CRM Implementation',
    description:
      'CRM configuration, contact management, custom properties, data organisation and contact migration.',
  },
  {
    icon: Mail,
    title: 'Custom Email Development',
    description:
      'Reusable HubL email templates, custom modules and responsive email experiences built within HubSpot.',
  },
  {
    icon: GitBranch,
    title: 'Workflows & Marketing Automation',
    description:
      'Automated customer journeys, lead nurturing, segmentation, conditional branching and lifecycle-based communications.',
  },
  {
    icon: Layout,
    title: 'Landing Pages & CMS Development',
    description:
      'Custom HubSpot landing pages, templates and content experiences tailored to campaign requirements.',
  },
  {
    icon: ClipboardList,
    title: 'Forms, CTAs & Lead Generation',
    description:
      'Custom forms, CTA implementation, lead capture and conversion-focused campaign experiences.',
  },
  {
    icon: BarChart3,
    title: 'Reporting & Analytics',
    description:
      'Custom dashboards, marketing performance reporting and data-driven insights to support campaign decisions.',
  },
  {
    icon: Database,
    title: 'Data Migration & Integration',
    description: 'Contact imports, exports, data mapping and CRM data management.',
  },
];

const workflowNodes = [
  {
    icon: MousePointerClick,
    title: 'Contact submits form',
    accent: 'bg-sky-50 text-sky-600 border-sky-200',
  },
  {
    icon: ListPlus,
    title: 'Add to List',
    subtitle: 'Product Interest',
    accent: 'bg-violet-50 text-violet-600 border-violet-200',
  },
  {
    icon: Send,
    title: 'Send Marketing Email',
    subtitle: 'Product Introduction',
    accent: 'bg-[#C6F135]/25 text-[#0F172A] border-[#C6F135]/60',
  },
  {
    icon: Clock,
    title: 'Delay 3 days',
    accent: 'bg-amber-50 text-amber-600 border-amber-200',
  },
  {
    icon: GitBranch,
    title: 'If/Then Branch',
    subtitle: 'Opened email?',
    accent: 'bg-rose-50 text-rose-600 border-rose-200',
    hasBranches: true,
  },
];

const bottomCapabilities = [
  { icon: Mail, label: 'Email\nMarketing' },
  { icon: Users, label: 'CRM\nManagement' },
  { icon: GitBranch, label: 'Workflows &\nAutomation' },
  { icon: Layout, label: 'Landing\nPages' },
  { icon: ClipboardList, label: 'Forms &\nCTAs' },
  { icon: Layers, label: 'HubL\nDevelopment' },
  { icon: BarChart3, label: 'Dashboards &\nReporting' },
  { icon: Database, label: 'Data\nMigration' },
];

export const HubSpotAutomation: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const collageRef = useRef<HTMLDivElement>(null);
  const bottomCapRef = useRef<HTMLDivElement>(null);
  const workflowRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeWorkflowStep, setActiveWorkflowStep] = useState<number>(-1);
  const [isSimulatingWorkflow, setIsSimulatingWorkflow] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      revealBlock(headerRef.current, { y: 18 });
      revealStagger('[data-reveal="hs-feature"]', contentRef.current, {
        y: 14,
        stagger: 0.055,
      });

      const dashboard = sectionRef.current?.querySelector<HTMLElement>('[data-reveal="hs-dashboard"]');
      revealBlock(dashboard ?? null, { y: 20, scale: 0.985, delay: 0.06 });

      revealStagger('[data-reveal="hs-card"]', collageRef.current, {
        y: 16,
        stagger: 0.08,
        delay: 0.06,
      });
      revealStagger('[data-reveal="hs-cap"]', bottomCapRef.current, {
        y: 12,
        stagger: 0.035,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Step-through animation when user clicks "See workflow in action"
  useEffect(() => {
    if (!isSimulatingWorkflow) return;

    const timer = window.setInterval(() => {
      setActiveWorkflowStep((prev) => {
        if (prev >= workflowNodes.length - 1) {
          setIsSimulatingWorkflow(false);
          return prev;
        }
        return prev + 1;
      });
    }, 750);

    return () => window.clearInterval(timer);
  }, [isSimulatingWorkflow]);

  const handleRunWorkflow = () => {
    workflowRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (prefersReducedMotion) {
      setActiveWorkflowStep(workflowNodes.length - 1);
      setIsSimulatingWorkflow(false);
      return;
    }
    setActiveWorkflowStep(0);
    setIsSimulatingWorkflow(true);
  };

  return (
    <section
      ref={sectionRef}
      id="hubspot-automation"
      aria-labelledby="hubspot-heading"
      className="py-[100px] bg-white relative overflow-hidden"
    >
      {/* Subtle Ambient Lime Backdrop Glow */}
      <div className="absolute top-24 right-0 w-[34rem] h-[34rem] bg-[#C6F135]/12 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Standardized Section Header */}
        <div ref={headerRef} className="mb-12 sm:mb-14 lg:mb-16">
          <SectionBadge label="/ 04 — HUBSPOT & MARKETING AUTOMATION" className="mb-4" />
          <h2
            id="hubspot-heading"
            className="text-2xl sm:text-3xl lg:text-[clamp(1.75rem,2.5vw,2.65rem)] font-bold tracking-tight text-slate-900 leading-[1.15] mb-4"
          >
            Building connected marketing systems{' '}
            <span className="italic text-slate-900 px-1 -mx-1 bg-[linear-gradient(to_top,rgba(198,241,53,0.7)_36%,transparent_36%)]">
              with HubSpot.
            </span>
          </h2>
          <div className="space-y-2.5 text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            <p>
              I help businesses get more from HubSpot by developing custom marketing experiences,
              configuring CRM solutions and implementing automated workflows.
            </p>
            <p>
              From HubL-powered email templates and custom landing pages to lead nurturing, data
              management and reporting, I connect the different parts of HubSpot into practical
              marketing solutions.
            </p>
          </div>
        </div>

        {/* Main 2-Column Showcase */}
        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          {/* Left Column: 7 Core Capabilities (1-column vertical list) */}
          <div className="lg:col-span-5 lg:self-center">
            <div className="grid grid-cols-1 gap-4">
              {coreFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} data-reveal="hs-feature" className="flex items-start gap-3.5 group">
                    <div className="w-10 h-10 rounded-xl bg-[#C6F135]/25 border border-[#C6F135]/60 flex items-center justify-center text-[#0F172A] shrink-0 transition-transform duration-200 group-hover:scale-105">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight mb-0.5">
                        {feature.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: HubSpot Dashboard + HubL / Form / Workflow Cards */}
          <div className="lg:col-span-7 relative">
            {/* HubSpot Logo Positioned Directly Above Dashboard */}
            <div className="flex justify-center mb-3 relative z-10">
              <img
                src="/assets/platforms/hubspot-new.png"
                alt="HubSpot logo"
                loading="lazy"
                decoding="async"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </div>

            {/* Organic Brand Lime SVG Backdrop Shapes behind Dashboard */}
            <div className="relative">
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 640"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -top-9 -bottom-6 -left-5 -right-5 sm:-top-11 sm:-bottom-8 sm:-left-10 sm:-right-10 w-[calc(100%+2.5rem)] sm:w-[calc(100%+5rem)] h-[calc(100%+3.75rem)] sm:h-[calc(100%+4.75rem)] z-0"
              >
                <defs>
                  <linearGradient id="hubspot-blob-a" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C6F135" stopOpacity="0.44" />
                    <stop offset="100%" stopColor="#D9F99D" stopOpacity="0.28" />
                  </linearGradient>
                  <linearGradient id="hubspot-blob-b" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#C6F135" stopOpacity="0.42" />
                    <stop offset="100%" stopColor="#ECFCCB" stopOpacity="0.52" />
                  </linearGradient>
                </defs>
                {/* Upper-left & left-edge organic lobe */}
                <path
                  d="M36,118 C-14,174 -4,284 32,356 C68,426 168,468 274,474 C368,480 434,424 440,340 C446,248 398,128 320,76 C244,24 166,18 102,58 C68,78 52,98 36,118 Z"
                  fill="url(#hubspot-blob-a)"
                />
                {/* Upper-right & right-edge billowing lobe */}
                <path
                  d="M610,48 C688,4 824,-10 894,48 C966,108 1002,248 992,366 C982,482 918,608 814,624 C710,640 606,574 568,470 C530,368 524,254 548,162 C562,108 576,68 610,48 Z"
                  fill="url(#hubspot-blob-b)"
                />
              </svg>

              {/* HubSpot Marketing Channel Performance Dashboard */}
              <div
              data-reveal="hs-dashboard"
              className="relative z-10 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.14)] overflow-hidden"
            >
                <img
                  src="/assets/hubspot/dashboard-mockup.jpg"
                  alt="HubSpot Marketing Channel Performance dashboard showing visitor session breakdown, contact attribution, form submissions, and email metrics"
                  width={1024}
                  height={604}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover block"
                />
              </div>
            </div>

            {/* Overlapping 3-Card Engineering Collage: HubL Code | Landing Page Form | Workflow */}
            <div
              ref={collageRef}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 mt-4 lg:-mt-32 xl:-mt-40 px-0 sm:px-2 lg:px-3 relative z-20 items-stretch"
            >
              {/* 1. Email Template (HubL) Card */}
              <div
                data-reveal="hs-card"
                className="md:col-span-4 rounded-2xl bg-white border border-slate-200/90 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.14)] p-2 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-slate-100 px-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="w-4 h-4 rounded-full bg-[#C6F135] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-[#0F172A]" strokeWidth={3} />
                    </span>
                    <span className="text-xs font-bold text-slate-900 tracking-tight truncate">
                      Email Template (HubL)
                    </span>
                  </div>
                </div>

                <pre className="flex-1 rounded-xl bg-[#0F172A] text-slate-200 p-2.5 font-mono text-[10px] leading-[1.45] overflow-x-auto select-all">
                  <code>
                    <span className="text-[#C6F135]">{'{% extends'}</span>{' '}
                    <span className="text-sky-300">{'"email_layout.html"'}</span>{' '}
                    <span className="text-[#C6F135]">{'%}'}</span>
                    {'\n'}
                    <span className="text-[#C6F135]">{'{% block content %}'}</span>
                    {'\n'}
                    {'  <'}
                    <span className="text-emerald-300">table</span>{' '}
                    <span className="text-amber-300">role</span>=
                    <span className="text-sky-300">"presentation"</span>
                    {'>\n'}
                    {'    <'}
                    <span className="text-emerald-300">tr</span>
                    {'>\n'}
                    {'      <'}
                    <span className="text-emerald-300">td</span>{' '}
                    <span className="text-amber-300">class</span>=
                    <span className="text-sky-300">"hero"</span>
                    {'>\n'}
                    {'        '}
                    <span className="text-lime-200">{'{{ content.heading }}'}</span>
                    {'\n        '}
                    <span className="text-lime-200">{'{{ content.cta }}'}</span>
                    {'\n'}
                    {'      </'}
                    <span className="text-emerald-300">td</span>
                    {'>\n'}
                    {'    </'}
                    <span className="text-emerald-300">tr</span>
                    {'>\n'}
                    {'  </'}
                    <span className="text-emerald-300">table</span>
                    {'>\n'}
                    <span className="text-[#C6F135]">{'{% endblock %}'}</span>
                  </code>
                </pre>
              </div>

              {/* 2. Landing Page Form Card (Client-Agnostic HubSpot Form) */}
              <div
                data-reveal="hs-card"
                className="md:col-span-4 rounded-2xl bg-white border border-slate-200/90 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.14)] p-2 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-slate-100 px-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#C6F135]" />
                    <span className="text-xs font-bold text-slate-900 tracking-tight">
                      Landing Page Form
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">HubSpot</span>
                </div>

                <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-[#0F172A] via-slate-900 to-slate-800 px-2.5 py-2 mb-2 shrink-0">
                  <div className="absolute -right-4 -top-4 w-16 h-16 rounded-full bg-[#C6F135]/20 blur-xl pointer-events-none" />
                  <div className="text-[9px] font-mono uppercase tracking-wider text-[#C6F135] mb-0.5">
                    Campaign Form
                  </div>
                  <div className="text-xs font-bold text-white leading-tight">
                    Request Automation Demo
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-between gap-1.5 px-0.5">
                  <div className="space-y-1">
                    <div>
                      <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400 mb-0.5">
                        Full Name *
                      </div>
                      <div className="px-2 py-1 rounded-lg bg-slate-50 border border-slate-200/90 text-[11px] font-medium text-slate-700">
                        Alex Morgan
                      </div>
                    </div>

                    <div>
                      <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400 mb-0.5">
                        Work Email *
                      </div>
                      <div className="px-2 py-1 rounded-lg bg-slate-50 border border-slate-200/90 text-[11px] font-medium text-slate-700 truncate">
                        alex@company.com
                      </div>
                    </div>

                    <div>
                      <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400 mb-0.5">
                        Interest
                      </div>
                      <div className="px-2 py-1 rounded-lg bg-slate-50 border border-slate-200/90 text-[11px] font-medium text-slate-700 flex items-center justify-between">
                        <span className="truncate">Marketing Automation</span>
                        <span className="text-[9px] text-slate-400">▾</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleRunWorkflow}
                    className="w-full py-1.5 px-3 rounded-lg bg-[#C6F135] hover:bg-[#baf01f] border border-[#b4e622] text-[#0F172A] text-[11px] font-bold transition-colors cursor-pointer text-center mt-0.5"
                  >
                    {isSimulatingWorkflow ? 'Enrolling in workflow...' : 'Submit Form →'}
                  </button>
                </div>
              </div>

              {/* 3. Interactive Workflow Card (with connector arrows & split branch lines) */}
              <div
                ref={workflowRef}
                data-reveal="hs-card"
                className="md:col-span-4 rounded-2xl bg-white border border-slate-200/90 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.14)] p-2.5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-[#C6F135] flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 text-[#0F172A]" strokeWidth={3} />
                    </span>
                    <span className="text-xs font-bold text-slate-900 tracking-tight">Workflow</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Active</span>
                </div>

                <div className="flex flex-col">
                  {workflowNodes.map((node, idx) => {
                    const NodeIcon = node.icon;
                    const isHighlighted = activeWorkflowStep === idx;
                    const isPassed = activeWorkflowStep > idx;
                    const hasNext = idx < workflowNodes.length - 1;

                    return (
                      <React.Fragment key={node.title}>
                        <div
                          className={`rounded-xl border px-2 py-1 transition-all duration-300 ${
                            isHighlighted
                              ? 'border-[#84CC16] bg-[#C6F135]/20 ring-2 ring-[#C6F135]/60 scale-[1.02]'
                              : isPassed
                                ? 'border-[#C6F135]/60 bg-[#F7FEE7]/60'
                                : 'border-slate-200/80 bg-slate-50/70'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${node.accent}`}
                            >
                              <NodeIcon className="w-3 h-3" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-[11px] font-semibold text-slate-900 leading-tight truncate">
                                {node.title}
                              </div>
                              {node.subtitle && (
                                <div className="text-[10px] text-slate-500 leading-tight truncate">
                                  {node.subtitle}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Vertical connector flow line + downward arrow to next step */}
                        {hasNext && (
                          <div className="flex flex-col items-center py-0.5" aria-hidden="true">
                            <div
                              className={`w-[1.5px] h-2.5 transition-colors duration-300 ${
                                isPassed || isHighlighted ? 'bg-[#84CC16]' : 'bg-slate-400'
                              }`}
                            />
                            <svg
                              className={`w-2.5 h-1.5 -mt-px transition-colors duration-300 ${
                                isPassed || isHighlighted ? 'text-[#84CC16]' : 'text-slate-400'
                              }`}
                              viewBox="0 0 8 5"
                              fill="currentColor"
                            >
                              <path d="M4 5L0 0h8L4 5z" />
                            </svg>
                          </div>
                        )}

                        {/* Split branching lines out of If/Then Branch to Yes / No */}
                        {node.hasBranches && (
                          <div>
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 200 18"
                              preserveAspectRatio="none"
                              className="w-full h-4 block"
                            >
                              <line
                                x1="100"
                                y1="0"
                                x2="100"
                                y2="8"
                                stroke={isHighlighted ? '#84CC16' : '#94A3B8'}
                                strokeWidth="1.75"
                              />
                              <line
                                x1="48"
                                y1="8"
                                x2="152"
                                y2="8"
                                stroke={isHighlighted ? '#84CC16' : '#94A3B8'}
                                strokeWidth="1.75"
                              />
                              <line
                                x1="48"
                                y1="8"
                                x2="48"
                                y2="18"
                                stroke={isHighlighted ? '#84CC16' : '#94A3B8'}
                                strokeWidth="1.75"
                              />
                              <line
                                x1="152"
                                y1="8"
                                x2="152"
                                y2="18"
                                stroke="#94A3B8"
                                strokeWidth="1.75"
                              />
                            </svg>

                            <div className="grid grid-cols-2 gap-2">
                              <span
                                className={`text-center py-0.5 rounded-md border text-[10px] font-bold transition-colors duration-300 ${
                                  isHighlighted
                                    ? 'bg-[#C6F135] border-[#84CC16] text-[#0F172A]'
                                    : 'bg-[#C6F135]/40 border-[#C6F135]/70 text-[#0F172A]'
                                }`}
                              >
                                Yes
                              </span>
                              <span className="text-center py-0.5 rounded-md bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-bold">
                                No
                              </span>
                            </div>
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Bar: What I Do in HubSpot */}
        <div className="mt-10 sm:mt-12 rounded-2xl sm:rounded-3xl bg-[#F4FCE3]/85 border border-[#C6F135]/55 p-5 sm:p-6 lg:p-7">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
            <div className="shrink-0">
              <div className="text-[11px] font-mono font-bold tracking-[0.2em] text-slate-600 uppercase mb-1">
                HUBSPOT CAPABILITIES
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                What I do in HubSpot
              </h3>
            </div>

            <div ref={bottomCapRef} className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2.5 flex-1">
              {bottomCapabilities.map((item) => {
                const CapIcon = item.icon;
                return (
                  <div
                    key={item.label}
                    data-reveal="hs-cap"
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
    </section>
  );
};
