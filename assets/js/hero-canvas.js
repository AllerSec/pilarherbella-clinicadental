/* =============================================================================
   hero-canvas.js — playful, mouse-reactive hero scene (no library, 60fps).
   A soft field of drifting "enamel" orbs in the brand palette + a light glow
   that follows the cursor. Pauses off-screen, respects reduced-motion, and
   tears down cleanly. Distinctive, lightweight, bulletproof on GitHub Pages.
   ========================================================================== */
(function () {
  "use strict";
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = canvas.getContext("2d", { alpha: true });

  const PALETTE = [
    "rgba(47,155,145,",   // teal
    "rgba(120,200,190,",  // mint-teal
    "rgba(205,234,228,",  // mint
    "rgba(232,128,110,",  // coral (rare)
  ];

  let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  let orbs = [], raf = null, running = false;
  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

  function resize() {
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildOrbs();
  }

  function buildOrbs() {
    const count = Math.min(34, Math.round((w * h) / 26000));
    orbs = Array.from({ length: count }, (_, i) => {
      const big = Math.random() < 0.25;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: big ? 40 + Math.random() * 70 : 8 + Math.random() * 26,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        a: big ? 0.05 + Math.random() * 0.06 : 0.08 + Math.random() * 0.12,
        c: PALETTE[i % 5 === 0 ? 3 : i % 3],   // coral only occasionally
        ph: Math.random() * Math.PI * 2,
      };
    });
  }

  function frame() {
    raf = requestAnimationFrame(frame);
    ctx.clearRect(0, 0, w, h);

    // ease the cursor glow
    mouse.x += (mouse.tx - mouse.x) * 0.08;
    mouse.y += (mouse.ty - mouse.y) * 0.08;

    // cursor light
    if (mouse.x > -5000) {
      const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260);
      g.addColorStop(0, "rgba(47,155,145,0.10)");
      g.addColorStop(1, "rgba(47,155,145,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }

    const t = performance.now() * 0.001;
    for (const o of orbs) {
      o.x += o.vx; o.y += o.vy;
      // gentle drift wobble
      o.x += Math.sin(t * 0.4 + o.ph) * 0.12;
      // wrap
      if (o.x < -o.r) o.x = w + o.r; if (o.x > w + o.r) o.x = -o.r;
      if (o.y < -o.r) o.y = h + o.r; if (o.y > h + o.r) o.y = -o.r;

      // subtle attraction to cursor
      if (mouse.x > -5000) {
        const dx = mouse.x - o.x, dy = mouse.y - o.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 40000) { const f = (1 - d2 / 40000) * 0.4; o.x += (dx / Math.sqrt(d2 + 1)) * f; o.y += (dy / Math.sqrt(d2 + 1)) * f; }
      }

      const pulse = 1 + Math.sin(t * 0.8 + o.ph) * 0.06;
      const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r * pulse);
      g.addColorStop(0, o.c + (o.a + 0.04) + ")");
      g.addColorStop(1, o.c + "0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(o.x, o.y, o.r * pulse, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function play() { if (!running && !reduced) { running = true; frame(); } }
  function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = null; }

  // pointer
  window.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top;
  }, { passive: true });
  window.addEventListener("pointerleave", () => { mouse.tx = -9999; mouse.ty = -9999; });

  // only run while hero is in view
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => (en.isIntersecting ? play() : stop()));
  }, { threshold: 0.05 });

  // draw one static frame even under reduced motion
  function init() {
    resize();
    if (reduced) {
      // paint a single calm frame
      const tmp = orbs;
      ctx.clearRect(0, 0, w, h);
      for (const o of tmp) {
        const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
        g.addColorStop(0, o.c + (o.a + 0.04) + ")"); g.addColorStop(1, o.c + "0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }
    io.observe(canvas);
  }

  let rT;
  window.addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(resize, 180); }, { passive: true });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : play()));

  if (document.readyState !== "loading") init();
  else document.addEventListener("DOMContentLoaded", init);
})();
