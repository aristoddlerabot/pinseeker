---
status: pending
priority: p1
issue_id: "002"
tags: [code-review, architecture, performance]
dependencies: []
---

# Data/View Duplication Causes Double Render

## Problem Statement

Tournament scenario data is hardcoded in both HTML (index.html) AND the JS scenarios object (app.js). On page load, the browser paints the HTML text, then `renderScenario('tournament')` at app.js:335 immediately overwrites it — a wasted layout/paint cycle. The hero stat card (index.html:48-52) is never updated by JS at all, creating orphan content that can silently diverge from the JS data.

Flagged by: architecture-strategist, performance-oracle, code-simplicity-reviewer

## Findings

- `index.html:48-52` — Hero stat card with hardcoded "Break 74 with 100% scrambling" text, never updated by JS
- `index.html:92-109` — Metric cards with hardcoded tournament values (matching app.js:3-8)
- `index.html:123-141` — Prep cards with hardcoded tournament values
- `app.js:335` — `renderScenario('tournament')` called on load, overwriting all hardcoded text
- `app.js:1-176` — 176 lines of scenario data (tournament source of truth)

## Proposed Solutions

### Option A: Empty HTML, JS populates everything (Recommended)
- Remove hardcoded text from all JS-populated elements
- Keep structural HTML (elements with IDs) but leave text empty
- JS `renderScenario('tournament')` fills everything on load
- `<noscript>` block already handles the no-JS case
- **Pros:** Single source of truth; no double-render; easier content maintenance
- **Cons:** Brief flash of empty content before JS runs (mitigate with loading state)
- **Effort:** Small
- **Risk:** Low

### Option B: Server-side template / build step
- Use a simple template to generate HTML from the data
- **Pros:** No flash of content, SSR-like
- **Cons:** Adds build complexity to a zero-dependency project; overkill for MVP
- **Effort:** Medium
- **Risk:** Low

## Recommended Action

Option A — remove hardcoded text from all elements that JS populates.

## Technical Details

**Affected files:** index.html (lines 48-52, 92-109, 123-141, 195), app.js (line 335)

## Acceptance Criteria

- [ ] No text content duplicated between HTML and JS
- [ ] Hero stat card either removed or wired into scenario switching
- [ ] Browser DevTools Performance tab shows single paint on load (no repaint from JS overwrite)
- [ ] `<noscript>` fallback still works

## Work Log

| Date | Action | Learnings |
|------|--------|-----------|
| 2026-04-15 | Created from code review | Three agents flagged independently |

## Resources

- PR: N/A (full codebase review)
