# alexterry12-nextjs-wanderlust-explorer- 

## Design References

Before building, I studied three award-winning sites to guide the *motion,
feel, and interaction quality* of Wanderlust Explorer — the premium,
animated layer described in this project's agent instructions. The functional
card-grid-and-filter layout is my own, but these shaped how it should *move*.

1. **Dave Holloway — daveholloway.uk**
   An award-winning creative developer's portfolio (multiple GSAP Site of the
   Day wins). Reference for scroll-driven storytelling, staggered reveals, and
   the way work cards animate and transition — directly informed the
   scrollytelling hero and the Framer Motion entrance animations.

2. **Unseen Studio — unseen.co**
   Awwwards Design Studio of the Year. Reference for cinematic page entry, bold
   typographic hierarchy, and tactile micro-interactions ("click & hold", sound
   toggles, drag-to-explore). Shaped the premium, app-like feel and the
   hover/favorite micro-animations.

3. **50 Years Swiss Music Charts — 50-jahre-hitparade.ch**
   An immersive 3D WebGL data experience. Reference for fluid, latency-free
   transitions and the sense of exploring a large dataset spatially — informed
   the smooth layout glide when filtering the experience grid (achieved with
   Framer Motion layout animation rather than WebGL, per the project's
   no-heavy-3D constraint).

These guided the animation and interaction decisions; card layout, search, and
URL-driven filters follow the patterns common to discovery UIs like Airbnb
Experiences and GetYourGuide.