-- JOGA main-only migration: optional organizer WhatsApp contact on matches.
-- This file is committed for review; it is NOT executed automatically.
ALTER TABLE public.matches ADD COLUMN IF NOT EXISTS organizer_whatsapp text;
DROP FUNCTION IF EXISTS public.create_match(text,text,text,date,time without time zone,text,text,text,integer,numeric,text,text,boolean,boolean,text,text,integer,integer);
CREATE OR REPLACE FUNCTION public.create_match(
  p_title text,p_modality text,p_custom_modality text,p_match_date date,p_start_time time without time zone,
  p_area text,p_venue_name text,p_venue_type text,p_max_players integer,p_cost_per_player numeric,
  p_level_hint text,p_description text,p_is_private boolean,p_allow_waitlist boolean,p_exact_address text,p_location_notes text,
  p_min_age integer DEFAULT NULL,p_max_age integer DEFAULT NULL,p_organizer_whatsapp text DEFAULT NULL
) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $function$
DECLARE
  v_uid uuid := auth.uid(); v_id uuid; v_birth date; v_is_minor boolean := false;
  v_today date := timezone('America/Argentina/Buenos_Aires', now())::date;
  v_now time := timezone('America/Argentina/Buenos_Aires', now())::time;
  v_whatsapp text := nullif(regexp_replace(coalesce(p_organizer_whatsapp,''), '[^0-9]', '', 'g'), '');
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'auth_required'; END IF;
  IF coalesce(p_is_private, false) THEN RAISE EXCEPTION 'private_match_unavailable'; END IF;
  IF p_match_date < v_today OR (p_match_date = v_today AND p_start_time <= v_now) THEN RAISE EXCEPTION 'match_must_be_future'; END IF;
  IF p_modality NOT IN ('3v3','4v4','5v5','6v6','7v7','8v8','9v9','11v11','otro') THEN RAISE EXCEPTION 'invalid_modality'; END IF;
  IF p_modality = 'otro' AND coalesce(trim(p_custom_modality), '') = '' THEN RAISE EXCEPTION 'custom_modality_required'; END IF;
  IF (p_min_age IS NOT NULL AND (p_min_age < 13 OR p_min_age > 99)) OR (p_max_age IS NOT NULL AND (p_max_age < 13 OR p_max_age > 99)) OR (p_min_age IS NOT NULL AND p_max_age IS NOT NULL AND p_min_age > p_max_age) THEN RAISE EXCEPTION 'invalid_age_range'; END IF;
  IF v_whatsapp IS NOT NULL AND (length(v_whatsapp) < 10 OR length(v_whatsapp) > 15) THEN RAISE EXCEPTION 'invalid_organizer_whatsapp'; END IF;
  SELECT birth_date INTO v_birth FROM public.profile_private WHERE id = v_uid;
  IF v_birth IS NOT NULL THEN v_is_minor := v_birth > (v_today - INTERVAL '18 years')::date; END IF;
  INSERT INTO public.matches(organizer_id,title,modality,custom_modality,match_date,start_time,area,venue_name,venue_type,max_players,cost_per_player,level_hint,description,is_private,allow_waitlist,min_age,max_age,organizer_is_minor,organizer_whatsapp)
  VALUES(v_uid,trim(p_title),p_modality,nullif(trim(p_custom_modality),''),p_match_date,p_start_time,trim(p_area),nullif(trim(p_venue_name),''),nullif(trim(p_venue_type),''),p_max_players,greatest(coalesce(p_cost_per_player,0),0),nullif(trim(p_level_hint),''),coalesce(p_description,''),false,coalesce(p_allow_waitlist,true),p_min_age,p_max_age,v_is_minor,v_whatsapp)
  RETURNING id INTO v_id;
  INSERT INTO public.match_participants(match_id,user_id,participant_status) VALUES(v_id,v_uid,'organizer');
  IF nullif(trim(p_exact_address),'') IS NOT NULL OR nullif(trim(p_location_notes),'') IS NOT NULL THEN
    INSERT INTO public.match_private_location(match_id,exact_address,location_notes) VALUES(v_id,nullif(trim(p_exact_address),''),nullif(trim(p_location_notes),''));
  END IF;
  RETURN v_id;
END $function$;
REVOKE ALL ON FUNCTION public.create_match(text,text,text,date,time without time zone,text,text,text,integer,numeric,text,text,boolean,boolean,text,text,integer,integer,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_match(text,text,text,date,time without time zone,text,text,text,integer,numeric,text,text,boolean,boolean,text,text,integer,integer,text) TO authenticated;
