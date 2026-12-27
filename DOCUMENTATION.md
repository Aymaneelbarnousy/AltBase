# Project Documentation: Cost-Saving Software Directory

## Overview
A lightweight, lightning-fast directory designed to help users discover free, open-source, or cost-saving alternatives to expensive proprietary software (combining the best of AlternativeTo and OpenAlternative with a clean UI and zero infrastructure costs).

---

## Architecture & Tech Stack
- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Data Layer:** Local JSON (`data/tools.json`) for zero database hosting overhead and instant load times.
- **Hosting:** Vercel (Free Tier)

---

## Change Log & Documentation History

### [2026-03-01] - Initial Setup & Data Layer
- **Created `data/tools.json`**: Established the initial schema and dataset for software alternatives (covering productivity, design, and development tools like Notion, Adobe, and Jira replacements).
- **Created `DOCUMENTATION.md`**: Initialized this live-updating documentation file to track all progress and architecture decisions.
- **Created `package.json`**: Configured Next.js, React, Tailwind CSS, Autoprefixer, and TypeScript dependencies.
- **Created Core Frontend (`app/layout.tsx`, `app/page.tsx`, `app/client-page.tsx`, `app/globals.css`)**: Built a responsive, clean homepage displaying curated software alternatives with pricing badges, tags, and direct outbound links.
- **Interactive Search & About Section**: Added real-time fuzzy search filtering by tool name, replaced software, category, or tags, and linked the header "About" button to an anchor section.
- **Advanced Features Added**:
  - **Software Bill / Savings Calculator**: Interactive banner calculating annual savings when selecting tools.
  - **Self-Hostable Filter**: Checkbox filter for privacy and self-hosting enthusiasts.
  - **Migration Difficulty & Badges**: Displays difficulty ratings (Easy, Medium, Hard) and self-hostable badges.
  - **Community Upvoting**: Interactive upvote counter with clean SVG icons.
- **Design Upgrade (No-Slop Refinement)**: Completely removed all emoji icons (`🔥`, `💰`, `🚀`), replacing them with minimalist SVG icons, clean borders, professional typography, and a Vercel/Linear-inspired SaaS aesthetic.
- **Analytics Integration Live**: Added Umami Cloud tracking script (`9ec8da90-51c8-44d5-bbc6-f315234215bb`) to `app/layout.tsx`.
- **SEO Dynamic Pages (`app/alternative/[id]/page.tsx`)**: Built static server-side generated landing pages for every tool to capture long-tail Google search traffic (e.g., `/alternative/notion`).
- **Build Success**: Successfully ran `npm run build` with zero errors, generating optimized static pages ready for deployment on Vercel.
