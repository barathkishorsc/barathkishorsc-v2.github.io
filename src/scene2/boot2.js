// Scene two — Calm, minimal ambient PCB copper-trace canvas.
// Subtle 45-degree routed traces, tiny vias, and slow signal pulses sit softly
// behind the readable corporate-friendly content so nothing distracts the eye.

export async function initUniverse() {
  const section = document.getElementById('universe');
  const canvas = document.getElementById('uniStage');
  if (!section || !canvas) return null;

  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1280;
  let H = 720;
  let dpr = 1;
  let traces = [];
  let vias = [];

  function buildBoard() {
    traces = [];
    vias = [];
    let seed = 2026;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const grid = 48;
    const cols = Math.ceil(W / grid);
    const rows = Math.ceil(H / grid);
    const count = Math.max(10, Math.min(18, Math.round(W / 80)));

    for (let i = 0; i < count; i++) {
      let cx = Math.floor(rnd() * cols) * grid;
      let cy = Math.floor(rnd() * rows) * grid;
      const pts = [[cx, cy]];
      const segs = 3 + Math.floor(rnd() * 3);
      let dir = Math.floor(rnd() * 4);
      for (let s = 0; s < segs; s++) {
        const len = (2 + Math.floor(rnd() * 4)) * grid;
        if (s % 2 === 1) {
          const d = (1 + Math.floor(rnd() * 2)) * grid;
          cx += (dir % 2 === 0 ? 1 : -1) * d;
          cy += (dir < 2 ? 1 : -1) * d;
        } else {
          if (dir === 0) cx += len;
          else if (dir === 1) cx -= len;
          else if (dir === 2) cy += len;
          else cy -= len;
        }
        pts.push([cx, cy]);
        dir = (dir + (rnd() > 0.5 ? 1 : 3)) % 4;
      }

      let total = 0;
      for (let k = 1; k < pts.length; k++) {
        total += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
      }
      traces.push({ pts, total: Math.max(1, total), speed: 0.045 + rnd() * 0.055, phase: rnd() });
      vias.push({ x: pts[0][0], y: pts[0][1] });
      vias.push({ x: pts[pts.length - 1][0], y: pts[pts.length - 1][1] });
    }
  }

  function resize() {
    const r = section.getBoundingClientRect();
    W = Math.max(320, Math.round(r.width));
    H = Math.max(480, Math.round(r.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildBoard();
  }
  resize();

  let resizeId;
  window.addEventListener('resize', () => {
    clearTimeout(resizeId);
    resizeId = setTimeout(resize, 160);
  });

  function pointAlong(tr, frac) {
    let target = frac * tr.total;
    for (let i = 1; i < tr.pts.length; i++) {
      const a = tr.pts[i - 1];
      const b = tr.pts[i];
      const seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (target <= seg || i === tr.pts.length - 1) {
        const u = seg > 0 ? Math.min(1, target / seg) : 0;
        return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
      }
      target -= seg;
    }
    return tr.pts[0];
  }

  function draw(t) {
    if (!ctx) return;
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#070a0f');
    bg.addColorStop(1, '#06080c');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // very subtle corner ambient warmth
    const glow = ctx.createRadialGradient(W * 0.82, H * 0.16, 10, W * 0.82, H * 0.16, Math.max(W, H) * 0.45);
    glow.addColorStop(0, 'rgba(224, 159, 86, 0.085)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // faint blueprint dot matrix
    const step = 48;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
    for (let x = 24; x < W; x += step) {
      for (let y = 24; y < H; y += step) {
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }

    // restrained copper traces
    for (const tr of traces) {
      ctx.strokeStyle = 'rgba(224, 159, 86, 0.14)';
      ctx.lineWidth = 1.25;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      tr.pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.stroke();

      if (!reduced) {
        const f = (t * tr.speed + tr.phase) % 1;
        const [px, py] = pointAlong(tr, f);
        const halo = ctx.createRadialGradient(px, py, 0, px, py, 10);
        halo.addColorStop(0, 'rgba(244, 194, 126, 0.65)');
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(px, py, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (const v of vias) {
      ctx.beginPath();
      ctx.arc(v.x, v.y, 3, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(224, 159, 86, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  const state = { running: false, visible: false, raf: 0, t0: performance.now() };
  const frame = (now) => {
    if (!state.running) return;
    draw((now - state.t0) / 1000);
    state.raf = requestAnimationFrame(frame);
  };
  const start = () => {
    if (state.running) return;
    state.running = true;
    section.classList.add('is-on');
    if (reduced) { draw(0); return; }
    state.raf = requestAnimationFrame(frame);
  };
  const stop = () => { state.running = false; cancelAnimationFrame(state.raf); };

  new IntersectionObserver((entries) => {
    for (const e of entries) {
      state.visible = e.isIntersecting;
      if (e.isIntersecting) start(); else stop();
    }
  }, { threshold: 0.12 }).observe(section);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') stop();
    else if (state.visible) start();
  });

  draw(0);
  window.__uni = { section };
  return { section };
}
