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

  gsap.fromTo(media, { scale: 1.15 }, { scale: 1, duration: 1.8, ease: 'power2.out' });

  SplitText.create(title, {
    type: 'lines',
    mask: 'lines',
    autoSplit: true,
    onSplit(self) {
      gsap.set(title, { autoAlpha: 1 });
      return gsap.from(self.lines, {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.08,
        ease: 'expo.out',
        delay: 0.15,
      });
    },
  });

  gsap.fromTo(
    fades,
    { autoAlpha: 0, y: 24 },
    { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, delay: 0.5, ease: 'power3.out' },
  );

  const scrub = { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.6 };
  gsap.to(media, { yPercent: 18, ease: 'none', scrollTrigger: scrub });
  gsap.to(content, { yPercent: -25, autoAlpha: 0, ease: 'none', scrollTrigger: scrub });
}
