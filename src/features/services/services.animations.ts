import { gsap, prefersReducedMotion } from '@shared/lib/animations';

export function initServicesAnimations(root: HTMLElement): void {
  if (prefersReducedMotion()) return;

  root.querySelectorAll<HTMLElement>('[data-service-card]').forEach((card) => {
    const paths = card.querySelectorAll<SVGPathElement>('[data-service-icon] path');
    gsap.from(paths, {
      drawSVG: 0,
      duration: 2.6,
      stagger: 0.1,
      ease: 'sine.inOut',
      scrollTrigger: { trigger: card, start: 'top 85%' },
    });
  });
}
