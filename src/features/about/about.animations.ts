import { gsap, prefersReducedMotion } from '@shared/lib/animations';

export function initAboutAnimations(root: HTMLElement): void {
  const frame = root.querySelector<HTMLElement>('[data-about-frame]');
  const image = root.querySelector<HTMLElement>('[data-about-image]');
  if (!frame || !image || prefersReducedMotion()) return;

  gsap.fromTo(
    frame,
    { clipPath: 'inset(100% 0% 0% 0%)' },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: frame, start: 'top 80%' },
    },
  );

  gsap.fromTo(
    image,
    { yPercent: -1 },
    {
      yPercent: 1,
      ease: 'none',
      scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
    },
  );
}
