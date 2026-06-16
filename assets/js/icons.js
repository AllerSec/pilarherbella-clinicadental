/* =============================================================================
   icons.js — injects an inline SVG <symbol> sprite once, so every page can use
   <svg class="ico"><use href="#i-phone"></use></svg> without duplicating paths.
   Treatment icons are line-style and animate via [data-draw] on the <use> host.
   ========================================================================== */
(function () {
  "use strict";
  const SPRITE = `
<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">
  <defs>
    <symbol id="i-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.95.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.86.35 1.81.59 2.81.72A2 2 0 0 1 22 16.92z"/>
    </symbol>
    <symbol id="i-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </symbol>
    <symbol id="i-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>
    </symbol>
    <symbol id="i-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>
    </symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6"/>
    </symbol>
    <symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 6 9 17l-5-5"/>
    </symbol>
    <symbol id="i-shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>
    </symbol>
    <symbol id="i-heart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 22l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>
    </symbol>
    <symbol id="i-spark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>
    </symbol>
    <symbol id="i-star" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 21.4l1.4-6.8L2.2 9.9l6.9-.8z"/></symbol>
    <symbol id="i-fb" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.5V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></symbol>
    <symbol id="i-ig" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></symbol>

    <!-- Treatment / tooth icons (line, draw-able) -->
    <symbol id="t-tooth" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M32 10c-7-5-16-4-19 3-2 5-1 11 1 19 1.5 6 2 14 5 19 2 3.5 5 2 6-2l3-12c.6-2.4 3.4-2.4 4 0l3 12c1 4 4 5.5 6 2 3-5 3.5-13 5-19 2-8 3-14 1-19-3-7-12-8-19-3-1 .7-1 .7-2 0z"/>
    </symbol>
    <symbol id="t-child" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="32" cy="20" r="9"/><path d="M16 52c0-9 7-16 16-16s16 7 16 16"/><path d="M26 20a6 4 0 0 0 12 0"/>
    </symbol>
    <symbol id="t-clean" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 8v22a12 12 0 0 0 24 0V8"/><path d="M20 14h24"/><path d="M32 42v14"/><path d="M26 56h12"/>
    </symbol>
    <symbol id="t-gum" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 40c0-6 4-10 8-10s6 3 6 8M52 40c0-6-4-10-8-10s-6 3-6 8"/><path d="M8 40c8 4 16 6 24 6s16-2 24-6"/><path d="M26 30c2-4 10-4 12 0"/>
    </symbol>
    <symbol id="t-implant" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M24 10h16l-3 12H27z"/><path d="M30 22h4l-1 8h-2z"/><path d="M31 30h2l-1 9h0z"/><path d="M30 39h4M29 45h6M30 51h4"/>
    </symbol>
    <symbol id="t-bone" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 24a6 6 0 1 1 8-8l8 8 8 8a6 6 0 1 1-8 8l-8-8-8-8z"/><path d="M44 24a6 6 0 1 0-8-8M20 40a6 6 0 1 0 8 8"/>
    </symbol>
    <symbol id="t-sinus" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 38c0-10 8-18 18-18s18 8 18 18"/><path d="M22 38v8M32 32v14M42 38v8"/><path d="M14 50h36"/>
    </symbol>
    <symbol id="t-root" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M32 8c-8-4-18 0-18 12 0 8 4 20 8 30 2 5 6 5 7 0l2-12M32 8c8-4 18 0 18 12 0 8-4 20-8 30-2 5-6 5-7 0l-2-12"/><path d="M32 30v12"/>
    </symbol>
    <symbol id="t-extract" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M28 12c-7-4-16 0-17 9-1 7 2 16 5 24 2 5 6 4 7-1l2-10"/><path d="M40 20l14 14M54 20 40 34"/>
    </symbol>
    <symbol id="t-face" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M32 8c12 0 20 9 20 22 0 14-9 26-20 26S12 44 12 30C12 17 20 8 32 8z"/><path d="M24 28h.01M40 28h.01"/><path d="M26 40c3 3 9 3 12 0"/>
    </symbol>
    <symbol id="t-thread" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 20c8 0 8 8 16 8s8-8 16-8M12 36c8 0 8 8 16 8s8-8 16-8"/><circle cx="12" cy="20" r="2.5"/><circle cx="44" cy="44" r="2.5"/>
    </symbol>
    <symbol id="t-drop" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M32 8c8 12 14 20 14 28a14 14 0 0 1-28 0c0-8 6-16 14-28z"/><path d="M26 36a6 6 0 0 0 6 6"/>
    </symbol>
    <symbol id="t-leaf" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M16 48C16 28 32 14 50 14c2 18-12 34-30 34-2 0-4-.2-4-.2z"/><path d="M22 42 46 18"/>
    </symbol>
  </defs>
</svg>`;
  function inject() {
    if (document.getElementById("phb-sprite")) return;
    const div = document.createElement("div");
    div.id = "phb-sprite";
    div.innerHTML = SPRITE;
    document.body.insertBefore(div, document.body.firstChild);
  }
  if (document.readyState !== "loading") inject();
  else document.addEventListener("DOMContentLoaded", inject);
})();
