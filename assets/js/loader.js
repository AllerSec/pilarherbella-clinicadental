/* =============================================================================
   loader.js — first-visit-only page loader
   Shows an animated tooth that "fills" with teal + a smile arc that draws
   itself. Sets sessionStorage so subsequent subpage navigation skips it.
   Must run as early as possible (before paint) — included in <head>.
   ========================================================================== */
(function () {
  "use strict";
  const KEY = "phb_seen_loader";
  const root = document.documentElement;

  // Skip entirely on repeat visits within the session OR reduced motion.
  let seen = false;
  try { seen = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (seen || reduced) {
    root.classList.add("loader-skip");
    return;
  }
  root.classList.add("loading");

  function dismiss() {
    const el = document.getElementById("page-loader");
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    root.classList.remove("loading");
    if (!el) return;
    el.classList.add("is-done");
    el.addEventListener("transitionend", () => el.remove(), { once: true });
    // safety removal
    setTimeout(() => el && el.remove(), 1200);
  }

  // Dismiss when the window finishes loading, but guarantee a minimum so the
  // animation is seen, and a maximum so it never traps the user.
  const start = performance.now();
  const MIN = 1500, MAX = 4000;
  function finish() {
    const elapsed = performance.now() - start;
    setTimeout(dismiss, Math.max(0, MIN - elapsed));
  }
  if (document.readyState === "complete") finish();
  else window.addEventListener("load", finish, { once: true });
  setTimeout(dismiss, MAX);
})();
