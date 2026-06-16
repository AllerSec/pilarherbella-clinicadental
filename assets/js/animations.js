/* =============================================================================
   animations.js — GSAP + ScrollTrigger choreography.
   Loaded deferred, after gsap + ScrollTrigger CDN scripts. Uses matchMedia for
   responsive + reduced-motion, autoAlpha for reveals, timelines (no chained
   delays), and draws SVG smile arcs on scroll. Cleans up on pagehide.
   ========================================================================== */
(function () {
  "use strict";
  if (!window.gsap) return;
  const { gsap } = window;
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();
  // Below-fold helper: only animate-in things the user hasn't seen yet, so
  // above-fold content is never hidden (no flash, crawler-safe, no-JS-safe).
  const belowFold = (el) => el.getBoundingClientRect().top > window.innerHeight * 0.9;

  /* ---- Reduced motion: just make everything visible --------------------- */
  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.set("[data-reveal]", { autoAlpha: 1, y: 0, x: 0, clearProps: "all" });
    document.querySelectorAll("[data-draw]").forEach((p) => p.style.strokeDashoffset = "0");
  });

  /* ---- Full motion ------------------------------------------------------- */
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    /* Hero entrance (only if a hero exists & not navigated past) */
    const hero = document.querySelector("[data-hero]");
    if (hero) {
      const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.9 } });
      tl.from("[data-hero-line]", { yPercent: 120, autoAlpha: 0, stagger: 0.08 }, 0.1)
        .from("[data-hero-sub]", { y: 22, autoAlpha: 0 }, "-=0.5")
        .from("[data-hero-actions] > *", { y: 18, autoAlpha: 0, stagger: 0.08 }, "-=0.45")
        .from("[data-hero-meta] > *", { y: 12, autoAlpha: 0, stagger: 0.06 }, "-=0.4")
        .from("[data-hero-media]", { y: 40, autoAlpha: 0, scale: 0.96, duration: 1.1 }, "-=0.9")
        .from("[data-hero-badge]", { scale: 0.7, autoAlpha: 0, ease: "back.out(1.7)" }, "-=0.5");

      // self-drawing smile underline in hero
      const arc = hero.querySelector("[data-smile-arc]");
      if (arc) {
        const len = arc.getTotalLength();
        gsap.set(arc, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(arc, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, "-=0.6");
      }
    }

    /* Generic scroll reveals — only animate elements still below the fold */
    gsap.utils.toArray("[data-reveal]").forEach((el) => {
      if (!belowFold(el)) return; // already visible: leave it alone
      const dist = parseFloat(el.dataset.revealY || 28);
      const x = parseFloat(el.dataset.revealX || 0);
      gsap.fromTo(el,
        { autoAlpha: 0, y: dist, x: x },
        {
          autoAlpha: 1, y: 0, x: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
    });

    /* Staggered groups (cards, chips, lists) */
    gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
      if (!belowFold(group)) return;
      const items = group.querySelectorAll("[data-reveal-item]");
      gsap.fromTo(items,
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.09,
          scrollTrigger: { trigger: group, start: "top 88%", once: true },
        });
    });

    /* SVG draw-on-scroll for section dividers / icons */
    gsap.utils.toArray("[data-draw]").forEach((path) => {
      const len = path.getTotalLength ? path.getTotalLength() : 300;
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut",
        scrollTrigger: { trigger: path.closest("[data-draw-trigger]") || path, start: "top 85%" },
      });
    });

    /* Parallax on flagged media */
    mm.add("(min-width: 768px)", () => {
      gsap.utils.toArray("[data-parallax]").forEach((el) => {
        const amt = parseFloat(el.dataset.parallax || 60);
        gsap.fromTo(el, { y: -amt / 2 }, {
          y: amt / 2, ease: "none",
          scrollTrigger: { trigger: el.closest("[data-parallax-wrap]") || el, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });
    });

    /* Subtle mouse tilt on hero media (desktop, fine pointer) */
    mm.add("(min-width: 980px) and (pointer: fine)", () => {
      const media = document.querySelector("[data-tilt]");
      if (!media) return;
      const qX = gsap.quickTo(media, "rotationY", { duration: 0.6, ease: "power3" });
      const qY = gsap.quickTo(media, "rotationX", { duration: 0.6, ease: "power3" });
      const onMove = (e) => {
        const r = media.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        qX(dx * 7); qY(-dy * 7);
      };
      window.addEventListener("pointermove", onMove);
      gsap.set(media, { transformPerspective: 900, transformStyle: "preserve-3d" });
      return () => window.removeEventListener("pointermove", onMove);
    });
  });

  /* Refresh once fonts/images settle */
  window.addEventListener("load", () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());

  /* Cleanup */
  window.addEventListener("pagehide", () => { mm.revert(); ScrollTrigger.getAll().forEach((t) => t.kill()); });
})();
