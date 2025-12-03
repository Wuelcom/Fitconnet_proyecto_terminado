# Manual Técnico — FitConnet

## Arquitectura

- Frontend
  - Framework: React 18 + Vite.
  - Enrutamiento: `react-router-dom`.
  - Entrada: `src/main.jsx` y composición principal en `src/app.jsx`.
- Backend
  - Runtime: Node.js (ESM, `type: module`).
  - Framework: Express.
  - Rutas: autenticación, usuarios, publicaciones, chat, salud.
  - CORS: orígenes locales permitidos (`5173`, `5174`).
- Base de datos
  - Motor: MySQL.
  - Cliente: `mysql2/promise` con pool de conexiones.

## Dependencias

- Frontend: `react`, `react-dom`, `react-router-dom`, `@vitejs/plugin-react`.
- Backend: `express`, `cors`, `dotenv`, `mysql2`, `bcrypt`, `jsonwebtoken`.
- Dev: `vite`.

## Scripts (package.json)

- `dev`: arranca Vite en desarrollo.
- `build`: genera el build del frontend.
- `preview`: sirve el build en local.
- `server`: inicia el backend.

## Variables de entorno

- `PORT`: puerto del backend (por defecto `8000`).
- `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_PORT`: configuración MySQL.
- `JWT_SECRET`: secreto para firmar tokens JWT.

## CORS y servidor

- CORS configurado en `server/index.js:14-22` para orígenes locales (`http://localhost:5173`, `http://localhost:5174`, variantes `127.0.0.1`).
- Salud del servicio: `GET /api/health` en `server/index.js:35-37`.
- Registro de routers: `server/index.js:39-42`.

## Conexión a base de datos

- Pool MySQL en `server/db.js:5-14` con lectura de `.env` (`server/db.js:1-3`).
- Esquema y migraciones ligeras en tiempo de arranque: `server/sql/init.js:20-82`, `84-116`, `118-129`.
  - `ensureUsuariosSchema`: crea/ajusta columnas dinámicamente y asegura índices únicos en correo.
  - `ensurePublicacionesSchema`: crea tablas `publicaciones`, `comentarios`, `reacciones`.
  - `ensureSecuritySchema`: crea `login_intentos`.

## API (resumen)

- Autenticación (`server/routes/auth.js`)
  - `POST /api/auth/login`: cuerpo `{ correo, contrasena }` → devuelve `access_token` y datos de usuario. Referencias: `auth.js:8-52`.
- Usuarios (`server/routes/usuarios.js`)
  - `POST /api/usuarios`: registro de usuario. `usuarios.js:9-81`.
  - `GET /api/usuarios/me`: perfil propio (requiere token). `usuarios.js:83-93`.
  - `GET /api/usuarios/by-email`: búsqueda por correo. `usuarios.js:95-129`.
  - `PUT /api/usuarios/update`: actualización de perfil (token). `usuarios.js:131-163`.
  - `DELETE /api/usuarios/me`: eliminación de cuenta propia. `usuarios.js:165-174`.
  - `DELETE /api/usuarios/:id`: solo admin. `usuarios.js:177-188`.
- Publicaciones (`server/routes/publicaciones.js`)
  - `POST /api/publicaciones`: crear (token). `publicaciones.js:7-32`.
  - `GET /api/publicaciones`: feed. `publicaciones.js:34-53`.
  - `GET /api/publicaciones/:id`: detalle + comentarios + likes. `publicaciones.js:55-85`.
  - `PUT /api/publicaciones/:id`: actualizar (dueño). `publicaciones.js:87-107`.
  - `DELETE /api/publicaciones/:id`: eliminar (dueño). `publicaciones.js:109-124`.
  - `GET /api/publicaciones/:id/comentarios`: listar comentarios. `publicaciones.js:126-143`.
  - `POST /api/publicaciones/:id/comentarios`: crear comentario (token). `publicaciones.js:145-159`.
  - `POST /api/publicaciones/:id/reacciones`: like/unlike (token). `publicaciones.js:161-177`.
- Middleware de seguridad: `server/middleware/auth.js:3-14` (JWT) y `16-26` (roles).

## Seguridad

- Autenticación: JWT firmado con `JWT_SECRET` y validado en middleware.
- Contraseñas: hash con `bcrypt`.
- Autorización: chequeo de rol con `requireRole('admin')` cuando aplica.
- Índices únicos de correo: garantizados por `ensureUsuariosSchema`.

## Estructura de carpetas

- `src/`: frontend, entrada en `main.jsx`, rutas y componentes en `app.jsx` y subcarpetas (`components/`, `pages/`).
- `server/`: backend Express.
  - `index.js`: arranque, CORS, health y montaje de routers.
  - `routes/`: módulos de rutas (`auth.js`, `usuarios.js`, `publicaciones.js`, `chat.js`).
  - `middleware/`: autenticación y roles.
  - `sql/`: inicialización de esquema y scripts.
  - `db.js`: pool de conexiones.

## Ejecución y despliegue

- Desarrollo frontend: `npm run dev` → `http://localhost:5173/`.
- Backend: `npm run server` → `http://localhost:8000/`.
- Build + preview: `npm run build` y `npm run preview` → `http://localhost:4173/`.
- Variables en `.env` deben estar definidas antes de iniciar el backend.

## Observabilidad y logs

- `dotenv` informa carga de variables al iniciar.
- Mensajes de inicialización de DB y advertencias en consola (`server/index.js:25-33`).

## Mantenimiento y extensibilidad

- Nuevas rutas: crear módulo en `server/routes/` y montarlo en `server/index.js`.
- Esquema: añadir cambios en `server/sql/init.js` o scripts SQL y asegurar compatibilidad.
- Frontend: añadir páginas en `src/pages/` y rutas en `src/app.jsx`.

## Pruebas

- No hay suite de pruebas integrada. Se recomienda añadir pruebas unitarias y de integración para routers y componentes.

## Recomendaciones

- Mantener `JWT_SECRET` seguro y fuera de control de versiones.
- Configurar usuarios y roles coherentes si se habilita columna `rol`.
- Revisar CORS si se cambia el puerto del frontend.
