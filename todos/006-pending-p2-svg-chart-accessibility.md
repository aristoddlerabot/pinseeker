---
status: pending
priority: p2
issue_id: "006"
tags: [code-review, accessibility]
dependencies: ["001"]
---

# SVG Dispersion Chart Has No Data Table Alternative

## Problem Statement

The dispersion chart SVG has `role="img"` with a single `aria-label="Golf dispersion chart"`. Screen reader users get zero access to the actual shot data (12 data points per scenario). The caption below is not programmatically linked to the chart.

Flagged by: pattern-recognition-specialist

## Findings

- `index.html:194` — SVG has only `aria-label="Golf dispersion chart"`
- `index.html:195` — Caption paragraph not linked via `aria-describedby`
- `app.js:249-287` — Shot data (x, y, radius) rendered visually but no text alternative generated

## Proposed Solutions

### Option A: Link caption + add structured aria-label (Recommended)
- Add `aria-describedby="dispersionCaption"` to the SVG
- Add `id="dispersionCaption"` to the caption paragraph
- Expand the `aria-label` dynamically to include shot count and cluster direction
- **Effort:** Small
- **Risk:** Low

### Option B: Add visually-hidden data table
- Render a `<table>` with shot data, visually hidden with `sr-only` class
- **Pros:** Full data access for screen readers
- **Cons:** More code; data table of x/y coordinates isn't meaningful to non-visual users
- **Effort:** Medium
- **Risk:** Low

## Technical Details

**Affected files:** index.html (line 194-195), app.js (renderDispersion function)

## Acceptance Criteria

- [ ] SVG caption linked via `aria-describedby`
- [ ] Screen reader announces meaningful shot pattern information
- [ ] Caption `id` added and linked

## Work Log

| Date | Action | Learnings |
|------|--------|-----------|
| 2026-04-15 | Created from code review | |
