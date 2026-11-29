-- JOGA live cosmetic cleanup and banner collection seed.
-- Remove the abandoned ring system from active use, equipment and player inventory.
UPDATE public.cosmetic_catalog SET active=false WHERE slot='ring';
DELETE FROM public.cosmetic_equipped WHERE slot='ring';
DELETE FROM public.cosmetic_inventory WHERE item_key IN (SELECT item_key FROM public.cosmetic_catalog WHERE slot='ring');
-- Create/activate the new banner collection. All artwork is original, color/pattern-based.
INSERT INTO public.cosmetic_catalog(item_key,slot,display_name,rarity,animated,css_class,active,asset_path,asset_mime)
VALUES
('starter_banner','banner','Inicial','common',false,'banner-default',true,'assets/banners/starter_banner.svg','image/svg+xml'),
('argentina_banner','banner','Argentina','common',false,'banner-country',true,'assets/banners/argentina_banner.svg','image/svg+xml'),
('brazil_banner','banner','Brasil','common',false,'banner-country',true,'assets/banners/brazil_banner.svg','image/svg+xml'),
('paraguay_banner','banner','Paraguay','common',false,'banner-country',true,'assets/banners/paraguay_banner.svg','image/svg+xml'),
('boca_colors_banner','banner','Azul y oro','common',false,'banner-club',true,'assets/banners/boca_colors_banner.svg','image/svg+xml'),
('river_colors_banner','banner','Blanco y banda roja','common',false,'banner-club',true,'assets/banners/river_colors_banner.svg','image/svg+xml'),
('street_banner','banner','Street','common',false,'banner-street',true,'assets/banners/street_banner.svg','image/svg+xml'),
('night_banner','banner','Nocturno','common',false,'banner-night',true,'assets/banners/night_banner.svg','image/svg+xml'),
('bronze_banner','banner','Bronce','bronze',false,'banner-bronze',true,'assets/banners/bronze_banner.svg','image/svg+xml'),
('silver_banner','banner','Plata','silver',false,'banner-silver',true,'assets/banners/silver_banner.svg','image/svg+xml'),
('gold_banner','banner','Oro','gold',false,'banner-gold',true,'assets/banners/gold_banner.svg','image/svg+xml'),
('diamond_banner','banner','Diamante','diamond',false,'banner-diamond',true,'assets/banners/diamond_banner.svg','image/svg+xml'),
('legend_banner','banner','Leyenda','special',false,'banner-legend',true,'assets/banners/legend_banner.svg','image/svg+xml'),
('creator_banner','banner','Creador','special',true,'banner-creator',true,'assets/banners/creator_banner.svg','image/svg+xml'),
('elite_banner','banner','Elite','special',true,'banner-elite',true,'assets/banners/elite_banner.svg','image/svg+xml'),
('prism_banner','banner','Prisma','special',true,'banner-prism',true,'assets/banners/prism_banner.svg','image/svg+xml')
ON CONFLICT(item_key) DO UPDATE SET
slot=excluded.slot,display_name=excluded.display_name,rarity=excluded.rarity,animated=excluded.animated,css_class=excluded.css_class,active=true,asset_path=excluded.asset_path,asset_mime=excluded.asset_mime;
-- Grant basic country/team/street/night banners to existing profiles. Achievement/special items remain locked.
INSERT INTO public.cosmetic_inventory(user_id,item_key,grant_source)
SELECT p.id,b.item_key,'starter'
FROM public.profiles p CROSS JOIN (VALUES
('argentina_banner'),('brazil_banner'),('paraguay_banner'),('boca_colors_banner'),('river_colors_banner'),('street_banner'),('night_banner')
) b(item_key)
ON CONFLICT(user_id,item_key) DO NOTHING;