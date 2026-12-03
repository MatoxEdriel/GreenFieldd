import { gsap, prefersReducedMotion } from './gsap';

export function initIsoDraw(): void {
  if (prefersReducedMotion()) return;

  gsap.utils.toArray<SVGSVGElement>('[data-iso-draw]').forEach((svg) => {
    const paths = svg.querySelectorAll('path');
    const labels = svg.querySelectorAll('[data-iso-label]');
    const timeline = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 85%' } });

    timeline.from(paths, {
      drawSVG: 0,
      duration: 1.4,
      stagger: { amount: Math.min(1.2, paths.length * 0.05) },
      ease: 'sine.inOut',
    });

    if (labels.length) {
      timeline.from(
        labels,
        { autoAlpha: 0, y: 4, duration: 0.6, stagger: 0.15, ease: 'power2.out' },
        '-=0.4',
      );
    }
  });
}
