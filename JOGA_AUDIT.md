# JOGA — Auditoría técnica inicial
Fecha: 2026-11-29
Proyecto revisado: Supabase JOGA (TEST), repo nbaez485-png/joga.
Alcance: revisión de estructura de tablas, RLS, funciones, migraciones y frontend. Cambios aplicados únicamente en TEST y en main del repo, según los items indicados.

## Cambios aplicados y verificados

### P1 — Privacidad de fecha de nacimiento
- La consulta pública del frontend dejó de seleccionar `birth_date` directamente de `profile_details`.
- La edad pública se calcula mediante RPC `public_profile_age(uuid)`, que devuelve edad solo para perfiles públicos; si no corresponde, devuelve NULL.
- EXECUTE de la RPC está limitado a authenticated (PUBLIC y anon revocados).
- Verificado: anon/PUBLIC no ejecutan la función; SQL devuelve edad calculada solo en perfil público.

### P1 — Grants de denuncias (content_reports)
- Revocados todos los privilegios de `anon`.
- Revocados todos los privilegios de `authenticated` y luego otorgados únicamente SELECT e INSERT.
- RLS sigue habilitado: INSERT propio y SELECT de denuncias propias.
- Verificado grants finales: authenticated SELECT/INSERT solamente; anon no tiene grants.
- Migración TEST: `restrict_content_reports_privileges`.

### P1 — Máximo de jugadores por partido
- Límite DB ajustado a 4–24 jugadores.
- RPC `create_match` valida explícitamente NULL y valores fuera de 4–24.
- Frontend `matches.js` tiene max=24 y mensaje de error 4–24.
- Verificado constraint y definición de RPC; no hay partidos existentes por encima de 24.
- Commit main: `ddd6438` (Limit match size to 24 players).

### P1 — Permisos de `unequip_cosmetic`
- EXECUTE para anon revocado; autenticados mantienen EXECUTE necesario.
- Función valida auth.uid() y slots permitidos.
- Verificado por revisión de función y grants previos.

## Hallazgos / pendientes

### P1 — Fecha de nacimiento todavía seleccionable por API
- Se detectó que el frontend había dejado de consultar birth_date en profile_details, pero el permiso SELECT a nivel tabla aún permitía que usuarios autenticados lo leyeran en perfiles públicos.
- Migración TEST: `protect_profile_birth_date_column`.
- Revocado SELECT a nivel tabla de profile_details; otorgado SELECT por columnas excluyendo birth_date.
- profile_private: habilitado UPDATE únicamente de birth_date con policy propia; grant de columna, sin grant UPDATE a toda la tabla.
- Se encontraron 2/3 DOB desincronizados entre tablas; sincronizados desde profile_private (fuente privada) y verificado mismatch=0.
- RPC public_profile_age ahora calcula desde profile_private, no desde profile_details; EXECUTE solo authenticated.
- Se agregó trigger DB para impedir DOB nula o que implique menos de 13 años (aplica INSERT/UPDATE); 0/3 cuentas existentes bajo 13.
- Frontend main: carga DOB desde profile_private y guarda DOB en profile_private; profile_details consulta/escribe solamente campos de perfil público.
- Verificación SQL: authenticated no tiene SELECT de tabla profile_details; SELECT birth_date=false; SELECT bio=true; UPDATE birth_date de profile_private=true; UPDATE de tabla profile_private=false.
- Commit main: `608362e` (Move profile birth date to private table and restrict details reads).
- Pendiente: probar guardar/editar perfil con sesión real y confirmar DOB de registros antiguos; no se hizo E2E.


### P1 — Protección contra contraseñas filtradas
- Auth leaked-password protection sigue desactivada en Supabase. No se pudo cambiar desde las herramientas disponibles; requiere configuración de Auth.

