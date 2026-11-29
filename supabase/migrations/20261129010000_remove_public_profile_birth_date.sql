-- TEST-only verified privacy fix. Apply to production only after separate review/approval.
-- Birth date is stored canonically in profile_private; this legacy duplicate was
-- readable through profile_details SELECT for public profiles.
alter table public.profile_details drop column birth_date;
