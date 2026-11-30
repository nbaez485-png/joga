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

### Hallazgos adicionales del código frontend (sin backend)
- **Tags especiales:** la autorización de tags exclusivos se hace en cliente con UUID y el payload de tags se guarda junto a bio. No es protección server-side: un usuario que escriba directo a la API podría manipular ese marcador. No hay privilegio de juego asociado visible, pero si son exclusividades/premium debe validarse en backend.
- **Bio + tags:** el payload de tags añade texto reservado a la columna bio, cuyo límite DB real no se conoce en el backend correcto. Guardar tags puede ser rechazado si la constraint actual sigue siendo 300 chars. No ampliar constraint ni tocar DB hasta confirmar proyecto/esquema.
- **Chat:** el límite de 500 caracteres y espera de 1.2 segundos son client-side; no evitan spam vía Data API. Requiere revisar policies/RPC/anti-spam server-side en backend correcto.
- **Reportes:** UI permite reportar perfil/avatar; migraciones del repositorio muestran un límite único por reporter/target/type, pero no se confirma que estén aplicadas en backend correcto. Anti-spam y moderación necesitan validación server-side.


## Continuación de auditoría — 30/11/2026 (main)

### Correcciones frontend seguras aplicadas
- Se redujo el oscurecimiento del banner del perfil (overlay de `0.60/0.34/0.46` a `0.42/0.24/0.30`) para que el asset equipado se vea mejor.
- Se actualizó la versión del CSS en `index.html` y el cache del Service Worker (`joga-v179`) para evitar que los móviles sigan mostrando el CSS anterior.
- Se corrigieron los checks estáticos de QA que estaban desfasados respecto del guard de creación de partido y la lógica actual de banners Creator/banner gratis. No se alteró la lógica funcional de inscripción/creación por estos tests.

### Verificación
- GitHub Actions `JOGA QA` pasó en el commit `3b1996559aad7f4547c57de9048142d662919238`.
- Publicación de Pages aún pendiente de confirmación al redactar esta nota.
- No se consultó, modificó ni migró Supabase.

### Pendientes de backend / pruebas reales
- Las participaciones todavía cuentan inscritos en partidos `completed`; no son prueba de asistencia individual. Necesitamos confirmar esquema/RPC de asistencia del Supabase original antes de implementar la estadística real.
- Verificar RLS de `match_private_location`, perfiles privados, chat, reportes, cosméticos y permisos de Creator en el backend correcto.
- Probar en navegador/teléfono el registro, enlace de confirmación, recuperación de contraseña, crear/inscribirse/salirse/lista de espera/cancelar y deep links. Los checks estáticos no son E2E.
- La URL Supabase actualmente configurada continúa marcada como backend de TEST viejo en esta auditoría. Se mantiene bloqueada toda prueba integrada hasta confirmar el proyecto original.


### Claridad de estadísticas
- El contador que anteriormente decía `Participaciones` se cambió a `Finalizados`. La lógica existente cuenta partidos con estado `completed` donde el usuario figura como inscrito/organizador; no representa asistencia individual. Evitamos afirmar que el jugador asistió hasta confirmar el sistema de asistencia del backend original.
- Cache Service Worker actualizado a `joga-v180`.

- También se cambió el nombre del contador en Inicio y perfil de `Participaciones` a `Finalizados`: el dato actual mide partidos completados en los que figuraba anotado, no asistencia individual. QA agregó un check para que no vuelva a mostrarse el término `Participaciones` sin confirmación de asistencia.
- QA agregó un check de flujo de registro/reenvío: ambos usan el mismo redirect y la pantalla muestra un mensaje amable cuando el enlace venció o ya fue utilizado. Esto es cobertura estática; no reemplaza probar un correo real.
- En el commit `31b18bf6`, `JOGA QA` pasó. Pages estaba en proceso al momento de esta actualización.

### Validación adicional del formulario de partidos
- Antes de llamar a `create_match`, el frontend ahora valida nombre no vacío (trim), localidad/provincia, cantidad de jugadores (4–44) y costo no negativo. Esto evita enviar campos que el `required` HTML permitía completar solo con espacios.
- Se versionó `matches.js` a `20261129-76` y el Service Worker a `joga-v182`.

