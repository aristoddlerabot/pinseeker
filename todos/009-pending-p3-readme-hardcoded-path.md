---
status: pending
priority: p3
issue_id: "009"
tags: [code-review, documentation]
dependencies: []
---

# README Contains Hardcoded Absolute Path

## Problem Statement

README.md line 10 contains `/Users/foxtrot/Projects/pinseeker` — a hardcoded path from a different machine/user that won't work for anyone else.

## Findings

- `README.md:10` — `cd /Users/foxtrot/Projects/pinseeker`

## Proposed Solutions

Replace with relative instruction: "From the project root, run `python3 -m http.server 8000`"

**Effort:** Trivial | **Risk:** None

## Acceptance Criteria

- [ ] No hardcoded absolute paths in README
- [ ] Instructions work from any clone location

## Work Log

| Date | Action | Learnings |
|------|--------|-----------|
| 2026-04-15 | Created from code review | |
