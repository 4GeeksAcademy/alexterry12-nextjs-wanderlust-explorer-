# Agent Instructions — Wanderlust Explorer (React / Next.js)

> Build in order. Phase 1 (graded core) first — verify it works — then Phase 2 (polish).
> Do not start animation work until the Phase 1 gate passes.

---

## 0. Stack & Ground Rules
- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Data:** 100 experience objects in `src/data/experiences.ts`, typed against a shared `interface Experience`
  - Fields: `id`, `title`, `description`, `category`, `destination`, `price`, `rating`, `imageUrl`
  - Categories: Adventure, Culture, Food, Wellness, Nature
- Use the `Experience` interface everywhere — no untyped `any`
- Isolate animation into wrapper components; keep routing/filtering/data logic animation-free
- No Phase 2 feature may break or obscure a Phase 1 requirement

---

# PHASE 1 — Functional Core (build & verify FIRST)

## 1. URL-Driven State  *(highest priority — graded skill)*
- The URL is the single source of truth for search and filters
- Read/write search + filters (`category`, `destination`) via `useSearchParams`
- **Do NOT use `useState` for search or filters**
- Inputs pre-fill from the URL on load; `?search=sailing&category=adventure&destination=Croatia` renders a pre-filtered view
- Wrap router `push`/`replace` in `useTransition` to avoid input lag

## 2. Search & Filter Behavior
- Search matches experience **title** via case-insensitive regex (`/term/i`)
- Category + destination filters work independently and stack with search and each other

## 3. Favorites  *(this DOES use `useState` — do not over-apply Rule 1)*
- The "no `useState`" rule applies ONLY to search/filters
- Favorites live in a top-level `useState`, passed down as props
- Heart icon on each card toggles favorite in/out; no persistence yet

## 4. Pages & Routing
| Route | Purpose |
|-------|---------|
| `/` | Home: hero + CTA button → `/experiences` |
| `/experiences` | Explorer: card grid + search + category/destination filters (URL-reflected) |
| `/experiences/[id]` | Detail: one experience, fetched from local dataset by ID |
| `/favorites` | List of favorited experiences |
| `/profile` | Static mock profile + saved-favorites count |

## ✅ Phase 1 Gate — all must pass before Phase 2
- [ ] Shared direct link pre-fills inputs and renders correct filtered list
- [ ] Regex search + both filters stack correctly
- [ ] Favorites toggle and appear on `/favorites`; profile count accurate
- [ ] All five routes work without full page reloads

---

# PHASE 2 — High-Tech Polish (only after the gate passes)

> Keep all of these. They make the app feel premium. They are additive — none may regress Phase 1.

## 5. Layout Animation (Framer Motion)
- Use `framer-motion`; layout changes never snap or jump
- Wrap the card grid in `<motion.div layout>` so filtered cards glide into new positions
- **Exclusion:** no heavy 3D / WebGL — use Framer Motion layout animation instead

## 6. Premium Micro-Interactions
- **Card hover:** parallax scale — `group-hover:scale-105 transition-transform duration-500`
- **Favorite toggle:** heart micro-animation on click (scale-up + bounce or subtle particle burst), not a color swap — must not interfere with Rule 3 state logic

## 7. Cinematic Home Entry (Scrollytelling)
- Use GSAP `ScrollTrigger` or Framer Motion scroll viewports for the hero
- Typography/UI slide in or use staggered clip-path reveals on scroll; avoid static blocky layouts

## 8. Perceived Performance — No Spinners
- Never show a blank screen or generic spinner
- Use skeleton loading: grey `animate-pulse` blocks mimicking card geometry during load/layout shifts

---

## 9. Execution Protocol
1. **Core before cosmetics** — wire URL params, routing, dataset, filtering, favorites; verify against the Phase 1 gate
2. **Then animate** — add Phase 2 features one at a time, re-checking the gate after each
3. **Keep concerns separate** — animation in wrappers; core logic readable and animation-free
4. **The brief wins** — if polish conflicts with a graded requirement, the requirement takes precedence