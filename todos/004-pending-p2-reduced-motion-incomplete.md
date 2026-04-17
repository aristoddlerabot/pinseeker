---
status: pending
priority: p2
issue_id: "004"
tags: [code-review, accessibility, css]
dependencies: []
---

# prefers-reduced-motion Does Not Disable Hover Transitions

## Problem Statement

The `@media (prefers-reduced-motion: reduce)` block at styles.css:568-576 only disables `scroll-behavior` and the skip-link transition. It ignores all hover transforms and transitions added in the "Premium overrides" section (lines 643-672): card hover lifts, button hover lifts, tab transitions, and decorative box-shadows.

Flagged by: performance-oracle, pattern-recognition-specialist

## Findings

- `styles.css:568-576` — Reduced motion block only handles 2 properties
- `styles.css:644` — `transition: transform 0.3s, box-shadow 0.3s` on 6 element types
- `styles.css:648-651` — `transform: translateY(-3px)` on hover
- `styles.css:654` — `transition: all 0.3s` on scenario tabs
- `styles.css:666` — `transition: transform 0.2s, filter 0.2s` on buttons
- `styles.css:669-670` — `transform: translateY(-1px)` on button hover

## Proposed Solutions

### Option A: Add transition/transform overrides to reduced-motion block (Recommended)
```css
@media (prefers-reduced-motion: reduce) {
  .metric-card, .prep-card, .drill-card, .timeline-item,
  .hero-grid div, .glow-card, .scenario-tab, .button {
    transition: none;
  }
  .metric-card:hover, .prep-card:hover, .drill-card:hover,
  .timeline-item:hover, .hero-grid div:hover, .button:hover {
    transform: none;
  }
}
```
- **Effort:** Small
- **Risk:** Low

## Technical Details

**Affected files:** styles.css (lines 568-576, 643-672)

## Acceptance Criteria

- [ ] With `prefers-reduced-motion: reduce`, no elements animate on hover
- [ ] Hover states still change visually (border-color change is fine, motion is not)

## Work Log

| Date | Action | Learnings |
|------|--------|-----------|
| 2026-04-15 | Created from code review | Also flagged in SWARM_REVIEW.md |
