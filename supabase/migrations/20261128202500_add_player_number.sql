-- Permanent numeric player IDs, with three reserved accounts.
-- IDs are assigned server-side once, randomized for other accounts, and protected from client updates.
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS player_number BIGINT;

ALTER TABLE public.profiles
  ALTER COLUMN player_number DROP IDENTITY IF EXISTS;

-- Backfill before creating the assignment trigger. This intentionally replaces any earlier
-- temporary IDs with the reserved values or randomized permanent values.
UPDATE public.profiles SET player_number = NULL;
UPDATE public.profiles SET player_number = 0 WHERE lower(username) = 'lezzer';
UPDATE public.profiles SET player_number = 1 WHERE lower(username) = 'bruno';
UPDATE public.profiles SET player_number = 2 WHERE lower(username) = 'tsunni';

DO $$
DECLARE
  profile_id uuid;
  candidate bigint;
  tries integer;
BEGIN
  FOR profile_id IN SELECT id FROM public.profiles WHERE player_number IS NULL LOOP
    tries := 0;
    LOOP
      tries := tries + 1;
      IF tries <= 100 THEN
        candidate := floor(random() * 9997)::bigint + 3; -- #0003 to #9999
      ELSE
        candidate := floor(random() * 990000)::bigint + 10000; -- growth pool
      END IF;
      IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE player_number = candidate) THEN
        UPDATE public.profiles SET player_number = candidate WHERE id = profile_id;
        EXIT;
      END IF;
    END LOOP;
  END LOOP;
END;
$$;

CREATE UNIQUE INDEX IF NOT EXISTS profiles_player_number_unique
  ON public.profiles (player_number);

CREATE OR REPLACE FUNCTION public.assign_joga_player_number()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  candidate bigint;
  tries integer := 0;
BEGIN
  -- Never let a client choose or change an assigned ID.
  IF TG_OP = 'UPDATE' THEN
    IF NEW.player_number IS DISTINCT FROM OLD.player_number THEN
      NEW.player_number := OLD.player_number;
    END IF;
    IF NEW.player_number IS NOT NULL THEN
      RETURN NEW;
    END IF;
  END IF;

  -- Reserved numbers are assigned only at account creation.
  IF TG_OP = 'INSERT' THEN
    CASE lower(coalesce(NEW.username, ''))
      WHEN 'lezzer' THEN NEW.player_number := 0;
      WHEN 'bruno' THEN NEW.player_number := 1;
      WHEN 'tsunni' THEN NEW.player_number := 2;
      ELSE NEW.player_number := NULL;
    END CASE;
    IF NEW.player_number IS NOT NULL THEN
      RETURN NEW;
    END IF;
  END IF;

  -- Serialize random allocation to avoid concurrent collisions.
  PERFORM pg_advisory_xact_lock(814729331);
  LOOP
    tries := tries + 1;
    IF tries <= 100 THEN
      candidate := floor(random() * 9997)::bigint + 3; -- #0003 to #9999
    ELSE
      candidate := floor(random() * 990000)::bigint + 10000; -- growth pool
    END IF;
    IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE player_number = candidate) THEN
      NEW.player_number := candidate;
      RETURN NEW;
    END IF;
  END LOOP;
END;
$$;

REVOKE ALL ON FUNCTION public.assign_joga_player_number() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS assign_joga_player_number_trigger ON public.profiles;
CREATE TRIGGER assign_joga_player_number_trigger
  BEFORE INSERT OR UPDATE OF player_number ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.assign_joga_player_number();

COMMENT ON COLUMN public.profiles.player_number IS
  'Permanent numeric JOGA player ID; reserved #0000 lezzer, #0001 bruno, #0002 tsunni; random IDs for all others.';


-- Give the exclusive CREADOR entitlement to the existing @lezzer account.
-- The entitlement unlocks all active banners and rings and displays the CREADOR profile tag.
DO $$
DECLARE
  creator_user_id uuid;
BEGIN
  IF (SELECT count(*) FROM public.profiles WHERE lower(username) = 'lezzer') <> 1 THEN
    RAISE EXCEPTION 'Expected exactly one @lezzer profile before granting CREADOR';
  END IF;

  SELECT id INTO creator_user_id
  FROM public.profiles
  WHERE lower(username) = 'lezzer';

  INSERT INTO public.creator_entitlements (user_id, entitlement, granted_by)
  VALUES (creator_user_id, 'creator', 'owner_setup')
  ON CONFLICT (user_id) DO UPDATE
    SET entitlement = EXCLUDED.entitlement,
        granted_by = 'owner_setup';
END;
$$;
