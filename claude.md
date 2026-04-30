# CLAUDE.md

## Project
Social Network 1.0: a minimal Facebook 2004-style social network built in a 2-hour interview.

## Stack
- Next.js App Router
- TypeScript
- Tailwind
- Supabase Auth
- Supabase Postgres
- Vercel deployment

## Priorities
1. Working deployed MVP
2. Auth, profiles, posts, feed
3. Simple readable code
4. Small verifiable changes
5. Stretch features only after core works

## Constraints
- Do not overbuild.
- Do not add unnecessary dependencies.
- Do not implement follows/likes/comments until auth, profile, posting, and feed are working.
- Do not refactor unrelated files while fixing bugs.
- Prefer boring reliable code over clever abstractions.

## Architecture Guidelines
- Supabase handles auth and persistence.
- `profiles` extends `auth.users`.
- `posts` belongs to `profiles`.
- Keep data access separated from UI where possible.
- Reuse components for post cards, forms, layout, and feed.
- Include loading, empty, and error states for core flows.

## Verification
After each major change:
- Run typecheck/lint if available.
- Start the dev server.
- Test the core user flow manually.
- Fix only demo-breaking issues first.

## Demo Goal
Show:
1. User signs up/logs in
2. User creates profile
3. User creates post
4. Feed shows posts from users
5. Profile page shows user info and posts

