# ADHD Support Survey

## What This Is
Community research survey for an ADHD support tool concept. Landing page + survey form + thank you page.

## Tech Stack
- **Framework:** Astro 5 (static output)
- **Styling:** Tailwind CSS 3
- **Data:** Supabase (PostgreSQL + RLS)
- **Hosting:** Netlify
- **Fonts:** Crimson Pro (serif) + Inter (sans)

## Project Structure
```
adhd-support-survey/
├── site/               # Astro project
│   ├── src/pages/      # index, survey, thanks
│   ├── src/components/ # Layout
│   ├── src/lib/        # survey-data.ts, supabase.ts
│   └── src/styles/     # global.css
├── supabase/           # Migration SQL
├── netlify.toml        # Build config (base: site/)
└── CLAUDE.md
```

## Commands
```bash
cd site/
npm run dev       # Dev server
npm run build     # Production build
npm run preview   # Preview production build
```

## Deployment
- **GitHub:** ubiquitouszero/adhd-support-survey
- **SSH remote:** git@github.com-ubiquitouszero:ubiquitouszero/adhd-support-survey.git
- **Netlify:** Auto-deploys from main branch
- **Domain:** TBD

## Supabase Setup
1. Create project at supabase.com
2. Run `supabase/migrations/001_survey_schema.sql` in SQL editor
3. Copy anon key + URL to `site/.env`

## Commit Convention
`{type}(adhd-survey): {what}`
