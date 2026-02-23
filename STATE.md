# Session State

**Last Updated:** 2026-02-21

Cross-session memory for Claude. This file persists decisions, blockers, and context that shouldn't be lost between conversations.

---

## Active Decisions

| Date | Decision | Context |
|------|----------|---------|
| 2026-02-21 | Separate from Orbiit/Recovery Ecosystem | ADHD is not addiction. Different framing, mechanisms, goals. Built separately on purpose. |
| 2026-02-21 | ATH project (ubiquitouszero) | Not bert-orbiit. SSH remote uses ubiquitouszero alias. |
| 2026-02-21 | Supabase for data collection | Anonymous insert via RLS. Free tier (50K rows). Not yet provisioned. |
| 2026-02-21 | Netlify hosting | adhd-support-survey.netlify.app. Auto-deploys not yet wired. |
| 2026-02-21 | No forced acronyms/frameworks | Design principles emerged from pressure-testing with ADHD people. Language must match lived experience. |
| 2026-02-21 | Avoid builder jargon | "ship" → "get things done", "friction" → "struggle", "traction" → "momentum" |

---

## Current Blockers

| Blocker | Status | Notes |
|---------|--------|-------|
| Supabase project not created | Pending | Survey stores to localStorage until credentials are added |
| No custom domain | Pending | Currently at adhd-support-survey.netlify.app |
| No auto-deploy from GitHub | Pending | Manual `netlify deploy --prod` for now |

---

## Project Status

| Area | Status | Notes |
|------|--------|-------|
| Landing page | Complete | Live at netlify.app |
| Survey form (16 questions) | Complete | Progress bar, validation, multi-select limits |
| Thank you page | Complete | Share buttons (LinkedIn, Facebook, copy link) |
| Supabase backend | Not started | Schema written, needs project creation |
| GitHub Actions CI/CD | Not started | |
| Custom domain | Not started | |
| Product concept doc | Complete | ADHD_Project/product-concept.md (in notes repo) |
| Community survey design | Complete | ADHD_Project/community-survey.md (in notes repo) |

---

## Design Constraints (Non-Negotiable)

From pressure-testing with ADHD people:

- Never assume calm as the goal
- Never require public accountability by default
- Never interrupt hyperfocus
- Never conflate loved ones' goals with user's internal goals
- Never measure feelings as success metric
- Never force acronyms or frameworks
- Private by default
- Mechanical closure over emotional processing
- Let the ADHD person define "better"

---

## Key Files

| Purpose | Location |
|---------|----------|
| Roadmap | ROADMAP.md |
| Project instructions | CLAUDE.md |
| Survey questions | site/src/lib/survey-data.ts |
| Supabase schema | supabase/migrations/001_survey_schema.sql |
| Product concept (notes repo) | ~/notes/ADHD_Project/product-concept.md |
| Design conversation (notes repo) | ~/notes/ADHD_Project/Prompt_continuation.md |
