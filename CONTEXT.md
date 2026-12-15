# Project Context & Intent

This file exists so a human teammate — or a future Claude/AI session — can
pick up this project without re-reading the whole conversation history that
produced it. Paste this file (or link it) as context before asking for
further changes.

## What this is

A self-contained, client-side role-matching assessment for software
engineering careers. A candidate answers a structured questionnaire and
gets back a weighted match score (0–100%) against every role in the
list, from Intern to CTO, with an explanation of *why*, plus strengths,
gaps, learning priorities, company fit, and title/career-path suggestions.

No backend, no build step. Open `index.html` in a browser.

## Original brief (paraphrased from the requester)

> Act as a Principal Engineering Career Advisor / Hiring Manager /
> Technical Recruiter. Build a comprehensive role-matching assessment
> that determines which modern software engineering role best fits a
> candidate — not just technical skill, but work style, product
> mindset, customer interaction, leadership, ownership, communication,
> decision-making.
>
> **Non-negotiable constraint:** the assessment must not assume more
> complexity = more seniority, and must not assume enterprise-scale
> architecture is always "correct." A fast, well-scoped MVP is scored
> as equally valid as a fault-tolerant distributed system, depending
> on business context. Architecture questions must reward
> context-appropriate answers, not the most elaborate one.
>
> Cover a long list of roles (Software Engineer through Founding
> Engineer, Forward Deployed Engineer, AI-native/AI-platform/AI-solutions
> roles, etc.) across 39 named competency categories (Programming,
> Backend, Frontend, Mobile, APIs, Databases, Cloud, DevOps, Testing,
> Architecture, System Design, Security, Performance, AI-assisted Dev,
> LLM Integration, Prompt Engineering, AI Agents, RAG, MCP/Tool Calling,
> Product Thinking, UX Awareness, Customer Discovery, Requirements
> Gathering, Client Communication, Technical Consulting, Leadership,
> Mentoring, Cross-functional Collaboration, Ownership, Decision Making,
> Business Understanding, Startup Mindset, Innovation, Delivery Speed,
> Documentation, Infrastructure, CI/CD, Monitoring, Observability).
>
> Per competency: 3–6 questions, mixed format (multiple-choice, Likert
> 1–5, scenario-based), practical rather than trivia.
>
> After answers are collected: score every competency, weight
> competencies differently per role, calculate a 0–100% match score per
> role, explain the score, identify strengths/gaps, recommend learning
> priorities, recommend top 5 roles, recommend companies, recommend
> LinkedIn titles, recommend resume titles, recommend career paths for
> Enterprise / Startup / AI-first / Product / Consulting contexts.
>
> Weighting tables must be shown before the questionnaire starts.

## Follow-up requests, in order, and what changed

1. **"Also add all levels Intern to CTO"** → added Intern, Junior/Associate
   Software Engineer, Engineering Manager, Director of Engineering, VP of
   Engineering, CTO. Introduced the idea that IC and management are
   **parallel tracks that fork around Senior/Staff**, not one linear
   ladder — this shaped the Career Paths section and several weight
   profiles (e.g. Engineering Manager weights `prog` at 0, not because
   coding doesn't matter, but because it's not what the *role* is scored
   on).

2. **"More roles? or completed? Maybe refactor for scale/maintainability
   using Astro or HTMX?"** → assessed that:
   - The role ladder was functionally complete as a generalist tool;
     optional gaps were Data/QA/SRE/Security/Research-adjacent roles.
   - The tool has **no backend or server**, which ruled out HTMX
     (built around server-rendered fragment swaps — nothing to swap
     against here) and made Astro's build step pure overhead for a
     single always-static page.
   - Asked the requester two clarifying questions instead of guessing:
     whether to add more roles, and what the tool is *for* going
     forward (single-file handoff vs. a repo vs. frequent self-editing).

3. **Answers: "Yes, add Data/QA/SRE/Security/Research" + "I'll be editing
   weights/questions myself often"** → drove two changes:
   - Added Data Engineer, QA Engineer/SDET, Site Reliability Engineer,
     Security Engineer, Research Engineer/ML Scientist (39 roles total,
     reusing the existing 39 competencies rather than inventing new ones).
   - **Refactored from one 700+ line HTML file into a small multi-file
     project** (`data/competencies.js`, `data/roles.js`, `js/app.js`,
     `css/styles.css`) specifically because frequent self-editing was the
     stated goal. Every count shown in the UI (# competencies, #
     questions, # roles, matrix dimensions) was changed from hardcoded
     numbers to values read live from the data arrays, so adding a role
     or competency never requires hunting down a second place to update
     a number. Added `verify.js` (a Node script) so edits can be
     sanity-checked without opening a browser, and a `README.md` with a
     step-by-step "how to add a role / competency" cheat sheet.

## Design decisions worth preserving if this gets extended further

- **Weight scale is 0–3** (critical / important / baseline / not
  relevant), not a wider scale — kept intentionally coarse so weight
  profiles stay legible in the matrix view and easy to hand-edit.
- **3 questions per competency, always one mcq + one Likert + one
  scenario** — consistency over the 3–6 range the original brief
  allowed, to keep total question count predictable (117) and every
  competency screen the same shape.
- **Every option's score is 1–5**, with 5 always being the strongest
  signal for that competency — this convention must hold for new
  questions or `computeCompetencyScores()` in `js/app.js` will still
  run but produce misleading scores.
- **Role `tags`** (`enterprise | product | startup | ai | consulting |
  infra`) drive the "Companies Where This Profile Fits" section via
  `COMPANY_TEXT` in `data/roles.js`. If a new tag is introduced, it
  needs a matching `COMPANY_TEXT` entry or that section will render
  `undefined`.
- **IC vs. management track is treated as a fork, not a ladder** —
  reflected in weight profiles (e.g. `prog:0` for EM/Director/VP/CTO)
  and explicitly called out in the Career Paths copy in `showResults()`
  in `js/app.js`. Don't "fix" this by making management roles inherit
  IC weighting — that was a deliberate correction to a common bias in
  career-ladder tools.
- **No backend by design** — any future request to add persistence
  (save/resume progress, compare candidates, admin-edit weights via UI)
  is a real architecture change, not a small addition. Flag that
  explicitly rather than bolting a database onto a static-file tool.

## Where to look for what

| Want to change...                          | Edit...                          |
|---------------------------------------------|-----------------------------------|
| A role's weight profile                     | `data/roles.js` → `OVERRIDES`     |
| Which roles exist                           | `data/roles.js` → `ROLES`         |
| Company-fit text for a tag                  | `data/roles.js` → `COMPANY_TEXT`  |
| A competency's questions                    | `data/competencies.js` → `QUESTIONS` |
| Which competencies exist                    | `data/competencies.js` → `COMPETENCIES` |
| Visual design                               | `css/styles.css`                  |
| Scoring formula, results copy, page flow    | `js/app.js`                       |

See `README.md` for the step-by-step edit checklist.
