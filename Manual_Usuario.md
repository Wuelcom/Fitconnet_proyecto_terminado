# Manual de Usuario — FitConnet

## Descripción general

FitConnet es una aplicación web orientada a la salud y el fitness. Permite registrarse, iniciar sesión, gestionar tu perfil, consultar y publicar contenido, interactuar mediante comentarios y reacciones, y navegar por secciones de ejercicios y creación de dietas/rutinas.

## Requisitos previos

- Node.js 18+ y npm instalados
- Acceso a una base de datos MySQL (opcional para pruebas del backend)
- Puertos libres: `8000` (backend) y `5173`/`4173` (frontend)

## Cómo poner a correr el proyecto (paso a paso)

1. Abrir una terminal en el directorio del proyecto.
2. Instalar dependencias:
   - Windows: `npm.cmd install`
   - Otros sistemas: `npm install`
3. Crear el archivo `.env` en la raíz del proyecto con, al menos, estas variables:
   ```
   PORT=8000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=fitconnet
   DB_PORT=3306
   JWT_SECRET=alguna-clave-segura
   ```
4. Iniciar el backend: `npm run server`
   - Endpoint de salud: `http://localhost:8000/api/health`
5. Elegir una forma de levantar el frontend:
   - Desarrollo (recarga en caliente): `npm run dev` → `http://localhost:5173/`
   - Preview del build:
     1) `npm run build`
     2) `npm run preview` → `http://localhost:4173/`

## Navegación principal

- Inicio: `/` — página principal.
- Autenticación:
  - Login: `/login`
  - Registro: `/register`
- Dashboard (requiere sesión): `/dashboard` — acceso protegido por token.
- Compras: `/compras`
- Ejercicios:
  - Casa: `/ejercicios/casa`
  - Gimnasio: `/ejercicios/gym`
  - Calistenia: `/ejercicios/calistenia`
- Perfil de usuario: `/perfil`
- Perfil de administrador: `/perfil/admin`
- Publicaciones:
  - Listado: `/publicaciones`
  - Detalle: `/publicaciones/:id`
- Crear:
  - Dietas: `/dietas`
  - Rutinas: `/rutinas`
- Principal (admin): `/principal/admin`
- Principal (sin iniciar): `/principal/sin_iniciar`
- Editar perfil:
  - Usuario: `/editar_perfil`
  - Admin: `/editar_perfil/admin`

## Autenticación y acceso

- Regístrate en `/register` proporcionando nombre, correo y contraseña.
- Inicia sesión en `/login`. Al autenticarte, se guarda un token en el navegador y podrás acceder al Dashboard y a acciones protegidas.
- Si pierdes el acceso, vuelve a iniciar sesión desde `/login`.

## Publicaciones y interacción

- Visualiza el feed en `/publicaciones`.
- Abre el detalle de una publicación en `/publicaciones/:id` para ver comentarios y likes.
- Si estás autenticado, podrás crear publicaciones, comentar y reaccionar.

## Perfil

- Consulta tu perfil en `/perfil`.
- Actualiza tus datos desde las pantallas de edición:
  - Usuario: `/editar_perfil`
  - Admin: `/editar_perfil/admin`

## Chat

- El sistema incluye una ventana de chat global. Puede abrirse/cerrarse desde la interfaz y permanece accesible en todas las páginas.

## URLs y puertos útiles

- Frontend (dev): `http://localhost:5173/`
- Frontend (preview): `http://localhost:4173/`
- Backend (API): `http://localhost:8000/`
- Salud API: `http://localhost:8000/api/health`

## Solución de problemas

- Error de conexión MySQL al iniciar: verifica las credenciales del `.env` y que el servidor MySQL esté activo.
- Conflicto de puertos: cambia `PORT` en `.env` o ajusta la ejecución del frontend con `--port`.
- CORS: el backend permite orígenes `localhost:5173/5174`. Si usas otro puerto, ajusta la configuración en el servidor.
