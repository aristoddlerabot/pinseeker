---
status: pending
priority: p2
issue_id: "005"
tags: [code-review, performance, css]
dependencies: []
---

# backdrop-filter: blur(16px) Causes GPU Overhead on All Panels

## Problem Statement

Every `.panel` element (11+ elements) uses `backdrop-filter: blur(16px)`, the single most expensive CSS property in the file. Combined with the layered radial-gradient body background and a `position: fixed` pseudo-element overlay, the GPU must composite and blur content beneath each panel on every repaint. On low-end mobile, this causes visible scroll jank.

Flagged by: performance-oracle

## Findings

- `styles.css:164` — `backdrop-filter: blur(16px)` on `.panel`
- `styles.css:30-33` — Body has 3 layered gradient backgrounds the blur must process
- `styles.css:38-44` — `body::before` is a `position: fixed` overlay adding another compositing layer
- 11+ `.panel` elements in the DOM (hero, 4 metrics, 2 prep, 2 practice, 2 forensics)

## Proposed Solutions

### Option A: Replace blur with solid semi-transparent background (Recommended)
- Change `.panel` background from `rgba(11,25,37,0.82)` + `backdrop-filter: blur(16px)` to `rgba(11,25,37,0.95)` with no blur
- Remove `body::before` pseudo-element (barely visible effect)
- **Pros:** Eliminates GPU compositing overhead entirely; negligible visual difference on dark backgrounds
- **Cons:** Loses subtle glass-morphism effect
- **Effort:** Small
- **Risk:** Low

## Technical Details

**Affected files:** styles.css (lines 38-44, 164)

## Acceptance Criteria

- [ ] `backdrop-filter` removed from `.panel`
- [ ] `body::before` pseudo-element removed
- [ ] Visual design still reads as premium dark theme
- [ ] No scroll jank on mobile (test with Chrome DevTools rendering panel)

## Work Log

| Date | Action | Learnings |
|------|--------|-----------|
| 2026-04-15 | Created from code review | |
