# JOGA

JOGA es una plataforma mobile-first para organizar fútbol amateur y callejero: encontrar partidos, crear pichangas, anotarse, administrar lista de espera y construir una identidad de jugador.

## Stack y estructura

- **Frontend:** HTML, CSS y JavaScript sin framework; pensado primero para celular.
- **Hosting:** GitHub Pages (publicación desde el repositorio).
- **Auth, base de datos y storage:** Supabase.
- **Offline:** service worker `sw.js` con cache versionada.
- **`index.html`:** estructura, vistas, navegación y formularios.
- **`app.js`:** sesión, perfil, personalización, auth y estadísticas.
- **`matches.js`:** búsqueda, filtros, creación, inscripción, lista de espera y detalles.
- **`style.css`:** estilos globales y mobile.
- **`supabase/migrations/`:** cambios de esquema y funciones SQL.

## Funciones actuales

- Registro, inicio de sesión, confirmación por email y recuperación de contraseña.
- Perfil de jugador, foto, usuario, privacidad y datos opcionales.
- Exploración y búsqueda de perfiles públicos por nombre o usuario; perfiles privados quedan ocultos salvo el propio y contexto de partido autorizado.
- Creación de partidos públicos; modalidad, fecha/hora, localidad, cancha, precio, límites de edad, descripción y lista de espera.
- Inscripción, baja, lista de espera y cancelación por organizador.
- Búsqueda de partidos y filtros combinables por modalidad, costo y fecha (hoy, próximos 7 días o finde).
- Compartir partidos públicos con link directo que abre sus detalles.
- Inicio con próximo partido, actividad del jugador, accesos rápidos y consejo futbolero diario.
- Personalización e inventario cosmético en Supabase. El trabajo de los avatar rings está en pausa hasta revisar visualmente los assets en el teléfono.

## Publicación

El sitio se publica desde GitHub Pages. Los cambios en `main` se reflejan tras la publicación del hosting. Para cambios de assets o scripts, comprobar la versión cacheada del service worker (`V` en `sw.js`) y actualizarla cuando sea necesario para evitar que el móvil conserve recursos antiguos.

## Supabase

El cliente usa la URL del proyecto y una **publishable key** en el frontend. Nunca incluir una `service_role` key ni secretos en archivos públicos.

No aplicar SQL ni migraciones a ninguna base de datos hasta confirmar el Supabase original del JOGA vigente y comprobar el esquema real. El historial de migraciones no está reconciliado y no sirve para reconstruir una base desde cero.

## Seguridad y mantenimiento

- Las comprobaciones previas que se hicieron sobre un Supabase TEST antiguo quedan invalidadas y no deben usarse como evidencia del estado de producción.
- Revisar todas las migraciones y cambios de frontend que dependan de tablas, políticas o RPC antes de desplegarlos.
- No exponer claves secretas ni conceder acceso a datos privados por conveniencia.
- La configuración de Supabase del frontend debe verificarse con el propietario antes de usar autenticación o datos.

## QA rápido antes de publicar

- El workflow `JOGA QA` ejecuta checks estáticos en cada push y PR: sintaxis JS, IDs duplicados, IDs referenciados, navegación, Inicio, filtros, share links y cache versioning.
- Revisar también manualmente en un teléfono: búsqueda, filtros, crear partido, ver detalles, sumarse, salir, lista de espera y cancelación.
- Probar validaciones: modalidad personalizada, rango de edad, fecha/hora futura, precio y campos obligatorios.
- Revisar perfil, editar perfil, cambio de foto y logout/login.
- Probar móvil: pantalla chica, teclado, scroll de formularios, safe areas y cache limpia.
- La QA automatizada no sustituye pruebas reales con dos cuentas ni pruebas de RLS en Supabase.

## Roadmap (orden de trabajo)

1. **Jugadores y amigos:** búsqueda por nombre/usuario y perfiles públicos ya implementados; quedan búsqueda por ID, solicitudes de amistad, bloquear y reportar.
2. **Historial y asistencia:** validar partido jugado, registrar asistencia, estadísticas reales y revisión de faltas.
3. **Notificaciones:** recordatorios, cambios de cupo, promoción de lista de espera y actividad de amigos.
4. **Comunidad y Academia:** publicaciones de fútbol callejero y contenidos de técnica.
5. **Equipos y progreso:** equipos, temporadas, logros, recompensas y cosméticos.
6. **Privados e invitaciones:** cuando la base de acceso y las invitaciones estén listas.

## Pendientes conocidos

- **Avatar rings:** pausar los cambios de diseño/recorte; verificar el resultado visual en un dispositivo antes de continuar.
- **Comunidad:** chat general conectado a Supabase Realtime; falta completar moderación, controles anti-spam y pruebas con varias cuentas.
- **Academia:** estructura visual lista, pero el contenido formativo todavía es placeholder.
- **Privados/invitaciones:** todavía no habilitados.
- **Cosméticos animados:** postergados; primero terminar bien los frames estáticos.

