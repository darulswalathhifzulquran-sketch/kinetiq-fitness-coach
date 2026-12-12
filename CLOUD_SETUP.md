# KINETIQ cloud and coach activation

Feature branch: feature/coach-cloud-bilingual. Existing main and Vercel project are intentionally untouched until activation/testing. Do not reuse an unrelated Supabase project.

1. Create or select a dedicated KINETIQ Supabase project, enable email/password authentication, confirm email, and configure Site URL / redirect allowlist for https://kinetiq-fitness-coach.vercel.app/. Apply database/kinetiq-setup.sql once in its SQL editor (new dedicated project only). Check RLS and grants; test using two accounts.
2. In the EXISTING Vercel project settings, add the following environment variables for the correct deployment environment:
   - VITE_SUPABASE_URL and SUPABASE_URL: the same project URL
   - VITE_SUPABASE_PUBLISHABLE_KEY and SUPABASE_PUBLISHABLE_KEY: the same public publishable key (legacy anon key is also supported)
   - SUPABASE_SERVICE_ROLE_KEY: legacy service_role key, SERVER ONLY (never VITE_ prefix)
   - OPENAI_API_KEY: server only
   - OPENAI_MODEL: a Responses API model available to the API project
3. Set a budget/usage limit in the API account. The SQL quota restricts each signed-in account to 20 coach calls per UTC day. Add email verification, abuse prevention and billing monitoring before public launch. No API secrets in this repository or chat.
4. Build using npm install / npm run build. The Vite dev server serves the UI but not the Vercel /api/coach function; test AI on the existing Vercel project's protected deployment or Vercel dev. Validate login, account isolation, cloud save, signout, expired sessions, responsive layout, and OpenAI error states before merging to main. Do not create a second Vercel project.
5. The English interface is default. Malayalam switch covers major navigation, headings, form cues for the 17 exercises and coach output; remaining labels need localization review. Session history and training preferences are stored per authenticated user; guest sessions remain separate. Chat history is only in memory and sent with subsequent coach requests; no cloud chat archive.
6. Exercise media: 12 exercises have inspected male-model position photographs from free-exercise-db, pinned to a source commit. 11 have two-position playback; plank is a static hold image. These are NOT smooth animations. Remaining five exercises have an explicit missing-media state. Source repository declares public domain; independent rights clearance is still required before production (some images show third-party branding). Obtain rights-cleared full-motion videos for every exercise, including the missing five, then replace the position previews with accessible controlled video players. No unreviewed or mismatched visual substitutes.
7. Remaining work: complete exercise library, full-motion media, complete localization, production AI billing/security tests, accurate nutrition personalization and production deployment verification.
