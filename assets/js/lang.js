/* =============================================================================
   lang.js — language autodetection (browser-based, NOT IP/geolocation).
   Detects the visitor's preferred language from navigator.languages and
   redirects to the matching localized site root, remembering their choice.

   RULES:
   - Spanish ("/") is the default root.
   - Euskara ("/eu/") is NEVER selected automatically (brand decision); it is
     only reachable by an explicit click on the language switcher.
   - Only redirects to locales that actually exist (AVAILABLE allowlist), so
     this is a safe no-op until other language folders are published.
   - Respects a manual choice stored in localStorage and a ?lang override.
   - Never loops: only acts on the canonical Spanish root once per visit.
   ========================================================================== */
(function () {
  "use strict";

  // Locales that are actually published. Spanish is the root ("").
  // Add "en", "fr" here (and create /en/, /fr/) when those pages ship.
  var AVAILABLE = { es: "/" /*, en: "/en/", fr: "/fr/" */ };
  var AUTO_BLOCKED = ["eu"]; // never auto-redirect into these
  var KEY = "phb_lang";

  function pickLocale() {
    var langs = (navigator.languages && navigator.languages.length)
      ? navigator.languages : [navigator.language || "es"];
    for (var i = 0; i < langs.length; i++) {
      var code = String(langs[i] || "").slice(0, 2).toLowerCase();
      if (AUTO_BLOCKED.indexOf(code) !== -1) continue;
      if (AVAILABLE[code]) return code;
    }
    return "es";
  }

  try {
    var params = new URLSearchParams(location.search);
    var override = params.get("lang");
    if (override && AVAILABLE[override]) {
      localStorage.setItem(KEY, override);
      if (!location.pathname.startsWith(AVAILABLE[override])) {
        location.replace(AVAILABLE[override]);
        return;
      }
    }

    // Only auto-decide from the Spanish site root, to avoid redirect loops
    // and to never override a visitor who navigated deeper.
    var atSpanishRoot = location.pathname === "/" || location.pathname === "/index.html";
    if (!atSpanishRoot) return;

    var stored = localStorage.getItem(KEY);
    var target = stored && AVAILABLE[stored] ? stored : pickLocale();

    if (AVAILABLE[target] && AVAILABLE[target] !== "/" ) {
      location.replace(AVAILABLE[target]);
    }
  } catch (e) { /* localStorage blocked, etc. — stay on Spanish */ }
})();
