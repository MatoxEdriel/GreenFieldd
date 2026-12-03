import { gsap, SplitText, prefersReducedMotion } from '@shared/lib/animations';

export function initHeroAnimations(root: HTMLElement): void {
  const title = root.querySelector<HTMLElement>('[data-hero-title]');
  const media = root.querySelector<HTMLElement>('[data-hero-media]');
  const content = root.querySelector<HTMLElement>('[data-hero-content]');
  const fades = root.querySelectorAll<HTMLElement>('[data-hero-fade]');
  if (!title || !media || !content) return;

  if (prefersReducedMotion()) {
    gsap.set([title, ...fades], { autoAlpha: 1 });
    return;
  }

  gsap.fromTo(media, { scale: 1.15 }, { scale: 1, duration: 2.4, ease: 'expo.out' });

  SplitText.create(title, {
    type: 'lines',
    mask: 'lines',
    autoSplit: true,
    onSplit(self) {
      gsap.set(title, { autoAlpha: 1 });
      return gsap.from(self.lines, {
        yPercent: 110,
        duration: 1.4,
        stagger: 0.12,
        ease: 'expo.out',
        delay: 0.3,
      });
    },
  });

  gsap.fromTo(
    fades,
    { autoAlpha: 0, y: 24 },
    { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.12, delay: 0.9, ease: 'power3.out' },
  );

  const scrub = { trigger: root, start: 'top top', end: 'bottom top', scrub: true };
  gsap.to(media, { yPercent: 18, ease: 'none', scrollTrigger: scrub });
  gsap.to(content, { yPercent: -25, autoAlpha: 0, ease: 'none', scrollTrigger: scrub });
}
