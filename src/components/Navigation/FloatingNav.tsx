import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { TactileButton } from '../UI/TactileButton';
import { gsap } from '../../animations/gsapConfig';

interface FloatingNavProps {
  onContactClick?: () => void;
}

const navItems = [
  { label: 'Email', href: '#email-showcase' },
  { label: 'Work', href: '#selected-work' },
  { label: 'HubSpot', href: '#hubspot-automation' },
  { label: 'Web', href: '#web-development' },
  { label: 'Experience', href: '#experience' },
];

export const FloatingNav: React.FC<FloatingNavProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const navRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const isNavInteractingRef = useRef(false);
  const isMobileMenuOpenRef = useRef(false);
  const isNavVisibleRef = useRef(true);
  const idleTimerRef = useRef<number | undefined>(undefined);

  const clearIdleTimer = () => {
    if (idleTimerRef.current !== undefined) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = undefined;
    }
  };

  const setVisible = (visible: boolean) => {
    if (isNavVisibleRef.current !== visible) {
      isNavVisibleRef.current = visible;
      setIsNavVisible(visible);
    }
  };

  const scheduleIdleHide = () => {
    clearIdleTimer();
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    if (scrollTop <= 40 || isMobileMenuOpenRef.current || isNavInteractingRef.current) {
      return;
    }
    idleTimerRef.current = window.setTimeout(() => {
      const currentTop = window.scrollY || document.documentElement.scrollTop || 0;
      if (currentTop > 40 && !isMobileMenuOpenRef.current && !isNavInteractingRef.current) {
        setVisible(false);
      }
    }, 2800);
  };

  useEffect(() => {
    isMobileMenuOpenRef.current = isMobileMenuOpen;
    if (isMobileMenuOpen) {
      clearIdleTimer();
      setVisible(true);
    } else {
      scheduleIdleHide();
    }
  }, [isMobileMenuOpen]);

  // Performant scroll progress tracking + smart scroll/idle auto-hide
  useEffect(() => {
    let rafId: number;
    let lastScrolled = false;
    let lastActive = '';
    let lastScrollY = window.scrollY || document.documentElement.scrollTop || 0;

    const updateScrollProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight || 0;
      const clientHeight = window.innerHeight || document.documentElement.clientHeight || 0;

      const totalScrollable = scrollHeight - clientHeight;
      const progress = totalScrollable > 0 ? Math.min(1, Math.max(0, scrollTop / totalScrollable)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      const scrolled = scrollTop > 40;
      if (scrolled !== lastScrolled) {
        lastScrolled = scrolled;
        setIsScrolled(scrolled);
      }

      // Smart direction-aware visibility + idle hide
      const delta = scrollTop - lastScrollY;
      if (isMobileMenuOpenRef.current || scrollTop <= 40) {
        setVisible(true);
        clearIdleTimer();
      } else if (delta > 6 && scrollTop > 80) {
        if (!isNavInteractingRef.current) {
          setVisible(false);
          clearIdleTimer();
        }
      } else if (delta < -6) {
        setVisible(true);
        scheduleIdleHide();
      } else if (isNavVisibleRef.current) {
        scheduleIdleHide();
      }
      lastScrollY = scrollTop;

      // Scrollspy: detect active section
      let currentActive = '';
      if (scrollTop > 200) {
        const checkPoint = 90;
        const contactEl = document.querySelector('#contact');
        if (contactEl && contactEl.getBoundingClientRect().top <= checkPoint) {
          currentActive = '';
        } else {
          for (let i = navItems.length - 1; i >= 0; i--) {
            const item = navItems[i];
            const el = document.querySelector(item.href);
            if (el) {
              const rect = el.getBoundingClientRect();
              if (rect.top <= checkPoint) {
                currentActive = item.href;
                break;
              }
            }
          }
        }
      }

      if (currentActive !== lastActive) {
        lastActive = currentActive;
        setActiveSection(currentActive);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScrollProgress);
    };

    const onPointerMove = (e: MouseEvent) => {
      if (e.clientY <= 44 && !isNavVisibleRef.current) {
        setVisible(true);
        scheduleIdleHide();
      }
    };

    const onInteract = () => {
      if (isNavVisibleRef.current) {
        scheduleIdleHide();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('keydown', onInteract, { passive: true });
    window.addEventListener('touchstart', onInteract, { passive: true });

    // Initial calculation
    updateScrollProgress();

    return () => {
      cancelAnimationFrame(rafId);
      clearIdleTimer();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('keydown', onInteract);
      window.removeEventListener('touchstart', onInteract);
    };
  }, []);

  // Animate mobile drawer
  useEffect(() => {
    if (!mobileMenuRef.current) return;

    if (isMobileMenuOpen) {
      gsap.to(mobileMenuRef.current, {
        opacity: 1,
        y: 0,
        pointerEvents: 'auto',
        duration: 0.35,
        ease: 'power3.out',
      });
      document.body.style.overflow = 'hidden';
    } else {
      gsap.to(mobileMenuRef.current, {
        opacity: 0,
        y: -15,
        pointerEvents: 'none',
        duration: 0.25,
        ease: 'power3.in',
      });
      document.body.style.overflow = '';
    }
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href === '#contact' && onContactClick) {
      onContactClick();
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      setActiveSection(href);
      if (window.__lenis) {
        window.__lenis.scrollTo(target as HTMLElement, { offset: -76, duration: 1.1 });
      } else {
        const top = (target as HTMLElement).getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pt-3 sm:pt-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none ${
          isNavVisible ? 'translate-y-0 opacity-100' : '-translate-y-[130%] opacity-0'
        }`}
      >
        <nav
          ref={navRef}
          onMouseEnter={() => {
            isNavInteractingRef.current = true;
            clearIdleTimer();
          }}
          onMouseLeave={() => {
            isNavInteractingRef.current = false;
            scheduleIdleHide();
          }}
          onFocus={() => {
            isNavInteractingRef.current = true;
            clearIdleTimer();
            setVisible(true);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              isNavInteractingRef.current = false;
              scheduleIdleHide();
            }
          }}
          className={`relative overflow-hidden flex items-center justify-between gap-4 transition-all duration-300 rounded-full px-3.5 sm:px-6 py-2 sm:py-2.5 ${
            isNavVisible ? 'pointer-events-auto' : 'pointer-events-none'
          } ${
            isScrolled
              ? 'w-full max-w-6xl glass-nav shadow-[0_10px_32px_rgba(15,23,42,0.12)] py-2 sm:py-2.5 scale-[0.985]'
              : 'w-full max-w-6xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-sm'
          }`}
          aria-label="Main Navigation"
        >
          {/* Brand / Name */}
          <a
            href="#"
            className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6f135] rounded-full p-1"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200/80 bg-slate-900 flex items-center justify-center text-[#c6f135] font-bold text-xs shadow-sm transition-transform duration-300 group-hover:scale-105">
              <img
                src="/assets/nusair.jpg"
                alt="Nusair Ahamed"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold tracking-tight text-slate-900 group-hover:text-black transition-colors">
                Nusair Ahamed
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-slate-600 hidden sm:inline uppercase font-mono">
                SENIOR EMAIL DEVELOPER / HUBSPOT SPECIALIST
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-0.5 lg:gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative text-xs lg:text-sm px-2.5 lg:px-3.5 py-1.5 rounded-full transition-colors group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6f135] ${
                    isActive
                      ? 'text-slate-950 font-semibold'
                      : 'text-slate-700 hover:text-slate-950 font-medium'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[#c6f135] transition-transform duration-200 origin-left rounded-full ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Action & Mobile Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            <TactileButton
              variant="lime"
              size="sm"
              href="#contact"
              onClick={() => handleNavClick('#contact')}
              icon="arrow-up-right"
              className="hidden sm:inline-flex text-xs px-4 py-2"
            >
              Let's Talk
            </TactileButton>

            {/* Circular icon menu button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-9 h-9 rounded-full bg-slate-100 text-slate-800 flex items-center justify-center hover:bg-slate-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6f135]"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

          {/* Subtle Horizontal Scroll-Progress Line along the bottom edge */}
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-black/[0.03] pointer-events-none overflow-hidden rounded-b-full">
            <div
              ref={progressBarRef}
              className="h-full bg-[#c6f135] origin-left will-change-transform rounded-full"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Navigation */}
      <div
        ref={mobileMenuRef}
        className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl md:hidden opacity-0 pointer-events-none flex flex-col justify-between p-6 pt-24"
      >
        <div className="flex flex-col gap-4 mt-6">
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase">
            NAVIGATION
          </span>
          {navItems.map((item, idx) => {
            const isActive = activeSection === item.href;
            return (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className={`text-2xl font-bold tracking-tight text-left py-2 border-b border-slate-100 flex items-center justify-between group transition-colors ${
                  isActive ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {isActive && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#c6f135] shadow-[0_0_10px_rgba(198,241,53,0.8)]" />
                  )}
                  {item.label}
                </span>
                <span
                  className={`text-xs font-mono transition-colors ${
                    isActive ? 'text-[#0f172a] font-bold' : 'text-slate-400 group-hover:text-[#c6f135]'
                  }`}
                >
                  0{idx + 1}
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-4 pt-6 border-t border-slate-100">
          <TactileButton
            variant="lime"
            size="lg"
            href="#contact"
            onClick={() => handleNavClick('#contact')}
            className="w-full justify-center"
            icon="arrow-up-right"
          >
            Let's Talk
          </TactileButton>
          <div className="text-center text-xs text-slate-400 font-mono">
            Nusair Ahamed · Senior HubSpot Specialist
          </div>
        </div>
      </div>
    </>
  );
};
