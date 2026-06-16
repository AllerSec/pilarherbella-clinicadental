# DESIGN.md — Clínica Dental Pilar Herbella

## Aesthetic lane
**"Calm clinical craft."** A bright, immaculate, breathing clinic — the antithesis of
both the generic blue-corporate dental template AND the editorial-serif AI cliché.
Reference points: the soft mint-and-white of the real gabinete photos, Scandinavian
medical calm, an alive organic motion system (enamel arcs, breathing light, a smile
that draws itself). NOT cards-in-a-grid. NOT a hero-metric template. NOT eyebrows on
every section.

The scene sentence: *"A south-facing Irún clinic at 10am — sunlight through the blinds
on mint-green cabinetry and white enamel, calm, unhurried, trusted for 28 years."*

## Identity preservation
The logo and the real clinic photos commit the brand to **teal/turquoise + mint + warm
white**. Identity-preservation wins over the palette script's olive seed. Teal carries
the brand; the surface stays a true near-white so we never double-tint.

## Color strategy — Committed (teal carries ~30–45% of surface)
OKLCH tokens (in `:root`):

| role | token | OKLCH | hex-ish | use |
|---|---|---|---|---|
| brand (primary) | `--teal` | `oklch(0.62 0.085 195)` | #2f9b91 | logo teal, CTAs, links, accents |
| brand deep | `--teal-700` | `oklch(0.48 0.075 198)` | #1f7269 | hover, headings on light |
| brand ink | `--teal-900` | `oklch(0.30 0.045 200)` | #123f3a | dark sections bg |
| mint surface | `--mint` | `oklch(0.965 0.022 185)` | #e8f6f3 | tinted section bg |
| mint deep | `--mint-200`| `oklch(0.93 0.035 183)` | #cdeae4 | borders, chips |
| coral accent | `--coral` | `oklch(0.72 0.13 28)` | #e8806e | sparingly: highlight, smile lip |
| gold (aesthetic) | `--gold` | `oklch(0.80 0.09 75)` | #d6a85f | aesthetics section accent only |
| bg | `--bg` | `oklch(0.995 0.003 190)` | ~#fdfefe | body (near-pure, faint teal tint) |
| surface | `--surface`| `oklch(1 0 0)` | #ffffff | cards/panels |
| ink | `--ink` | `oklch(0.26 0.02 210)` | #2a3536 | body text (>7:1) |
| ink-soft | `--ink-2` | `oklch(0.44 0.02 210)` | #5a6769 | secondary text (≥4.5:1) |

Contrast: body `--ink` on `--bg` ≈ 11:1. `--ink-2` on white ≈ 5.2:1. White on `--teal` ≈ 3.4:1 → only for large/bold CTA text; small text on teal uses `--teal-900`-on-mint instead.

## Typography
- **Display:** Bricolage Grotesque (variable, self-hosted) — humanist, slightly wonky,
  warm and characterful. Not a reflex serif, not Inter. Used for h1–h3, big numbers.
- **Body/UI:** Hanken Grotesk (self-hosted 400/500/600/700) — neutral, very legible.
- Contrast axis = personality vs neutrality (Bricolage's optical quirk vs Hanken's calm).
- Scale: fluid `clamp()`, ratio ~1.25. Display h1 max `clamp(2.5rem, 6vw, 5rem)` (≤6rem).
- Letter-spacing on display ≥ -0.03em. `text-wrap: balance` on headings, `pretty` on prose.

## Signature motion / creative system (the "50 ideas", distilled)
1. **First-visit-only page loader**: logo tooth where the enamel "fills" with teal +
   a smile arc draws itself (SVG stroke-dashoffset). Sets `sessionStorage` so it never
   repeats within the session / on subpage navigation.
2. **Hero canvas scene**: mouse-reactive field of soft floating "enamel" particles +
   a parallax light gradient that follows the cursor (custom canvas, prefers-reduced-motion safe).
3. **Self-drawing smile arc** SVG motif reused as section divider, animated on scroll.
4. **Animated tooth SVGs** for each treatment instead of emoji — line-draw on reveal,
   gentle idle "breathing" pulse.
5. **Treatment journey**, not a card grid: a guided horizontal/scroll narrative with
   sticky imagery + symmetric two-column rows (no orphaned last row — counts curated to even).
6. **Insurance logos** as an infinite, pausable marquee of text chips (30+ companies),
   teal on mint, hover lifts.
7. **Counter**: "28" years counts up on scroll.
8. **Magnetic CTA buttons** + ripple micro-interaction; phone button pulses subtly.
9. **Mouse-reactive tilt** on hero portrait / clinic photos (transform, throttled).
10. **Scroll-reveal** staggered per section (autoAlpha, ScrollTrigger), each tuned to content.
11. **Custom 404**: a lost tooth floating in teal space, auto-redirect countdown to home.
12. **Sticky header** that condenses + grows a backdrop on scroll; mobile slide-in menu.
13. **Tooltip micro-interactions** on insurance chips & contact items.
14. **Section dividers**: layered SVG "enamel" waves, parallaxed.
15. **Pre-rendered full site assets** loaded on first paint so subpage nav is instant.

## Layout rules
- Symmetric containers everywhere; grids use `auto-fit minmax` OR fixed even counts so
  there is **never an orphaned last row**. Treatment counts chosen to fill rows (dental 9,
  shown 3×3; aesthetic 4, shown 2×2). On mobile: stack + "ver más" where lists are long.
- Max content width 1200px, generous fluid spacing with `clamp()`.
- z-index scale tokens: base/raised/header/overlay/modal/loader.

## Imagery
Real clinic photos (gabinete, recepción, sonrisa) carry authenticity; verified Unsplash
dental/aesthetic photos fill treatment context. All converted to WebP w/ JPG fallback.
6 images minimum per page.

## Accessibility / perf
WCAG 2.2 AA, semantic landmarks, skip link, focus-visible rings, reduced-motion full
fallbacks, lazy-loaded below-fold images, preloaded hero + fonts, deferred GSAP.
