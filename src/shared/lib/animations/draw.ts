import { gsap, prefersReducedMotion } from './gsap';

export function initIsoDraw(): void {
  if (prefersReducedMotion()) return;

  gsap.utils.toArray<SVGSVGElement>('[data-iso-draw]').forEach((svg) => {
    gsap.from(svg.querySelectorAll('path'), {
      drawSVG: 0,
      duration: 1.4,
      stagger: 0.05,
      ease: 'sine.inOut',
      scrollTrigger: { trigger: svg, start: 'top 85%' },
    });
  });
}
