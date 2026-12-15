import React, { useEffect, useRef, useState } from 'react';
import {
  Clock,
  Code2,
  ExternalLink,
  Laptop,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from 'lucide-react';
import { FaHubspot, FaLinkedinIn, FaWhatsapp, FaWordpress } from 'react-icons/fa';
import { SectionBadge } from '../UI/SectionBadge';
import { gsap } from '../../animations/gsapConfig';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const specialtyTiles = [
  {
    line1: 'Email',
    line2: 'Development',
    icon: Mail,
    iconColor: 'text-[#78CF00]',
    strokeWidth: 2.25,
  },
  {
    line1: 'HubSpot &',
    line2: 'Automation',
    icon: FaHubspot,
    iconColor: 'text-[#FF7A59]',
    strokeWidth: undefined,
  },
  {
    line1: 'WordPress',
    line2: '& CMS',
    icon: FaWordpress,
    iconColor: 'text-[#1B72A5]',
    strokeWidth: undefined,
  },
  {
    line1: 'Web',
    line2: 'Development',
    icon: Code2,
    iconColor: 'text-[#78CF00]',
    strokeWidth: 2.25,
  },
];

export const Contact: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: leftColRef.current,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
            clearProps: 'transform',
          }
        );
      }

      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: rightColRef.current,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
            clearProps: 'transform',
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(subject.trim() || 'Project Inquiry from Portfolio');
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:nus.ahamed@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    setSubmittedNotice(true);
  };

  const whatsappQuickUrl = `https://wa.me/94752659623?text=${encodeURIComponent(
    `Hi Nusair, my name is ${name.trim() || 'a visitor'} (${email.trim() || 'via imnusair.com'}). Subject: ${
      subject.trim() || 'Project inquiry'
    }${message.trim() ? `\n\n${message.trim()}` : ''}`
  )}`;

  return (
    <section
      ref={containerRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="py-[100px] bg-white border-t border-slate-200/60 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Heading, Specialties & Contact Cards */}
          <div ref={leftColRef} className="lg:col-span-6 flex flex-col">
            <SectionBadge label="/ 07 — LET'S CONNECT" className="mb-4" />

            <h2
              id="contact-heading"
              className="text-3xl sm:text-4xl lg:text-[clamp(2.1rem,2.9vw,3.25rem)] font-bold tracking-tight text-slate-900 leading-[1.08] mb-4"
            >
              Have a project or opportunity in mind?{' '}
              <span className="italic text-slate-900 px-1 -mx-1 bg-[linear-gradient(to_top,rgba(198,241,53,0.7)_36%,transparent_36%)]">
                Let&apos;s talk.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed mb-6">
              Whether you need custom HTML email development, HubSpot implementation, marketing
              automation or web development, I&apos;d be happy to discuss how I can help.
            </p>

            {/* 4 Specialty Icon Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {specialtyTiles.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={`${item.line1}-${item.line2}`}
                    className="rounded-2xl bg-[#F7FAF3] border border-transparent px-3 py-4 flex flex-col items-center justify-center text-center gap-2 transition-colors duration-200 hover:border-[#C6F135]/70 hover:bg-[#F1F9E6]"
                  >
                    <Icon
                      className={`w-8 h-8 ${item.iconColor}`}
                      {...(item.strokeWidth ? { strokeWidth: item.strokeWidth } : {})}
                      aria-hidden="true"
                    />
                    <span className="text-[13px] font-semibold text-[#0F172A] leading-[1.3]">
                      <span className="block">{item.line1}</span>
                      <span className="block">{item.line2}</span>
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Direct Contact Action Cards */}
            <div className="space-y-3">
              {/* Email Card (Highlighted) */}
              <a
                href="mailto:nus.ahamed@gmail.com?subject=Campaign%20Development%20Inquiry"
                className="group flex items-center justify-between gap-4 rounded-2xl bg-[#EFFBE0] hover:bg-[#E7F9CE] border border-transparent px-5 py-3.5 transition-all duration-200"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 flex items-center justify-center text-[#78CF00] shrink-0">
                    <Mail className="w-8 h-8" strokeWidth={2.25} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[15px] font-bold text-[#0F172A] leading-snug">Email Me</p>
                    <p className="text-sm text-slate-600 truncate">
                      nus.ahamed@gmail.com
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="w-[18px] h-[18px] text-slate-900 group-hover:translate-x-0.5 transition-transform shrink-0"
                  strokeWidth={2}
                />
              </a>

              {/* WhatsApp Card */}
              <a
                href="https://wa.me/94752659623"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp (+94 75 2659 623)"
                className="group flex items-center justify-between gap-4 rounded-2xl bg-white hover:bg-slate-50/70 border border-slate-200/80 hover:border-slate-300 px-5 py-3.5 transition-all duration-200 shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#04B61F] flex items-center justify-center text-white shrink-0">
                    <FaWhatsapp className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[15px] font-bold text-[#0F172A] leading-snug">WhatsApp</p>
                    <p className="text-sm text-slate-600 truncate">
                      +94 75 2659 623
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="w-[18px] h-[18px] text-slate-900 group-hover:translate-x-0.5 transition-transform shrink-0"
                  strokeWidth={2}
                />
              </a>

              {/* LinkedIn Card */}
              <a
                href="https://www.linkedin.com/in/nusair-ahamed/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl bg-white hover:bg-slate-50/70 border border-slate-200/80 hover:border-slate-300 px-5 py-3.5 transition-all duration-200 shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#0A66C2] flex items-center justify-center text-white shrink-0">
                    <FaLinkedinIn className="w-[22px] h-[22px]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[15px] font-bold text-[#0F172A] leading-snug">
                      Connect on LinkedIn
                    </p>
                    <p className="text-sm text-slate-600 truncate">
                      linkedin.com/in/nusair-ahamed
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="w-[18px] h-[18px] text-slate-900 group-hover:translate-x-0.5 transition-transform shrink-0"
                  strokeWidth={2}
                />
              </a>
            </div>
          </div>

          {/* Right Column: Elevated Contact Form Card */}
          <div ref={rightColRef} className="lg:col-span-6 relative">
            {/* Soft Lime Organic Backdrop Glow behind form card */}
            <div
              aria-hidden="true"
              className="absolute -top-10 -right-10 w-80 h-80 rounded-full bg-[#C6F135]/20 blur-3xl pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-10 -left-10 w-72 h-72 rounded-full bg-[#ECFCCB]/85 blur-3xl pointer-events-none"
            />

            <div className="relative z-10 rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.1)]">
              {/* Card Header */}
              <div className="flex items-start gap-3.5 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#C6F135]/40 border border-[#C6F135]/75 flex items-center justify-center text-[#0F172A] shrink-0">
                  <MessageSquare className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    Send me a message
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Tell me about your project, role or collaboration idea.
                  </p>
                </div>
              </div>

              {/* Message Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Your Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full rounded-xl bg-slate-50/90 border border-slate-200/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-[#C6F135]/60 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Your Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl bg-slate-50/90 border border-slate-200/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-[#C6F135]/60 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Subject <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="HTML Email Campaign / HubSpot Project"
                    className="w-full rounded-xl bg-slate-50/90 border border-slate-200/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-[#C6F135]/60 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Your Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g. I'd like to discuss a project, a job opportunity or a collaboration..."
                    className="w-full rounded-xl bg-slate-50/90 border border-slate-200/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-[#C6F135]/60 transition-all resize-y"
                  />
                </div>

                {/* Action Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C6F135] hover:bg-[#baf01f] text-[#0F172A] font-semibold text-sm sm:text-base px-6 py-3.5 shadow-[0_4px_14px_rgba(198,241,53,0.35)] hover:shadow-[0_6px_20px_rgba(198,241,53,0.5)] border border-[#b4e622] transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>

                {/* Accessible Confirmation Helper */}
                {submittedNotice && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-xl bg-[#ECFCCB]/70 border border-[#C6F135] px-4 py-3 text-xs sm:text-sm text-slate-800 flex flex-wrap items-center justify-between gap-2"
                  >
                    <span>Opening your email app with your message pre-filled.</span>
                    <a
                      href={whatsappQuickUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-slate-900 underline underline-offset-2 hover:text-[#3f6212]"
                    >
                      Or send via WhatsApp
                    </a>
                  </div>
                )}
              </form>

              {/* Card Meta Footer */}
              <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x sm:divide-slate-200/80">
                <div className="flex items-center gap-3 text-xs sm:pr-4">
                  <MapPin
                    className="w-6 h-6 text-[#78CF00] shrink-0"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span className="leading-[1.35]">
                    <span className="block text-slate-500">Based in</span>
                    <strong className="font-semibold text-[#0F172A]">Sri Lanka</strong>
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:px-5">
                  <Laptop
                    className="w-6 h-6 text-[#78CF00] shrink-0"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span className="leading-[1.35]">
                    <span className="block text-slate-500">Open to</span>
                    <strong className="font-semibold text-[#0F172A]">Remote / Global</strong>
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:pl-5">
                  <Clock
                    className="w-6 h-6 text-[#78CF00] shrink-0"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span className="leading-[1.35]">
                    <span className="block text-slate-500">Typically reply</span>
                    <strong className="font-semibold text-[#0F172A]">within 24 hours</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
