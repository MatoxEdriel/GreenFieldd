import { gsap, prefersReducedMotion } from '@shared/lib/animations';

export function initServicesAnimations(root: HTMLElement): void {
  if (prefersReducedMotion()) return;

  root.querySelectorAll<HTMLElement>('[data-service-card]').forEach((card) => {
    const paths = card.querySelectorAll<SVGPathElement>('[data-service-icon] path');
    gsap.from(paths, {
      drawSVG: 0,
      duration: 1.8,
      stagger: 0.12,
      ease: 'power2.inOut',
      scrollTrigger: { trigger: card, start: 'top 85%' },
    });
  });
}
