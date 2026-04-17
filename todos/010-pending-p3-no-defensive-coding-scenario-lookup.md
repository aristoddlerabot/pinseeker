---
status: pending
priority: p3
issue_id: "010"
tags: [code-review, quality, javascript]
dependencies: []
---

# No Defensive Coding on Scenario Lookup

## Problem Statement

`app.js:290` does `const data = scenarios[name]` with no guard. A typo in a `data-scenario` attribute in HTML would produce `undefined`, and every render function would throw on property access.

## Findings

- `app.js:290-291` — `const data = scenarios[name];` with no null check
- `index.html:84-87` — `data-scenario` attributes are the only input

## Proposed Solutions

Add early return: `if (!data) { console.warn('Unknown scenario:', name); return; }`

**Effort:** Trivial | **Risk:** None

## Acceptance Criteria

- [ ] Invalid scenario name logs warning instead of throwing
- [ ] UI remains in last valid state on invalid input

## Work Log

| Date | Action | Learnings |
|------|--------|-----------|
| 2026-04-15 | Created from code review | |
