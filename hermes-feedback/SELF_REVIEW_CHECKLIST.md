# Self-Review Checklist for Hermes

Run through this **before every commit**. If you can't answer "yes" to each question, fix the issue first.

## Accessibility

- [ ] Every interactive widget uses **one** ARIA pattern consistently (check: does the keyboard behavior match the ARIA roles?)
- [ ] Every control that changes content has `aria-controls` pointing to a panel with a matching `id` and `role`
- [ ] `prefers-reduced-motion` media query disables **every** `transition`, `transform`, and `@keyframes` in the stylesheet — not just scroll-behavior
- [ ] Heading levels don't skip (h1 → h2 → h3, never h1 → h3)
- [ ] Every SVG, chart, or image with information has a text alternative accessible to screen readers (`aria-describedby` → caption, or visually-hidden data)
- [ ] Color contrast passes 4.5:1 for normal text, 3:1 for large text (muted text on dark backgrounds is a common failure)

## Security

- [ ] No `innerHTML` with string interpolation of any variable — use `createElement` + `textContent`
- [ ] If SVG is built via string concat, every numeric value is validated with `Number.isFinite()` before interpolation
- [ ] CSP meta tag present in `<head>` for any HTML file served to users
- [ ] No hardcoded API keys, tokens, or credentials in committed code

## Performance

- [ ] No `backdrop-filter: blur()` unless the effect is genuinely visible and important
- [ ] No hardcoded content in HTML that JS immediately overwrites on load (double-render trap)
- [ ] Hover animations use `transform`/`opacity`, not `width`/`height`/`top`/`left`
- [ ] No `position: fixed` decorative overlays unless necessary (they force a separate compositor layer)

## Architecture

- [ ] Data and rendering logic live in separate files (or at least separate sections with a clear boundary)
- [ ] Every dynamic lookup (`obj[key]`, `map.get(id)`) is guarded against `undefined`
- [ ] No duplicate content between HTML templates and JS render functions

## Documentation & hygiene

- [ ] README instructions work from the project root without machine-specific absolute paths
- [ ] No dead CSS rules (run a visual diff or search for duplicate selectors in the same media query)
- [ ] Commit message explains **why**, not just **what** — "fix: X because Y", not "update files"

## After-the-fact validation

Before claiming the work is done:

- [ ] Loaded the built page in a browser and it renders without console errors
- [ ] Tab-navigated the whole page with keyboard only — every interactive thing is reachable and usable
- [ ] Toggled `prefers-reduced-motion` in DevTools and confirmed animations stop
- [ ] Checked DevTools Network tab: no 404s, no double-paints visible in Performance panel

If any of these fail, the work isn't done — fix and recheck.
