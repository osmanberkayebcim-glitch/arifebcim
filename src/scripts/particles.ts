/** Hero'da yavaşça yükselen altın toz parçacıkları (canvas). Mobilde 12, masaüstünde 28. */
export function initParticles(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const isMobile = window.matchMedia('(max-width: 767px)').matches;
  const COUNT = isMobile ? 12 : 28;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0, h = 0, raf = 0, running = true;

  type P = { x: number; y: number; r: number; vy: number; vx: number; a: number; tw: number; ph: number };
  const parts: P[] = [];
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    w = rect.width; h = rect.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const spawn = (initial = false): P => ({
    x: Math.random() * w,
    y: initial ? Math.random() * h : h + 10,
    r: 0.6 + Math.random() * 1.8,
    vy: 0.12 + Math.random() * 0.35,
    vx: (Math.random() - 0.5) * 0.12,
    a: 0.25 + Math.random() * 0.55,
    tw: 0.005 + Math.random() * 0.015,
    ph: Math.random() * Math.PI * 2,
  });
  resize();
  for (let i = 0; i < COUNT; i++) parts.push(spawn(true));

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      p.y -= p.vy; p.x += p.vx; p.ph += p.tw;
      if (p.y < -10) Object.assign(p, spawn());
      const alpha = p.a * (0.6 + 0.4 * Math.sin(p.ph));
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
      g.addColorStop(0, `rgba(230,204,138,${alpha})`);
      g.addColorStop(1, 'rgba(201,162,74,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2); ctx.fill();
    }
    if (running) raf = requestAnimationFrame(draw);
  };
  canvas.classList.add('is-on');
  draw();

  // Ekran dışındayken durdur
  new IntersectionObserver(([e]) => {
    running = e.isIntersecting;
    cancelAnimationFrame(raf);
    if (running) raf = requestAnimationFrame(draw);
  }).observe(canvas);
  window.addEventListener('resize', resize, { passive: true });
}
