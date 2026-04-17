# Review Findings — Full List

Twelve issues found in the Pinseeker build at commit `9e654da`. All fixed in this PR. Each one maps to a rule in `CODING_RULES.md`.

| # | Severity | Area | What was wrong | Fix |
|---|----------|------|----------------|-----|
| 001 | P1 | Accessibility | Scenario switcher mixed `role="group"`+`aria-pressed` with tablist keyboard nav | Converted to proper `role="tablist"` pattern |
| 002 | P1 | Architecture | Hero/metric/prep text hardcoded in HTML and also in JS scenarios — double render on load, silent drift between copies | Emptied the HTML; JS is single source of truth |
| 003 | P2 | Security | 5 render functions used `innerHTML` with template literal interpolation (latent XSS) | Replaced with `createElement` + `textContent` |
| 004 | P2 | Accessibility | `prefers-reduced-motion` block only disabled scroll-behavior; all hover transforms still fired | Added `transition: none` and `transform: none` overrides inside the media query |
| 005 | P2 | Performance | `backdrop-filter: blur(16px)` on 11+ panels caused mobile scroll jank | Removed; bumped background opacity to 0.95 (visually indistinguishable on dark bg) |
| 006 | P2 | Accessibility | Dispersion SVG only had `aria-label="Golf dispersion chart"`; no link to caption | Added `aria-describedby="dispersionCaption"` |
| 007 | P2 | Accessibility | 8 section headings used `<h3>` when they should have been `<h2>` | Promoted all section headings to h2; updated CSS selectors |
| 008 | P2 | Architecture | 176 lines of data + 159 lines of logic in one app.js file | Extracted scenarios into data.js |
| 009 | P3 | Documentation | README had hardcoded `/Users/foxtrot/Projects/pinseeker` path | Replaced with "From the project root" |
| 010 | P3 | Robustness | `scenarios[name]` with no null guard | Added `if (!data) { console.warn(...); return; }` |
| 011 | P3 | Cleanup | Duplicate CSS rule in 1080px breakpoint, unnecessary z-index, invisible pseudo-element, redundant rules | Deleted dead code |
| 012 | P3 | Security | No Content Security Policy meta tag | Added `default-src 'self'` CSP |

## Patterns worth internalizing

Looking across the 12 findings, three patterns recur:

### 1. "It works, so it's done" — a trap
Issues 001, 003, 004 all produced a **visually functional** widget. The bugs only surface when a screen reader user, an attacker, or a reduced-motion user interacts with it. **Don't use "I can click it and it responds" as your done signal.** Test with keyboard only, with a screen reader, with reduced-motion enabled.

### 2. "I'll add error handling later" — no, add it now
Issues 002, 009, 010 all come from skipping defensive code to move faster. The initial cost of adding a null guard, emptying duplicate HTML, or splitting data from logic is 30 seconds; the cost of cleaning up later is hours plus the risk of shipping the bug.

### 3. "Copy-paste from previous project" — audit what you paste
Issues 005, 007, 012 look like copy-paste from other projects or templates where those patterns made sense. `backdrop-filter` is great for a hero on a photo background; it's pure GPU cost on a dark flat panel. `<h3>` everywhere might match a different heading taxonomy in another project. Always re-evaluate whether imported patterns fit the current context.

## What was **right** in the original

Not everything was broken. Worth keeping in the repertoire:
- Zero dependencies, no build step — commendable for an MVP
- Skip link at the top of the page
- `prefers-reduced-motion` media query (just incomplete, not missing)
- `noscript` fallback banner
- CSS custom properties for theming
- Semantic HTML structure (sections, articles, nav)
- ARIA labels on nav, scenario switch, SVG (just the wrong pattern, not absent)
- Focus styles with `:focus-visible`
- Responsive breakpoints

The bones were solid. The failure mode was "wrote the right thing in spirit but missed the implementation details that make it actually work."
