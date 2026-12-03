import { gsap, SplitText, prefersReducedMotion } from '@shared/lib/animations';

export function initManifestoAnimations(root: HTMLElement): void {
  const text = root.querySelector<HTMLElement>('[data-manifesto-text]');
  if (!text || prefersReducedMotion()) return;

  const split = SplitText.create(text, { type: 'words' });
  gsap.fromTo(
    split.words,
    { opacity: 0.15 },
    {
      opacity: 1,
      stagger: 0.1,
      ease: 'none',
      scrollTrigger: { trigger: text, start: 'top 75%', end: 'bottom 45%', scrub: true },
    },
  );
}