### Auditoría de acciones de partido (continuación)
- Confirmado en frontend: el listado activo solo consulta partidos con estado `open`/`full` y filtra los que ya quedaron en el pasado.
- La lista de espera se muestra por separado; no se suma a la cantidad de lugares confirmados.
- Inscripción, salida y cancelación usan RPC separados; el frontend bloquea doble envío por acción/partido y deshabilita los botones durante la solicitud.
- El contador de partidos organizados excluye `cancelled`.
- Se añadieron checks estáticos para estos comportamientos. No se simularon llamadas reales ni se inspeccionó la base de datos.

### Validaciones de formulario y seguridad de salida (continuación)
- El formulario valida WhatsApp (10–15 dígitos), modalidad personalizada, edad mínima de 13, rango mínimo/máximo y fecha/hora futura antes de la RPC.
- El HTML del formulario mantiene límites para título, jugadores (4–44), precio no negativo, localidad y provincia requeridas.
- Revisé interpolaciones en tarjetas/detalles: título, localidad, organizador, descripción y nombres de participantes pasan por escape HTML antes de insertarse.
- Se agregaron checks estáticos para estos puntos. QA no sustituye pruebas manuales en móvil ni pruebas de RPC/backend.

### Auditoría de perfiles públicos y privacidad
- El modal de perfil público solicita únicamente campos de perfil explícitos y datos de ficha pública (posición, club y bio); no consulta la tabla de datos protegidos.
- Revalida que el perfil siga siendo público antes de mostrarlo. Si la privacidad cambió o no hay perfil visible, cierra el modal.
- Edad utiliza RPC dedicado `public_profile_age`, no la fecha de nacimiento directa.
- Nombre, usuario, posición, club y bio se insertan mediante `textContent`, evitando interpretar contenido de usuarios como HTML.
- El modal limpia campos y tags antes de cada carga y mantiene los datos ocultos mientras carga. Los resultados se invalidan al cambiar sesión/cerrar.
- Reporte de perfil/foto no aparece para el propio usuario.
- Se agregaron checks estáticos para estos controles. No se verificó el comportamiento real de RLS/RPC porque el proyecto Supabase activo no fue confirmado.
- Commit `40df03c4`: QA aprobó los checks agregados; Pages estaba desplegando al momento de esta nota.

### Auditoría de autenticación y navegación
- Registro valida email, contraseña mínima de 8 caracteres, username (3–20), nombre visible y edad mínima 13; la fecha de nacimiento valida formato/calendario.
- Registro, reenvío y recuperación usan redirect a la ruta actual de JOGA.
- Recuperación: evento `PASSWORD_RECOVERY` abre el formulario dedicado; valida mínimo y confirmación de contraseña antes de actualizar.
- Errores de links expirados/usados se muestran con mensaje de recuperación, evitando dejar al usuario en pantalla vacía.
- La entrada a sesión tiene guardas contra solicitudes repetidas por usuario y contra aplicar cargas de perfil de una sesión anterior.
- Las vistas principales existen y refrescan partidos, comunidad y jugadores al entrar.
- Checks estáticos agregados en `scripts/qa-check.js`; QA pasó en commit `30625ac9`. No se hizo E2E con correo real ni backend.

### Auditoría de estadísticas del jugador
- Partidos creados: cuenta partidos organizados excluyendo estado `cancelled`.
- Finalizados: cuenta únicamente partidos con estado explícito `completed` y participación confirmada (`joined` / `organizer`), no lista de espera.
- Próximos: solo `open`/`full` futuros; en el día actual compara hora local de Argentina para excluir los que ya pasaron.
- Datos de estadísticas se descartan si cambió la sesión durante la carga.
- Identificador de jugador muestra número con cuatro dígitos (ej. 0001) o `pendiente` cuando aún no existe.
- Checks estáticos agregados y QA aprobado en `f0644ab5`. Esto no verifica la base de datos ni significa asistencia presencial confirmada.
