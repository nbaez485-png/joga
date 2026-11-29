-- JOGA: new accounts receive the free banner collection only; ring cosmetics are no longer seeded.
CREATE OR REPLACE FUNCTION public.seed_cosmetic_starter()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.cosmetic_inventory(user_id,item_key,grant_source)
  VALUES (NEW.id,'starter_banner','starter')
  ON CONFLICT DO NOTHING;

  INSERT INTO public.cosmetic_equipped(user_id,slot,item_key)
  VALUES (NEW.id,'banner','starter_banner')
  ON CONFLICT DO NOTHING;

  INSERT INTO public.cosmetic_inventory(user_id,item_key,grant_source)
  SELECT NEW.id,b.item_key,'starter'
  FROM (VALUES
    ('argentina_banner'),('brazil_banner'),('paraguay_banner'),
    ('boca_colors_banner'),('river_colors_banner'),('street_banner'),('night_banner')
  ) AS b(item_key)
  ON CONFLICT DO NOTHING;

  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.seed_cosmetic_starter() FROM PUBLIC,anon,authenticated;