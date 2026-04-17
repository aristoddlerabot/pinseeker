---
status: pending
priority: p3
issue_id: "011"
tags: [code-review, css, cleanup]
dependencies: []
---

# CSS Dead Code and Redundancy

## Problem Statement

Several CSS issues add maintenance weight without visual benefit.

## Findings

- `styles.css:581,586` — 1080px breakpoint sets `.dashboard-grid` to `1fr 1fr` then immediately overrides with `repeat(2, minmax(0,1fr))` — first rule is dead code
- `styles.css:70-77` — `.hero`, `.dashboard-grid`, `.two-column` get `position:relative; z-index:1` unnecessarily (they inherit stacking context from parent)
- `styles.css:687-693` — `.hero-stat-card::after` produces barely-visible gradient overlay
- `styles.css:111-129` — Two grouped selectors share 5/7 selectors, could be merged

## Proposed Solutions

- Delete duplicate breakpoint rule (line 581)
- Remove unnecessary z-index from `.hero`, `.dashboard-grid`, `.two-column` (keep on `.topbar`, `.section`)
- Delete `.hero-stat-card::after` pseudo-element
- Merge overlapping eyebrow/label selector groups

**Effort:** Small | **Risk:** Low (test visual output after)

## Acceptance Criteria

- [ ] No duplicate CSS rules
- [ ] No z-index on elements that don't need it
- [ ] Visual output unchanged

## Work Log

| Date | Action | Learnings |
|------|--------|-----------|
| 2026-04-15 | Created from code review | |
