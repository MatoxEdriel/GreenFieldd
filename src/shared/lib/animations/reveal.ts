import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap';

export function initReveals(): void {
  const elements = gsap.utils.toArray<HTMLElement>('[data-reveal]');
  if (!elements.length) return;

  if (prefersReducedMotion()) {
    gsap.set(elements, { autoAlpha: 1 });
    return;
  }

  gsap.set(elements, { autoAlpha: 0, y: 24 });
  ScrollTrigger.batch(elements, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power2.out' }),
  });
}
