/**
 * Hafif, her sayfada çalışan etkileşimler.
 * Ağır olanlar (GSAP, Lenis, parçacıklar) boşta kalınca (requestIdleCallback) yüklenir.
 */
declare global {
  interface Window { dataLayer: Record<string, unknown>[] }
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isDesktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;
const idle = (cb: () => void, timeout = 1500) =>
  'requestIdleCallback' in window ? window.requestIdleCallback(cb, { timeout }) : window.setTimeout(cb, 300);

/* ── 1. WhatsApp dönüşüm takibi ── */
window.dataLayer = window.dataLayer || [];
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-wa-key]');
  if (!a) return;
  window.dataLayer.push({ event: 'whatsapp_click', source: a.dataset.waSource ?? 'unknown', message_key: a.dataset.waKey });
});
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="tel:"]');
  if (a) window.dataLayer.push({ event: 'phone_click', source: a.dataset.source ?? 'link' });
});

/* ── 2. Scroll ile belirme (IntersectionObserver + CSS) ── */
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-in'));
}

/* ── 3. Fiyat sayacı ── */
const fmt = (n: number) => new Intl.NumberFormat('tr-TR').format(n);
const counters = document.querySelectorAll<HTMLElement>('[data-count-to]');
if (counters.length) {
  const cio = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        cio.unobserve(el);
        const to = Number(el.dataset.countTo);
        if (reduceMotion) { el.textContent = fmt(to); continue; }
        const from = Math.round(to * 0.6);
        const dur = 1400;
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 4);
          el.textContent = fmt(Math.round((from + (to - from) * eased) / 10) * 10);
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = fmt(to);
        };
        requestAnimationFrame(tick);
      }
    },
    { threshold: 0.6 },
  );
  counters.forEach((c) => cio.observe(c));
}

/* ── 4. Manyetik butonlar (yalnızca masaüstü) ── */
if (isDesktop && !reduceMotion) {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const strength = 0.22;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

/* ── 5. Ağır animasyonlar: boşta yükle ── */
if (!reduceMotion) {
  idle(() => {
    import('./motion').then((m) => m.initMotion({ isDesktop }));
    const canvas = document.querySelector<HTMLCanvasElement>('[data-particles]');
    const lowPower = (navigator.hardwareConcurrency || 8) <= 4;
    if (canvas && !lowPower) import('./particles').then((m) => m.initParticles(canvas));
  });
} else {
  // Hareket kapalıyken zaman çizelgesi ve alıntı tam görünür
  document.documentElement.classList.add('motion-static');
}

export {};
