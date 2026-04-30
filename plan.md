# plan.md

## Challenge
Build a minimal social network. Users can sign up, create a profile, post status updates, and see a feed of posts from other users.

Think Facebook circa 2004.

## Product Interpretation
The core loop is:
1. A user creates an account
2. A user creates their identity/profile
3. A user posts a short status update
4. Other users can see posts in a shared feed
5. Users can view profiles and user-specific posts

## MVP Scope
Must build:
- Sign up / login / logout with Supabase Auth
- Create/edit profile
- Create status posts
- Global feed of all posts, newest first
- Basic profile page

## Stretch Scope
Only after MVP works:
- Likes
- Comments
- Follows

Priority order:
1. Likes
2. Comments
3. Follows

## Out of Scope
- Real-time updates
- Image uploads
- Notifications
- Private posts
- Full friend graph
- Complex profile customization
- Admin/moderation tools

## Data Model

### profiles
Extends Supabase auth users.

Fields:
- id uuid primary key, references auth.users(id)
- username text unique not null
- display_name text
- bio text
- created_at timestamptz default now()
- updated_at timestamptz default now()

### posts
Stores status updates.

Fields:
- id uuid primary key default gen_random_uuid()
- user_id uuid references profiles(id) on delete cascade
- content text not null
- created_at timestamptz default now()

### optional likes
Stretch only.

Fields:
- user_id uuid references profiles(id)
- post_id uuid references posts(id)
- created_at timestamptz default now()
- primary key (user_id, post_id)

### optional comments
Stretch only.

Fields:
- id uuid primary key default gen_random_uuid()
- post_id uuid references posts(id)
- user_id uuid references profiles(id)
- content text not null
- created_at timestamptz default now()

## Architecture
- Next.js App Router for pages and routing
- Supabase Auth for account management
- Supabase Postgres for profiles and posts
- Server actions or simple data functions for mutations
- Reusable React components:
  - Auth form
  - Profile form
  - Post composer
  - Post card
  - Feed
  - Navbar

## Routes
- `/` global feed
- `/login` login/signup
- `/profile` current user profile create/edit
- `/users/[username]` public profile page

## Build Phases

### Phase 1: Setup
- Initialize Next.js app
- Add Tailwind styling
- Add Supabase client
- Add basic layout/nav
- Add CLAUDE.md and plan.md

### Phase 2: Auth
- Implement signup/login/logout
- Redirect logged-in users to feed
- Show auth state in nav
- for signup, have user input user-name and password. They can choose to edit profile later and chat email. 

### Phase 3: Database
- Add Supabase SQL schema
- Add profiles table
- Add posts table
- Add basic RLS if time allows
- Add seed/demo data if useful

### Phase 4: Profiles
- Let logged-in user create/edit profile
- Require profile before posting if reasonable
- Show profile info on public profile page

### Phase 5: Posts + Feed
- Add post composer
- Save posts to Supabase
- Show global feed newest first
- Show author username/display name on each post

### Phase 6: Deploy
- Push to GitHub
- Deploy on Vercel
- Verify live URL works

### Phase 7: Stretch
- Add likes if enough time
- Add comments if enough time
- Add follows only if core is very stable

## Tradeoffs
- Global feed instead of follow-based feed for MVP speed
- Simple profile model instead of complex user customization
- Text-only posts instead of media uploads
- Basic auth instead of advanced permissions
- Prioritize working deployed product over broad features

## Demo Flow
1. Show landing/feed
2. Sign up or log in
3. Create/edit profile
4. Create a post
5. Show post in global feed
6. Click/view profile
7. Explain data model and tradeoffs