### P1 — RPCs SECURITY DEFINER
Advisors todavía advierten 7 funciones SECURITY DEFINER ejecutables por authenticated:
- `cancel_match`, `create_match`, `equip_cosmetic`, `join_match`, `leave_match`, `public_profile_age`, `unequip_cosmetic`.
Las revisadas incluyen auth.uid() y validaciones. No se revocan porque la app las necesita. Debe seguir revisión completa de sus controles, ownership, argumentos y pruebas de flujo.

### P2 — Índices sin uso reportado (no borrar todavía)
- `matches_area_date_idx`
- `cosmetic_inventory_item_key_idx`
- `cosmetic_equipped_item_key_idx`
- `content_reports_pending_created_idx`
- `content_reports_target_idx`
Confirmar query patterns y definición antes de retirar.

## Estado estructural observado
- RLS habilitado en tablas public revisadas.
- Tablas principales: profiles, profile_details, profile_private, profile_protected, matches, match_participants, match_private_location, cosmetic_catalog, cosmetic_inventory, cosmetic_equipped, creator_entitlements, content_reports.
- 3 perfiles de prueba; no se detectaron username duplicados (case-insensitive), IDs faltantes ni player numbers duplicados/faltantes.
- IDs de jugador únicos, usernames normalizados por trigger a minúsculas y protegidos por índice unique.
- Matches/participants/private location tienen RLS y policies de lectura restrictiva; acciones mutables mediante RPCs autenticadas.
- No se borraron datos, tablas ni índices.
- No se cambió producción.

## Próximos pasos
1. Revisar a fondo perfiles (campos editables, avatar/storage, visibility, tags) y frontend.
2. Auditar RPCs de cosméticos y matchmaking; testear flujos de join/leave/waitlist y cancelación con casos límite.
3. Comparar migraciones versionadas contra TEST.
4. Revisar storage buckets/policies, avatar paths y límites.
5. Revisar frontend para errores, consultas obsoletas y fallos de guardado.
6. Habilitar leaked-password protection desde Auth settings cuando se pueda.
7. QA real con sesión de usuarios y navegador antes de declarar listo.

## Limitaciones de verificación
- Verificaciones SQL, grants, constraints, definiciones y código GitHub.
- No se ejecutaron pruebas end-to-end de navegador ni con múltiples cuentas concurrentes; no afirmar que esos escenarios están completamente probados.


### P1/P2 — Revisión adicional de perfiles, storage y matchmaking (29/11)
- Perfiles privados: policy permite lectura al dueño, perfiles públicos y jugadores vinculados a partidos visibles; el listado de jugadores solo busca públicos. Perfil privado muestra usuario, nombre y foto, como define la UI.
- Storage avatars: bucket público, 5 MB máximo, MIME JPEG/PNG/WEBP/GIF. Policies INSERT/UPDATE/DELETE restringidas al propietario y ruta que corresponde a su UUID. SELECT authenticated para el bucket; por ser bucket público, las URLs públicas pueden ser vistas por cualquiera que las tenga. Consistente con la foto visible en perfil privado; no guardar información sensible en avatar.
- Bucket joga-public-media: público, 8 MB, JPEG/PNG/WEBP/GIF. Pendiente revisar el uso exacto y políticas de escritura antes de subir contenido desde la app.
- RPC matchmaking: join_match bloquea la fila del partido con FOR UPDATE antes de validar cupos, serializando inscripciones; valida edad, límites, fecha, estado y duplicados. UNIQUE(match_id,user_id) evita participantes duplicados.
- leave_match también bloquea la fila, impide al organizador salir sin cancelar/transferir, libera el lugar y promueve a lista de espera cuando corresponde.
- cancel_match solo cancela partidos open/full del organizador. create_match valida fecha/hora futura, máximo 24, modalidad, edad, área, y fuerza partido público (privados actualmente no disponibles). La base tiene constraints adicionales para título, área, costo, descripción, modalidad y rangos de edad.
- RPCs revisadas no permiten ejecución a anon ni PUBLIC; solo authenticated. SECURITY DEFINER es intencional para operaciones matchmaking/cosméticos, con auth.uid() y checks internos. Advisor WARN no implica por sí solo vulnerabilidad; mantener revisión y pruebas de sesión.
- Sin pruebas de navegador ni sesiones múltiples: revisión estática/SQL no equivale a E2E.


