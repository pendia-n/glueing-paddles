# Glueing Paddles — Project Portfolio Browser

Live at: `https://glueing-paddles.pendia-community.workers.dev` (or similar)

## What It Is

A **portfolio browser** for all ~~/mvp/ projects. Think of it as a personal "App Store" for the user's 50+ micro-SaaS projects — a single React SPA that lists every project with descriptions, tech stack breakdowns, feature lists, status badges (Live vs In Development), and external links where deployed.

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, TypeScript, Vite, React Router v6 |
| **Backend API** | Hono on Cloudflare Workers |
| **Database** | Cloudflare D1 (SQLite) — comments only |
| **Deployment** | Cloudflare Workers + Wrangler |
| **Styling** | Inline React styles (no framework) |

## Architecture

**Zero-monetization.** There is no Stripe, no credit system, no subscription. This is purely a discovery/portfolio surface.

### How it works

1. **Project data is hardcoded** in `worker/index.tsx` as a TypeScript array of ~35+ `Project` objects with fields: slug, name, description, longDescription, tags, techStack, features, url, status, updatedAt.
2. **Two API endpoints:**
   - `GET /api/projects` — returns compact project list (sans longDescription/techStack/features) sorted live→dev by updatedAt desc
   - `GET /api/projects/:slug` — returns full project detail including longDescription, techStack, features
3. **Comment system** on each project page — stored in D1, supports threaded replies, "creator" badge via secret key:
   - `GET /api/projects/:slug/comments` — fetch comments for a project
   - `POST /api/projects/:slug/comments` — post comment with optional `creator_secret` and `parent_id` for replies
4. **SPA catch-all** — all non-/api/ routes serve the React SPA

### Frontend Structure

- **Home.tsx** — Grid of project cards showing name, description, tags, status badge
- **ProjectPage.tsx** — Full project detail view with hero, tech stack grid, features list, comment form, and threaded comment section
- Comments allow anonymous posting (just a name field, no auth required)
- Creator badge via secret passphrase detection in name field + `CREATOR_SECRET` env var

## Key Details

- **D1 database**: `glueing-paddles-db` — single table `comments(id, project_slug, author, content, is_creator, parent_id, created_at)`
- **No user accounts** — completely anonymous commenting
- **No file storage** — all project data is in code, not a database
- **Status badges**: 🟢 Live (green) / 🟡 In Development (yellow) with semantic colors
- **~35 projects** documented inline (subset of the 52 at ~/mvp/)

## What It's NOT

- Not a CMS — adding new projects requires editing `worker/index.tsx` and redeploying
- Not monetized — no Stripe, no subscriptions
- Not a portfolio viewer for other people's projects — only this user's projects
