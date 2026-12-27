# Design
Landing concept: **the live horizon**. The landing page is the product. Test for every element: does it show something true about a world?

## Beats
1. Open: full-screen live sky. Giant serif word EARTH. Horizon line draws, sun rises.
2. Touch: drag the sun; the sky computes live. One short hint, gone after first drag.
3. Worlds: two half-visible planets at the screen edges (Mars, a binary world). Click: they swap in, parameters morph.
4. Time lever: a rock-strata timeline. Pulling to 250 Ma changes title, sky and readouts.
5. Scroll: descend through strata; each layer is an era with one surprising fact.
6. Enter: "Open the observatory" keeps the same world state.

## Taken from the references
- Ref 1: oversized serif over a full-bleed world; edge planets as switcher; one entrance language (draw, reveal, rise, settle) that runs once.
- Ref 2: scroll-linked depth with smoothing; a second section whose colour deepens with scroll.
- Not taken: their videos and images (not ours), generic nav links, pill "Get Started", glow text, endless rAF loop.

## Tokens
ink #0E0F0C, paper #E9E2D0, brass #B8893E, oxide #A4452C, sea #3E6E73.
Fraunces (display), IBM Plex Sans (text), IBM Plex Mono (numbers), loaded with next/font.
The sky is the only saturated thing.

## Motion
Entrance 1.4 s once; morphs 600 ms; time transition 2.4 s, skippable; counters 400 ms.
Animate transform and opacity. Stop render loops when offscreen or idle. Reduced motion: fades only.

## Access and fallback
Keyboard-operable sun and timeline, visible focus, AA contrast, text description of the sky, still gradient if WebGL fails.

## Banned
Purple-blue gradients, glass cards, emoji icons, feature-card rows, hype copy.
