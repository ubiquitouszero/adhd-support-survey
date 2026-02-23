# Roadmap: ADHD Support Survey & Tool

## Overview

Community research survey to validate an ADHD support tool concept. Collect real data from ADHD people about what they need, what they've tried, and what makes things worse. Use findings to design a tool that actually works.

## Milestones

- [x] **v0.1 Survey MVP** — Phase 1 (live site + survey form)
- [ ] **v0.2 Data Collection** — Phase 2 (Supabase + distribution)
- [ ] **v0.3 Analysis** — Phase 3 (dashboard + findings)
- [ ] **v1.0 Tool MVP** — Phases 4+ (the actual ADHD tool, informed by survey data)

---

### v0.1 Survey MVP (Phase 1) — COMPLETE

**Milestone Goal:** Live survey site that can be shared with community

#### Phase 1: Survey Site
**Goal**: Landing page + survey form + thank you page, deployed and shareable
**Depends on**: Nothing
**Story Points**: 5 SP
**Success Criteria**:
  1. Landing page explains the project without jargon
  2. Survey form has 16 questions with progress tracking
  3. Submit works (localStorage fallback when no Supabase)
  4. Thank you page has social share buttons
  5. Deployed to Netlify
**Status**: Complete (2026-02-21)

Plans:
- [x] 01-01: Project scaffolding (Astro + Tailwind + Netlify)
- [x] 01-02: Survey data model (16 questions, 5 sections)
- [x] 01-03: Landing page (problem, concept, principles, CTA)
- [x] 01-04: Survey form (progress bar, validation, multi-select limits)
- [x] 01-05: Thank you page (share buttons, completion time)
- [x] 01-06: Deploy to Netlify
- [x] 01-07: Language cleanup (remove builder jargon)

---

### v0.2 Data Collection (Phase 2) — IN PROGRESS

**Milestone Goal:** Survey captures responses to Supabase, ready for distribution

#### Phase 2: Backend + Distribution
**Goal**: Wire up Supabase, configure auto-deploy, distribute survey
**Depends on**: Phase 1
**Story Points**: 3 SP
**Success Criteria**:
  1. Supabase project created and schema deployed
  2. Survey submissions persist to database
  3. GitHub Actions auto-deploys on push
  4. Survey posted to Facebook ADHD groups, LinkedIn, Reddit
**Status**: Not started

Plans:
- [ ] 02-01: Create Supabase project, run migration SQL
- [ ] 02-02: Add env vars to Netlify, verify submissions persist
- [ ] 02-03: Wire GitHub → Netlify auto-deploy
- [ ] 02-04: Custom domain (optional)
- [ ] 02-05: Write distribution posts for social platforms
- [ ] 02-06: Post survey to ADHD communities

---

### v0.3 Analysis (Phase 3) — PLANNED

**Milestone Goal:** Dashboard showing aggregate results, publishable findings

#### Phase 3: Dashboard + Findings
**Goal**: View and analyze survey responses, share findings with community
**Depends on**: Phase 2 (need responses)
**Story Points**: 5 SP
**Success Criteria**:
  1. Password-protected dashboard shows aggregate data
  2. Breakdown by demographics (diagnosed vs self-ID, medicated vs not, gender, age)
  3. Top pain points and tool preferences visible
  4. Exportable to CSV
  5. Summary of findings shareable with research contacts
**Status**: Not started

Plans:
- [ ] 03-01: Dashboard page (password-gated)
- [ ] 03-02: Aggregate visualizations (pain points, tools tried, preferences)
- [ ] 03-03: Demographic cross-tabs
- [ ] 03-04: CSV export
- [ ] 03-05: Write findings summary for community + researchers

---

### v1.0 Tool MVP (Phases 4+) — PLANNED

**Milestone Goal:** First version of the actual ADHD support tool

Depends entirely on survey findings. Planned features (subject to validation):

- Intake question ("What do you want to make easier?")
- Personalized tracks based on answer
- On-demand micro-interventions (not push notifications)
- Private task completion tracking
- Optional daily anchor (one prompt per day)
- Separate loved ones track
- Anonymized behavioral data for research

**Budget:** TBD
**Timeline:** After survey analysis complete

---

## Progress

| Phase | SP | Status | Completed |
|-------|-----|--------|-----------|
| 1. Survey Site | 5 | Complete | 2026-02-21 |
| 2. Backend + Distribution | 3 | Not started | - |
| 3. Dashboard + Findings | 5 | Not started | - |
| 4+. Tool MVP | TBD | Planned | - |
| **v0.x Total** | **13** | **38%** | - |

---

## Risk Register

| Risk | Phase | Mitigation |
|------|-------|------------|
| Low survey response rate | 2 | Post to multiple communities, ask ADHD contacts to share |
| Self-selection bias (only engaged ADHD people respond) | 2-3 | Acknowledge in findings, don't overclaim |
| Survey fatigue (people don't finish) | 2 | Kept to 5 min, progress bar, required questions minimal |
| Supabase free tier limits | 2 | 50K rows is plenty for survey scale |
| No academic partner yet | 3+ | Survey data builds the case for partnership |
