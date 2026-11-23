# Homepage Visual & Functional QA Progress

Source of truth: `../resources/references/Homepage/Homepage Desktop.png` & `Homepage Mobile.png` (sliced into `reference/desktop/` and `reference/mobile/`).

| # | Section | Status | Desktop Delta / Mismatch | Mobile Delta / Mismatch | Notes |
| --- | --- | --- | --- | --- | --- |
| 01 | hero (+header) | approved-frozen | +0px / 3.19% | +0px / 4.46% (unmasked) | Glass scrolled navbar (white logo on hero, orange-black logo below hero) + char SplitTitle + RevealText + HeroFeatureCard + SlidingText + ScrollDown bounce |
| 02 | partners | in-review | +0px / 0.93% | +0px / 7.33% (SVG inter-logo spacing differs from ref) | Edge fade mask, mobile crop alignment, GSAP infinite marquee (pause-on-hover, reduced-motion static) |
| 03 | values | in-review | -0.6px / 8.13% (3.75% masked) | -1px / 9.12% (5.81% masked) | Frosted glass Character list, aligned Character crop (14%/15%), SplitTitle + RevealText + GSAP wave draw & 87% counter + card hovers |
| 04 | program | in-review | +0.4px / 2.42% | +0.4px / 1.96% | Auto-advancing 5-program cyclic carousel (4s marquee-style rotation, pause on hover/focus/offscreen, Prev/Next, clickable side previews, keyboard arrows, mobile swipe), crisp chevron SVGs, Button+SlidingText CTA, GSAP scroll & slide transitions (reduced-motion safe) |
| 05 | facilities | in-review | +0.4px / 3.50% | +0.4px / 4.29% | Exact 50/50 desktop grid (644px/644px), frosted glass preview pills, 3-slide auto-advancing carousel (4.5s, pause on hover/focus/offscreen), clickable previews, crisp chevrons, mobile swipe, GSAP scroll & slide transitions (reduced-motion safe) |
| 06 | schedule | in-review | -1.6px / 3.83% | +0.4px / 4.70% | Interactive + 4.5s auto-cycling spotlight (desktop & mobile), fixed desktop floating photo (`right-[198px]` + `scale-[1.09]` letterbox crop), fixed mobile pagination spacing (`+8px`) & crisp chevrons, GSAP scroll & reveal transitions (reduced-motion safe) |
| 07 | events | pending | - | - | |
| 08 | cta | pending | - | - | |
| 09 | membership | pending | - | - | |
| 10 | testimonials | pending | - | - | |
| 11 | blog | pending | - | - | |
| 12 | faq | pending | - | - | |
| 13 | footer | pending | - | - | |
