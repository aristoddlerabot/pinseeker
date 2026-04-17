---
status: pending
priority: p2
issue_id: "008"
tags: [code-review, architecture, maintainability]
dependencies: []
---

# Extract Scenario Data From app.js Into Separate File

## Problem Statement

app.js is 335 lines, of which 176 (53%) are the inline `scenarios` data object. Data and rendering logic are tightly coupled in one file. Content edits (changing a drill description, updating a score) require touching the same file as logic changes.

Flagged by: code-simplicity-reviewer, architecture-strategist

## Findings

- `app.js:1-176` — 176 lines of hardcoded scenario data
- `app.js:178-335` — 157 lines of rendering and interaction logic
- No module system used (single `<script>` tag)

## Proposed Solutions

### Option A: Separate data.js loaded before app.js (Recommended)
- Move `scenarios` object to `data.js`
- Add `<script src="data.js"></script>` before `<script src="app.js"></script>`
- `app.js` references the global `scenarios` variable
- **Pros:** Clean separation; content editable without touching logic; no build tools needed
- **Cons:** Two script tags; global variable
- **Effort:** Small
- **Risk:** Low

### Option B: ES modules
- Use `<script type="module">` with `export`/`import`
- **Pros:** Proper module boundaries; no globals
- **Cons:** Requires rethinking script loading; minor
- **Effort:** Small
- **Risk:** Low

## Technical Details

**Affected files:** app.js, new data.js, index.html

## Acceptance Criteria

- [ ] Scenario data in separate file
- [ ] app.js contains only rendering and interaction logic (~159 lines)
- [ ] All 3 scenarios still render correctly

## Work Log

| Date | Action | Learnings |
|------|--------|-----------|
| 2026-04-15 | Created from code review | |
