---
status: pending
priority: p1
issue_id: "001"
tags: [code-review, accessibility, aria]
dependencies: []
---

# ARIA Role Mismatch on Scenario Switcher

## Problem Statement

The scenario switcher widget mixes two incompatible WAI-ARIA patterns. The container uses `role="group"` with `aria-pressed` on buttons (toggle-button pattern), but the JavaScript implements full tablist keyboard navigation (ArrowLeft/Right, Home/End, roving tabindex). Screen readers announce "button, pressed" but keyboard behavior is tablist-style. The content area has no `role="tabpanel"`, no `aria-labelledby`, and no `aria-controls` linking tabs to content.

Flagged by: architecture-strategist, pattern-recognition-specialist, security-sentinel

## Findings

- `index.html:83` — container has `role="group"` (should be `tablist`)
- `index.html:84-87` — buttons use `aria-pressed` (should be `aria-selected` with `role="tab"`)
- `app.js:299-304` — JS sets `tabIndex = active ? 0 : -1` (roving tabindex = tablist pattern)
- `app.js:307-332` — Full arrow-key navigation with Home/End (tablist keyboard contract)
- `index.html:89` — `.dashboard-grid` has no `role="tabpanel"`, no `id`, no `aria-labelledby`

## Proposed Solutions

### Option A: Convert to proper tablist pattern (Recommended)
- Change container to `role="tablist"`
- Change buttons to `role="tab"` with `aria-selected` instead of `aria-pressed`
- Add `id` to each tab button
- Add `role="tabpanel"`, `id="scenario-panel"`, `aria-labelledby` on dashboard-grid
- Add `aria-controls="scenario-panel"` on each tab
- **Pros:** Matches existing keyboard behavior; proper screen reader announcements
- **Cons:** Slightly more HTML attributes to maintain
- **Effort:** Small
- **Risk:** Low

### Option B: Simplify to group of toggle buttons
- Keep `role="group"` and `aria-pressed`
- Remove arrow-key roving focus (let each button be independently tabbable)
- Remove Home/End handlers
- **Pros:** Simpler code
- **Cons:** Loses keyboard efficiency; doesn't match common UI pattern expectations
- **Effort:** Small
- **Risk:** Low

## Recommended Action

Option A — the keyboard nav is already implemented correctly for tablist, just needs the ARIA roles to match.

## Technical Details

**Affected files:** index.html (lines 83-87, 89), app.js (lines 299-304)

## Acceptance Criteria

- [ ] Screen reader announces "tab, selected" not "button, pressed"
- [ ] Arrow keys move between tabs, only active tab in tab order
- [ ] Content area announced as tabpanel linked to active tab
- [ ] Passes axe-core and WAVE with zero ARIA errors on scenario switcher

## Work Log

| Date | Action | Learnings |
|------|--------|-----------|
| 2026-04-15 | Created from code review | Multiple agents flagged same issue independently |

## Resources

- [WAI-ARIA Tabs Pattern](https://www.w3.org/WAI/ARIA/apd/patterns/tabs/)
- PR: N/A (full codebase review)
