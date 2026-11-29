-- JOGA TEST: allow the internal payload used to persist up to five profile tags
-- The visible bio remains capped at 300 characters by the frontend.
ALTER TABLE public.profile_details
  DROP CONSTRAINT IF EXISTS details_bio_len;

ALTER TABLE public.profile_details
  ADD CONSTRAINT details_bio_len CHECK (char_length(bio) <= 500);
