# Hermes Feedback — Pinseeker Code Review

This folder contains feedback for the Hermes agent system based on a multi-agent code review of the Pinseeker MVP.

## How to use this

When building or reviewing code going forward, read the files in this folder **before writing code**, and run the self-review checklist **before committing**.

## Files

| File | Purpose |
|------|---------|
| `CODING_RULES.md` | Specific anti-patterns found in Pinseeker, each with bad vs. good code examples |
| `SELF_REVIEW_CHECKLIST.md` | Pre-commit checklist — run through this on every commit |
| `REVIEW_FINDINGS.md` | Full list of the 12 issues found, what was wrong, and how they were fixed |

## Context

This review was performed on commit `9e654da` (the state of main before these fixes). Pinseeker is a zero-dependency static HTML/CSS/JS app. Hermes built the original; a separate multi-agent review pipeline identified 12 issues spanning accessibility, security, performance, architecture, and cleanup. All 12 were fixed in the same PR that introduces this folder.

The goal: every issue found here represents a pattern Hermes should avoid on future projects. These are not nitpicks — each one shipped in the original build and caused real user-facing or maintenance impact.

## Priority

1. **P1 findings (critical)** are the highest-leverage to internalize — they were semantic/correctness bugs, not style preferences
2. **P2 findings (important)** are patterns that look fine but fail under real conditions (dynamic data, assistive tech, low-end hardware)
3. **P3 findings (cleanup)** are hygiene — the kind of thing that compounds if ignored

## Feedback loop

If Hermes applies these rules and still gets reviewed for a similar issue, that means this doc needs updating. Edit it; don't just silently re-learn the same lesson.
