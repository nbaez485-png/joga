-- JOGA cleanup: the ring cosmetic system is permanently retired.
-- Live audit confirmed there are no ring inventory or equipped records.
DELETE FROM public.cosmetic_equipped WHERE slot = 'ring';
DELETE FROM public.cosmetic_inventory
WHERE item_key IN (SELECT item_key FROM public.cosmetic_catalog WHERE slot = 'ring');
DELETE FROM public.cosmetic_catalog WHERE slot = 'ring';

ALTER TABLE public.cosmetic_catalog
  DROP CONSTRAINT IF EXISTS cosmetic_catalog_slot_check;
ALTER TABLE public.cosmetic_catalog
  ADD CONSTRAINT cosmetic_catalog_slot_check
  CHECK (slot IN ('banner', 'title'));

ALTER TABLE public.cosmetic_equipped
  DROP CONSTRAINT IF EXISTS cosmetic_equipped_slot_check;
ALTER TABLE public.cosmetic_equipped
  ADD CONSTRAINT cosmetic_equipped_slot_check
  CHECK (slot IN ('banner', 'title'));
