# JOGA — media storage

## Profile photos
- Bucket: `avatars` (public read; authenticated uploads restricted to the current user's folder)
- Formats: JPG, PNG, WebP and GIF
- Max upload: 5 MB
- Static files are cropped/compressed by the app; GIF bytes are preserved so animation stays intact.
- Uploads use unique versioned paths; the old file is deleted only after the profile update succeeds.

## Admin-managed rings, banners and event media
- Bucket: `joga-public-media` (public read; **no upload policies for regular authenticated users**)
- Allowed image MIME types: JPEG, PNG, WebP, GIF
- Max file size: 8 MB
- Recommended prefixes: `rings/`, `banners/`, `events/`, `teams/`, `posts/`.
- Ring asset upload is currently performed by a project administrator in Supabase Storage. It is not exposed to users in JOGA.
- To attach an uploaded ring to an existing catalog item, set its `asset_path` and `asset_mime` in `public.cosmetic_catalog`. Set `animated` true for GIF/animated assets, false for static images. The client uses that public asset if present; otherwise it retains the existing built-in ring.

Example (adjust the item key and path to the actual uploaded file):
```sql
update public.cosmetic_catalog
set asset_path = 'rings/fire_ring.gif',
    asset_mime = 'image/gif',
    animated = true
where item_key = 'fire_ring';
```

## Reports
- Table: `public.content_reports`
- Reports are private to their reporter under RLS; only authenticated users can submit.
- One report per reporter/profile/content type; statuses: `pending`, `reviewing`, `resolved`, `dismissed`.
- Staff review is currently performed through the Supabase dashboard (no in-app moderation dashboard yet).
- Report reasons include sexual content, nudity, harassment, violence, hate/discrimination, spam and other.
