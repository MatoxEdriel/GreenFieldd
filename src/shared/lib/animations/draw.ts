import { gsap, prefersReducedMotion } from './gsap';

export function initIsoDraw(): void {
  if (prefersReducedMotion()) return;

  gsap.utils.toArray<SVGSVGElement>('[data-iso-draw]').forEach((svg) => {
    const paths = svg.querySelectorAll('path');
    gsap.from(paths, {
      drawSVG: 0,
      duration: 1.4,
      stagger: { amount: Math.min(1.2, paths.length * 0.05) },
      ease: 'sine.inOut',
      scrollTrigger: { trigger: svg, start: 'top 85%' },
    });
  });
}
