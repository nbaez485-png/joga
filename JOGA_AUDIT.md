# JOGA — Auditoría técnica inicial
Fecha: 2026-11-29
Proyecto revisado: Supabase JOGA (TEST), repo nbaez485-png/joga.
Alcance: revisión de estructura de tablas, RLS, funciones, migraciones y frontend. No se aplicaron cambios destructivos ni cambios de esquema durante esta auditoría.

## Hallazgos prioritarios

### P0/P1 — Datos de nacimiento duplicados / privacidad
- `profile_details.birth_date` existe y su política SELECT permite lectura a perfiles públicos (la política de detalles permite SELECT cuando `profiles.visibility='public'`).
- También existe `profile_private.birth_date`, protegida con SELECT propio.
- Hay dos ubicaciones para fecha de nacimiento. Debe definirse una única fuente privada y exponer únicamente edad calculada (no la fecha completa).
- Revisar las consultas frontend que escriben/leen ambas tablas y planificar migración de datos sin perder registros.

### P1 — Funciones SECURITY DEFINER con EXECUTE demasiado amplio
Advisors reportan funciones accesibles para anon/authenticated:
- `unequip_cosmetic(p_slot)` también ejecutable por anon.
- `cancel_match`, `create_match`, `equip_cosmetic`, `join_match`, `leave_match`, `unequip_cosmetic` ejecutables por authenticated.
No significa automáticamente que sean vulnerables; revisar validación de auth.uid(), ownership, rol, argumentos y grants. Restringir grants solo después de revisar llamadas y pruebas.

### P2 — Índices sin uso reportado (no borrar todavía)
- `matches_area_date_idx`
- `cosmetic_inventory_item_key_idx`
- `cosmetic_equipped_item_key_idx`
- `content_reports_pending_created_idx`
- `content_reports_target_idx`
Las tablas tienen pocos registros y la estadística de uso puede no ser representativa. Confirmar query patterns y definición antes de retirar.

### Estado estructural observado
- RLS habilitado en las tablas public revisadas.
- Tablas principales: profiles, profile_details, profile_private, profile_protected, matches, match_participants, match_private_location, cosmetic_catalog, cosmetic_inventory, cosmetic_equipped, creator_entitlements, content_reports.
- 3 perfiles de prueba; 3 filas en profile_details; no se detectaron perfiles sin detalles.
- Las policies de perfiles/detalles/cosmetics/matches existen. Revisar coherencia entre policy y el acceso esperado de cada feature.
- El repo contiene migraciones, pero debe compararse el historial con el estado real de TEST; no asumir que archivos locales y DB están sincronizados.

## Plan de orden recomendado
1. Inventario de tablas, columnas, relaciones, enums, triggers, RPCs, grants, RLS, storage buckets y migraciones.
2. Mapa de datos por feature (auth, perfil, privacidad, partidos, participantes, cosméticos, reportes).
3. Resolver duplicación de birth_date y exposición de datos personales.
4. Auditar RPCs SECURITY DEFINER: auth/ownership, argumentos, grants y pruebas.
5. Revisar errores frontend: consultas que usan tablas/columnas antiguas, writes sin select/confirmación de fila, manejo de errores, caché.
6. Comparar migraciones versionadas contra TEST y documentar divergencias.
7. Preparar cambios pequeños, probar cada uno en TEST y registrar resultados antes de tocar producción.
8. Revisar advisors y ejecutar QA automatizado después de cada cambio.

## No se hizo
- No se borraron tablas, columnas, índices ni datos.
- No se cambió producción.
- No se cambió el esquema de TEST en esta revisión.
- No se considera cerrada la auditoría: este documento registra los primeros hallazgos y el orden de trabajo.