### P1 — Tags excedían límite de bio (corregido)
- El frontend guarda los tags dentro de un marcador oculto en `profile_details.bio`. El texto visible permite 300 caracteres, pero el payload de tags agregaba texto adicional y la constraint DB de 300 caracteres podía rechazar el guardado.
- Migración TEST `allow_profile_bio_tags_payload`: constraint `details_bio_len` ampliada a 500, verificada. El bio visible continúa limitado a 300 en frontend; el extra es reservado para los tags.
- Se cambió el desbloqueo de tags exclusivos para identificar la cuenta mediante UUID, en lugar del username modificable. Commit main `669d1fc`.
- Nota: el control de tags especiales sigue siendo principalmente frontend; no se considera un sistema de entitlement invulnerable a manipulación directa de API y requiere validación server-side si los tags pasan a tener valor comercial/privilegios.


### P2 — Control de migraciones y permisos de perfil
- Confirmado: bucket `avatars` policies de escritura (INSERT/UPDATE/DELETE) restringidas a ruta del propietario; bucket `joga-public-media` no tiene policies de escritura desde cliente, por lo que no está habilitado para uploads directos autenticados.
- Grants de columnas verificados: authenticated UPDATE en profiles/avatar_path/visibility, profile_details bio/club/position y profile_private birth_date.
- Rings: catálogo DB contiene rings pero todos están inactive=false; no se pueden consultar/equipar desde catálogo activo. Mantener la colección deshabilitada por decisión del proyecto; no reactivar.
- Migración `allow_profile_bio_tags_payload` quedó registrada en Supabase TEST y su SQL fue añadida a `supabase/migrations/20261129061657_allow_profile_bio_tags_payload.sql` en main.
- Historial de migraciones del proyecto TEST: 30 entradas registradas al 29/11. El repo aún no contiene todo el historial SQL; README actualizado para no afirmar que se puede reconstruir la DB con los archivos actuales. Recuperar/reconciliar migraciones faltantes es pendiente antes de restauración desde cero.


### P1 — HTML y Service Worker servían versiones distintas (corregido)
- Detecté discrepancia: HTML cargaba app.js `20261129-26` y matches.js `20261129-51`, mientras Service Worker precargaba `20261129-27` y `20261129-52`. Esto podía producir recursos mezclados/cacheados en móvil.
- Sincronizados los query strings HTML con el Service Worker: app `20261129-27`, CSS `20261129-83`, matches `20261129-52`.
- Cache Service Worker incrementado a `joga-v131`.
- QA script tenía valores antiguos hardcodeados (app/style/matches y versiones SW); checks ahora comparan dinámicamente la lista HTML con la del Service Worker y validan formato de versión.
- Commits main: HTML `2bb3115`, SW `7560ca0`, QA dinámico `2ea1ece` y corrección de regex `ed0d5cf`.
- Verificación por fetch: HTML y SW actualmente coinciden en los tres assets. No se pudo ejecutar localmente el workflow; push debería disparar JOGA QA.


### P2 — Optimización de policy RLS de fecha privada
- Supabase Performance Advisor detectó que `private_update_own_birth_date` evaluaba auth.uid() por fila.
- Reescrita con `(select auth.uid())`; verificada la policy final. El warning desapareció en advisor performance; quedan cinco índices con uso aún no observado (INFO), no se eliminan sin revisar query patterns.
- SQL añadida a main: `supabase/migrations/20261129061710_optimize_private_birth_date_policy.sql`.


