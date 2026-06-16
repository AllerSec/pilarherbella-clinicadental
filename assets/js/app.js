/* =============================================================================
   app.js — core interactions (no dependencies)
   Header scroll state, mobile menu, magnetic buttons, counters, FAQ,
   "ver más" collapses, current-year, smooth anchor offset.
   ========================================================================== */
(function () {
  "use strict";
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Sticky header condense ------------------------------------------- */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- Mobile menu ------------------------------------------------------- */
  const burger = document.querySelector(".burger");
  const mobileNav = document.querySelector(".mobile-nav");
  if (burger && mobileNav) {
    const close = () => { document.body.classList.remove("menu-open"); burger.setAttribute("aria-expanded", "false"); };
    burger.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  /* ---- Desktop dropdowns: keyboard + touch friendliness ------------------ */
  document.querySelectorAll(".nav .has-menu").forEach(function (item) {
    var trigger = item.querySelector(".menu-trigger");
    var dd = item.querySelector(".dropdown");
    if (!trigger || !dd) return;
    // On coarse pointers, first tap opens the menu instead of navigating.
    if (window.matchMedia("(pointer: coarse)").matches) {
      trigger.addEventListener("click", function (e) {
        if (!item.classList.contains("open")) {
          e.preventDefault();
          document.querySelectorAll(".nav .has-menu.open").forEach(function (o) { if (o !== item) o.classList.remove("open"); });
          item.classList.add("open");
        }
      });
    }
    item.addEventListener("keydown", function (e) { if (e.key === "Escape") { item.classList.remove("open"); trigger.focus(); } });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav .has-menu")) document.querySelectorAll(".nav .has-menu.open").forEach(function (o) { o.classList.remove("open"); });
  });

  /* ---- Magnetic buttons + ripple sheen ----------------------------------- */
  if (!prefersReduced && window.matchMedia("(pointer:fine)").matches) {
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const mx = e.clientX - r.left, my = e.clientY - r.top;
        btn.style.setProperty("--mx", mx + "px");
        btn.style.setProperty("--my", my + "px");
        const dx = (mx - r.width / 2) / r.width, dy = (my - r.height / 2) / r.height;
        btn.style.transform = `translate(${dx * 6}px, ${dy * 6}px)`;
      });
      btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
    });
  }

  /* ---- Count-up numbers (data-count) ------------------------------------- */
  const counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    const run = (el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      if (prefersReduced) { el.textContent = target + suffix; return; }
      const dur = 1400, t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.4 });
    counters.forEach((c) => io.observe(c));
  }

  /* ---- "Ver más" collapses (mobile long lists) --------------------------- */
  document.querySelectorAll("[data-collapse-toggle]").forEach((btn) => {
    const target = document.querySelector(btn.dataset.collapseToggle);
    if (!target) return;
    btn.addEventListener("click", () => {
      const expanded = target.classList.toggle("is-open");
      target.querySelectorAll("[data-collapse-item]").forEach((it) => it.classList.toggle("is-hidden", !expanded));
      btn.querySelector("[data-collapse-label]").textContent = expanded ? btn.dataset.less || "Ver menos" : btn.dataset.more || "Ver más";
    });
  });

  /* ---- Current year ------------------------------------------------------ */
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

})();
