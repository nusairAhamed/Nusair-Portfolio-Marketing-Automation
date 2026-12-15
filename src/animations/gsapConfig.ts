import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register plugins safely
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface RevealOptions {
  y?: number;
  scale?: number;
  duration?: number;
  delay?: number;
  start?: string;
  trigger?: gsap.DOMTarget | null;
}

interface StaggerRevealOptions extends RevealOptions {
  stagger?: number;
}

/**
 * Smooth single-block GPU-composited scroll reveal (runs once cleanly on enter).
 */
export function revealBlock(
  target: gsap.TweenTarget | null | undefined,
  {
    y = 18,
    scale = 1,
    duration = 0.7,
    delay = 0,
    start = 'top 88%',
    trigger,
  }: RevealOptions = {}
) {
  if (!target) return null;
  const scrollTarget = trigger ?? (target as gsap.DOMTarget);

  return gsap.fromTo(
    target,
    { opacity: 0, y, scale },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: scrollTarget,
        start,
        toggleActions: 'play none none none',
      },
      clearProps: 'transform',
    }
  );
}

/**
 * Smooth staggered reveal for sibling elements (cards, rows, capability items).
 */
export function revealStagger(
  targets: gsap.TweenTarget | null | undefined,
  trigger: gsap.DOMTarget | null | undefined,
  {
    y = 14,
    scale = 1,
    stagger = 0.055,
    duration = 0.6,
    delay = 0,
    start = 'top 87%',
  }: StaggerRevealOptions = {}
) {
  if (!targets || !trigger) return null;
  const list = gsap.utils.toArray<HTMLElement>(targets as gsap.DOMTarget);
  if (list.length === 0) return null;

  return gsap.fromTo(
    list,
    { opacity: 0, y, scale },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration,
      stagger,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger,
        start,
        toggleActions: 'play none none none',
      },
      clearProps: 'transform',
    }
  );
}

export { gsap, ScrollTrigger };