### P1 — Escrituras directas en tablas críticas
- Verificados grants: authenticated no tiene INSERT/UPDATE/DELETE directos en `matches`, `match_participants`, `match_private_location`, `cosmetic_equipped`, `cosmetic_inventory` ni `creator_entitlements`. Las operaciones se realizan por RPC con validación. `content_reports` solo permite SELECT/INSERT, con RLS.


### Confirmación de sincronización main (29/11)
- Los archivos `README.md`, `JOGA_AUDIT.md`, `index.html`, `sw.js`, `scripts/qa-check.js` y ambas migraciones nuevas se recuperaron desde la rama `main` del repo para confirmar que no quedaron solo en un entorno local.
- SQL de las migraciones aplicadas en Supabase TEST está versionado en `main`; los cambios de código/documentación también están en `main`. No se aplicaron estos cambios a producción.
- Verificación de sincronización de cache: HTML y Service Worker contienen exactamente las mismas versiones de `style.css`, `app.js`, `matches.js`; `joga-v131`.


### P1 — Revisión final de RPC de edad y cosméticos (29/11)
- `public_profile_age(uuid)` solo devuelve edad para perfiles con visibilidad `public`; para perfiles privados retorna NULL. Usa tabla privada de fecha de nacimiento y no expone DOB.
- `equip_cosmetic(text)` exige autenticación, catálogo activo y entitlement/ownership o banner público autorizado. El conjunto de banners libres está limitado a países y Boca/River; los otros ítems activos requieren entitlement o inventario.
- `unequip_cosmetic(text)` autentica y valida slot (`banner`) antes de borrar el equipo propio.
- Se confirmó que RPCs sensibles se limitan a authenticated; no se deshabilitan funciones necesarias para el juego.


### Revisión estática adicional de frontend y Security Advisor (29/11)
- Revisión de `app.js` y `matches.js` en `main`: las tarjetas de jugadores y partidos insertan valores dinámicos mediante escape de texto/HTML; los datos del perfil se muestran con `textContent`. No se detectó en esta pasada un vector obvio de XSS en los flujos revisados.
- Búsqueda de jugadores filtra perfiles `public`; los campos dinámicos de tarjeta se escapan antes de interpolarse en HTML.
- Formularios de creación de partido incluyen validación de modalidad personalizada, edad mínima/máxima, fecha/hora futura y rango de jugadores (4–24), además de validación en servidor.
- Security Advisor TEST: 7 RPCs SECURITY DEFINER ejecutables por `authenticated` (cancel/create/equip/join/leave/public_profile_age/unequip). Se consideran endpoints intencionales del flujo, pero deben continuar con auditoría de validación interna y grants; no se revocaron indiscriminadamente.
- Pendiente de configuración de Auth en el dashboard TEST: activar protección de contraseñas filtradas (Leaked Password Protection). El advisor la sigue marcando deshabilitada.
- Esta revisión fue estática; no equivale a pruebas E2E con varias cuentas, navegación real o concurrencia.


### Revisión ACL y funciones RPC (29/11)
- Verificadas ACL de las 7 RPC de la alerta: `EXECUTE` está explícito para `authenticated` y `service_role`; no aparece `PUBLIC` ni `anon`. Por lo tanto, la alerta de Security Advisor se refiere al riesgo inherente de SECURITY DEFINER ejecutable por usuarios autenticados, no a ejecución anónima.
- Las RPC establecen `search_path` vacío y califican referencias de tablas con `public`, reduciendo riesgo de resolución de objetos.
- `join_match` y `leave_match` bloquean la fila del partido (`FOR UPDATE`) para serializar cambios de cupos; `join_match` valida fecha, edad, límites y duplicados.
- `cancel_match` limita cancelación al organizador; `leave_match` impide que el organizador se retire sin cancelar/transferir.
- `equip_cosmetic` permite catálogo activo y ownership/inventario, con excepción de banners públicos y entitlements de creador. Hay 1 entitlement creator en TEST.
- No se aplicaron cambios SQL en esta pasada; revisión de lectura. Próxima tarea: revisar edge cases de waitlist y consistencia de estados en tests controlados, sin crear datos de prueba permanentes.


