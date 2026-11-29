# JOGA — Aviso sobre auditoría invalidada

**No usar este documento como auditoría del JOGA original ni como guía de cambios de base de datos.**

El 29/11 se revisó y modificó un Supabase TEST antiguo que no corresponde al proyecto vigente. Los hallazgos, verificaciones de tablas, políticas, RPC, grants, advisors y datos registrados aquí fueron obtenidos de ese entorno equivocado y quedan invalidados para el JOGA original.

Se añadieron a `main` cambios de código y migraciones derivados de ese TEST. Se eliminaron tres migraciones que no deben aplicarse (DOB, tags payload y optimización de policy). No se ejecutó ni se modificó ninguna base durante esta recuperación.

## Cambios recuperatorios en main

- Se corrigió el literal `\\n` que había quedado accidentalmente en `app.js` y provocaba error de sintaxis JavaScript en la función de tags.
- Se borraron las migraciones derivadas del TEST antiguo.
- Se conservan algunos cambios frontend/documentación de la auditoría previa; **no están validados contra el backend original** y deben revisarse antes de desplegar.

## Alerta pendiente — configuración de backend

En el `app.js` actual, la URL de Supabase apunta a `quiwqzxjltpyhcyccnsy.supabase.co`, identificada en el trabajo anterior como el proyecto TEST viejo. No cambiar esta URL a ciegas ni hacer consultas/escrituras al backend hasta que se confirme cuál es el Supabase original correcto.

## Próxima revisión correcta

1. Identificar el backend original desde la configuración/versión que el usuario confirme como válida.
2. Comparar cambios de código añadidos durante esta auditoría contra el estado previo, uno por uno.
3. Verificar sintaxis y QA estático del frontend.
4. Auditar schema/RLS/RPC únicamente sobre el Supabase original confirmado.
5. No aplicar SQL ni migraciones sin verificar el proyecto y el esquema objetivo.

## Primera revisión real del frontend en main (29/11/2026)

Esta revisión se limita a código y archivos del repositorio; **no se usó el Supabase TEST viejo**.

### Checks estáticos ejecutados directamente sobre archivos actuales
- Syntax compile: `app.js`, `matches.js`, `sw.js` — PASS.
- IDs duplicados en `index.html` — ninguno.
- Referencias a IDs literales desde `$()` y `$m()` — sin faltantes detectados.
- HTML y Service Worker coinciden en versiones de CSS/app/matches.
- Llaves CSS balanceadas.

Estos checks no equivalen a E2E ni validan la compatibilidad del backend.

### Bloqueo de backend
- `app.js` aún configura `quiwqzxjltpyhcyccnsy.supabase.co`, identificado como TEST viejo.
- No realizar consultas, pruebas de autenticación, SQL, Storage ni escrituras contra esa URL.
- El proyecto original de Supabase debe ser confirmado antes de continuar pruebas integradas.

### Riesgos pendientes de validar contra backend correcto
- El formulario de perfil original usa `profile_details.birth_date`; no se puede confirmar privacidad/columna ni RLS sin backend original.
- La lógica de partidos lee `matches`, `match_participants`, `profiles` y `match_private_location`; confirmar policies para que ubicación privada y participantes no sean visibles fuera de los permisos previstos.
- Comunidad, reportes, cosméticos y perfiles dependen de tablas/policies/RPC; no declarar seguros ni compatibles sin revisar schema y permisos del Supabase correcto.
- Los checks del workflow GitHub Actions no aparecen reportados para el commit de recuperación consultado; la compilación estática se ejecutó directamente en esta revisión.

### Resultado
El frontend pasa los checks estáticos básicos enumerados. La app integrada queda **bloqueada para pruebas de cuenta/backend** hasta confirmar la URL Supabase original. No se aplicó SQL ni se modificó base de datos.
