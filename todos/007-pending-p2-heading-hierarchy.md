---
status: pending
priority: p2
issue_id: "007"
tags: [code-review, accessibility, html]
dependencies: []
---

# Section Headings Use h3 Instead of h2

## Problem Statement

After the `<h2>` in the hero section, all subsequent top-level sections use `<h3>` for their headings. Since these are direct children of `<main>`, they should be `<h2>` elements. The heading hierarchy skips a level, which confuses screen reader navigation.

Flagged by: pattern-recognition-specialist

## Findings

- `index.html:33` — Hero has `<h2>` (correct)
- `index.html:78` — "Scoring dashboard" is `<h3>` (should be `<h2>`)
- `index.html:118` — "Decision support before the first tee" is `<h3>` (should be `<h2>`)
- `index.html:149` — "Fit index" is `<h3>` (should be `<h2>`)
- `index.html:164` — "Today's high-yield session" is `<h3>` (should be `<h2>`)
- `index.html:175` — "What moves the score first" is `<h3>` (should be `<h2>`)
- `index.html:187` — "Dispersion map" is `<h3>` (should be `<h2>`)
- `index.html:203` — "Timeline" is `<h3>` (should be `<h2>`)

## Proposed Solutions

### Option A: Change section headings to h2 (Recommended)
- Change all `<h3>` in section headings to `<h2>`
- Update CSS `.section-heading h3` selector to `.section-heading h2`
- **Effort:** Small
- **Risk:** Low

## Technical Details

**Affected files:** index.html (8 headings), styles.css (lines 299-305)

## Acceptance Criteria

- [ ] All top-level section headings are `<h2>`
- [ ] Heading hierarchy is h1 > h2 with no skipped levels
- [ ] Visual appearance unchanged (CSS updated to match)

## Work Log

| Date | Action | Learnings |
|------|--------|-----------|
| 2026-04-15 | Created from code review | |