### P2 — Revisión de invariantes de matchmaking en TEST (29/11)
- Consultas de lectura sobre datos existentes: solo hay 1 partido registrado, en estado `cancelled`; no se observaron partidos `open/full/completed` en el dataset actual.
- El partido cancelado conserva un participante con estado activo en la tabla (la cancelación no cambia los estados de participantes). Esto puede ser intencional para preservar historial, pero la UI/contadores de partidos cancelados deben evitar interpretarlo como convocatoria vigente.
- No se encontraron participantes en waitlist en partidos con `allow_waitlist=false`.
- No hay partidos ni datos suficientes en TEST para probar cupos, promoción FIFO de waitlist, concurrencia o transición open/full de forma real sin crear registros de prueba. No se insertaron ni modificaron datos.
- Resultado: no se aplicó fix SQL; falta QA controlado de estos casos y revisión visual de los contadores/estados en partido cancelado.


### P1/P2 — Revisión de tags y avatares + corrección de guardado (29/11)
- Tags se almacenan en payload reservado dentro de bio; UI limita a 5 y limpia/normaliza tags. Sin embargo, exclusividad/desbloqueos siguen siendo validación frontend; quien escriba directamente vía API puede manipular el payload. Si tags premium se monetizan, pasar entitlement y lista permitida a servidor.
- Hallazgo corregido: al fallar guardado de tags, el estado UI quedaba cambiado sin revertir, dando apariencia de éxito/selección inconsistente. Ahora bloquea interacciones durante el guardado y revierte selección al estado persistido si falla. Commit main `4496a0c`.
- Avatares: bucket público, límite 5 MB, JPEG/PNG/WEBP/GIF; policies de escritura restringidas a la carpeta/archivo del usuario. Upload genera nombre nuevo, actualiza profile y luego intenta borrar avatar anterior. URLs son públicas; usar solo imágenes apropiadas para perfil público.
- No se detectó un permiso de escritura directo a media pública; bucket `joga-public-media` sin policies de cliente para escritura según revisión anterior.
- Verificación estática del cambio en main: flag de bloqueo, revert y re-render presentes. Sin E2E con sesión real ni prueba de fallo de red.


### P0/P1 — Privacidad: fecha de nacimiento duplicada en tabla pública (29/11)
- Hallazgo confirmado: `profile_details` contenía una columna legacy `birth_date` y su SELECT policy permite leer detalles de perfiles públicos. TEST tenía 3 registros con birth_date no nulo. El frontend no la pedía, pero el Data API permitía solicitarla directamente.
- Corrección aplicada únicamente a Supabase TEST: `ALTER TABLE public.profile_details DROP COLUMN birth_date`. Verificado: columna ya no existe. Fecha de nacimiento queda en `profile_private`, cuya policy SELECT es own-only, y la edad pública se obtiene mediante RPC que retorna edad, no DOB.
- Migración SQL versionada en main: `supabase/migrations/20261129010000_remove_public_profile_birth_date.sql` (commit `d54ea9e`). Repositorio no dispone de CLI de migraciones operativo en esta sesión; archivo creado manualmente en formato SQL convencional, y la ejecución se hizo directamente en TEST.
- No se aplicó a producción. Requiere revisión y despliegue separado antes de producción.


### Re-verificación posterior al fix de DOB
- `profile_details` SELECT policy sigue limitada a dueño o perfil público; ahora solo expone columnas de ficha no sensibles (birth_date eliminada). Confirmado en TEST.
- Security advisor: 7 SECURITY DEFINER RPC para usuarios autenticados (intencionales y con controles internos revisados), y leaked-password protection deshabilitada pendiente de habilitar en dashboard TEST.
- Performance advisor muestra 5 índices sin uso en TEST. No se eliminan: el dataset de pruebas es pequeño y falta validar cargas/consultas reales.
