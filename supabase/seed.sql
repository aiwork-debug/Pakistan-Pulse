-- WaningDay seed data. Safe to run more than once.
-- Seeds ONLY the topics (editorial handover, 17 November 2026). No posts, no fake content.
-- The handover articles live in src/lib/content/articles.ts; import them into staging as
-- drafts with author, reviewer and published_at left empty until actually assigned.
--
-- A database seeded with the earlier Pulse sections keeps them (on conflict do nothing).
-- Archive those out of public views rather than deleting rows that stories still use.

insert into public.categories (slug, name, description) values
  ('politics-governance', 'Politics & Governance', 'Constitutions, institutions, elections and the exercise of public power.'),
  ('economy', 'Economy', 'Prices, production, work and the choices that shape economic life.'),
  ('education', 'Education', 'Learning, access and the policies that shape educational opportunity.'),
  ('technology-media', 'Technology & Media', 'Digital systems, public information and the history of communication.'),
  ('environment', 'Environment', 'Climate, resources and the evidence behind environmental decisions.'),
  ('cities-society', 'Cities & Society', 'Housing, transport, public space and the institutions of everyday life.'),
  ('sport-society', 'Sport & Society', 'Sport as a historical, social and institutional subject.'),
  ('history', 'History', 'Dated records and the context behind change over time.')
on conflict (slug) do nothing;

-- Super admins are NOT created in SQL, because the account must exist in Supabase Auth
-- with a real password. Create the first one with:
--
--   npm run create-super-admin -- you@example.com "a-long-password" your-username "Your Name"
--
-- That script (scripts/create-super-admin.ts) uses the service role key to create the
-- auth user and insert a profiles row with role = 'SUPER_ADMIN'.
--
-- Only actual contributors receive accounts. Never create an account or byline using a real
-- public figure's identity; public figures appear only as research profiles.
