---
status: pending
priority: p2
issue_id: "003"
tags: [code-review, security, xss]
dependencies: []
---

# innerHTML Usage Creates Latent XSS Surface

## Problem Statement

Five render functions use `.innerHTML` with template literals. Safe today (hardcoded data), but becomes critical XSS the moment dynamic data enters. Zero sanitization exists.

## Findings

- `app.js:201` — renderFitBars uses innerHTML
- `app.js:215` — renderDrills uses innerHTML
- `app.js:228` — renderPriorities uses innerHTML
- `app.js:237` — renderTimeline uses innerHTML
- `app.js:249-287` — renderDispersion builds SVG via string concat into innerHTML

## Proposed Solutions

Replace with `document.createElement` + `textContent` for text-rendering functions. Keep SVG string concat but validate numeric values. Alternatively, add `escapeHtml()` helper wrapping all interpolated values.

**Effort:** Medium | **Risk:** Low

## Acceptance Criteria

- [ ] No innerHTML with string-interpolated text content
- [ ] SVG numeric values validated
- [ ] Visual output unchanged
