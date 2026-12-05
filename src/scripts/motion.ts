/** GSAP + ScrollTrigger + Lenis kurulumları (tembel yüklenir) */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export async function initMotion({ isDesktop }: { isDesktop: boolean }) {
  gsap.registerPlugin(ScrollTrigger);

  // Yumuşak kaydırma — yalnızca masaüstü (mobilde native)
  if (isDesktop) {
    const { default: Lenis } = await import('lenis');
    const lenis = new Lenis({ duration: 1.15, easing: (t: number) => 1 - Math.pow(1 - t, 3), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    (window as unknown as { __lenis: unknown }).__lenis = lenis;
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    // Sayfa içi çapa linkleri
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href')!;
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: -90 });
      });
    });
  }

  // Seans zaman çizelgesi: altın çizgi scroll ile dolar
  document.querySelectorAll<HTMLElement>('[data-timeline]').forEach((tl) => {
    const fill = tl.querySelector<HTMLElement>('[data-timeline-fill]');
    if (fill) {
      gsap.fromTo(fill, { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: tl, start: 'top 70%', end: 'bottom 60%', scrub: 0.6 },
      });
    }
    tl.querySelectorAll<HTMLElement>('[data-step]').forEach((step) => {
      ScrollTrigger.create({
        trigger: step, start: 'top 68%',
        onEnter: () => step.classList.add('is-active'),
        onLeaveBack: () => step.classList.remove('is-active'),
      });
    });
  });

  // Felsefe alıntısı: kelime kelime belirme (scrub)
  document.querySelectorAll<HTMLElement>('[data-words]').forEach((q) => {
    const words = q.querySelectorAll<HTMLElement>('.w');
    gsap.fromTo(words, { opacity: 0.15 }, {
      opacity: 1, stagger: 0.08, ease: 'none',
      scrollTrigger: { trigger: q, start: 'top 80%', end: 'bottom 45%', scrub: 0.5 },
    });
  });

  // Paralaks katmanlar
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const amount = Number(el.dataset.parallax || 60);
    gsap.to(el, {
      y: amount, ease: 'none',
      scrollTrigger: { trigger: el.closest('section') ?? el, start: 'top top', end: 'bottom top', scrub: true },
    });
  });

  document.documentElement.classList.add('motion-ready');
  ScrollTrigger.refresh();
}
