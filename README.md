# Tu Videojuego — Parcial 2 de Aplicaciones Híbridas

**Materia:** Aplicaciones Híbridas  
**Institución:** Escuela Da Vinci  
**Alumno:** Facundo Altuna , Francisco Olvares
**Año:** 2026  
**Tecnología:** MERN (MongoDB, Express, React y Node.js)

## 1. ¿De qué trata el proyecto?

Tu Videojuego es una aplicación web para explorar un catálogo de videojuegos y consultar fichas de jugadores. Los visitantes pueden consultar y filtrar juegos, buscar por nombre y acceder al detalle. Los usuarios registrados pueden iniciar sesión y administrar videojuegos y jugadores mediante formularios de creación, edición y eliminación. Los cambios se guardan en MongoDB.

El segundo parcial toma como punto de partida el proyecto del primer parcial e incorpora una interfaz con React, un sistema de autenticación con JWT y una separación explícita entre el backend y el frontend.

## 2. Estructura

```text
Altuna_Facundo_Parcial2_Frontend_Backend/
├── backend/
│   ├── api/
│   │   ├── controllers/      # Controladores de juegos y jugadores
│   │   └── routes/           # Rutas de autenticación y CRUD
│   ├── config/               # Conexión MongoDB
│   ├── data/                 # Catálogo inicial JSON
│   ├── middleware/           # Validación del JWT
│   ├── scripts/              # Seed inicial
│   ├── services/             # Acceso a la base de datos y reglas
│   ├── tests/                # Pruebas de validación
│   ├── utils/                # Validaciones de datos
│   ├── app.js                # Configuración API REST Express
│   ├── main.js               # Inicio de servidor y MongoDB
│   ├── .env.example          # Ejemplo de configuración
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/       # Layout, rutas protegidas
│   │   ├── context/          # Context API de autenticación
│   │   ├── pages/            # Páginas React
│   │   ├── services/         # Llamadas a /api (fetch)
│   │   ├── utils/            # Validaciones de formularios
│   │   ├── main.jsx          # Rutas React Router
│   │   └── style.css         # Estilos responsive
│   ├── index.html
│   ├── vite.config.js        # Proxy API → backend
│   ├── .env.example
│   └── package.json
└── README.md
```

El backend es una **API REST independiente**; el frontend consume sus endpoints HTTP. Durante el desarrollo se utilizan **dos terminales** y puertos distintos. El proxy de Vite dirige `/api` al backend, de manera que el código React no necesita guardar credenciales de MongoDB.

## 3. Requisitos para ejecutar

- Node.js **22 o superior** y npm.
- Conexión a internet y un clúster **MongoDB Atlas activo** (o MongoDB compatible).
- Usuario de base de datos de Atlas con permisos de lectura/escritura e IP autorizada en *Network Access*.
- Un editor como Visual Studio Code.

## 4. Configuración de variables de entorno

### Backend (obligatorio)

Dentro de `backend/`, copiar `.env.example` a un archivo nuevo llamado `.env` y completar:

```env
MONGO_URI=mongodb+srv://USUARIO:CONTRASENA@TU_CLUSTER.mongodb.net/
MONGO_DB=AH20232CP1
JWT_SECRET=COLOCAR_UN_SECRETO_ALEATORIO_DE_AL_MENOS_32_CARACTERES
PORT=3333
FRONTEND_URL=http://localhost:5173
```

- `MONGO_URI`: cadena privada de conexión de Atlas. Reemplazar usuario, contraseña y host. Si la contraseña incluye caracteres especiales, codificarla en formato URL.
- `MONGO_DB`: base de datos de trabajo. Puede reutilizarse la del primer parcial si sus colecciones son compatibles.
- `JWT_SECRET`: clave privada para firmar/verificar tokens JWT; mínimo 32 caracteres. Se puede generar con `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
- `PORT`: puerto de la API REST.
- `FRONTEND_URL`: origen permitido por CORS para React.

**No subir el `.env` real a GitHub ni incluirlo dentro del ZIP público.** El enunciado pide entregar los `.env` por separado; compartirlos únicamente por el canal privado indicado por el docente. Si una clave quedó expuesta, cambiarla.

### Frontend (opcional)

El frontend ya está configurado para consumir `/api` a través del proxy de Vite (backend en `http://localhost:3333`). Si se necesita otro puerto, copiar `frontend/.env.example` a `frontend/.env` y cambiar `API_PROXY_TARGET`.

## 5. Instalación y ejecución desde cero

Abrir **dos terminales** en VS Code.

### Terminal A — Backend

Desde la carpeta raíz:

```bash
cd backend
npm install
```

Crear `backend/.env` antes de continuar. Con Atlas activo y la IP autorizada, ejecutar **una vez** para precargar el catálogo:

```bash
npm run seed
```

Después iniciar la API REST:

```bash
npm run dev
```

- API: `http://localhost:3333`
- Estado del servidor: `http://localhost:3333/api/health`
- Catálogo JSON: `http://localhost:3333/api/videojuegos`

El comando `seed` realiza una carga incremental por nombre de juego: los juegos ya existentes no se vuelven a insertar por este script. No elimina la base de datos.

### Terminal B — Frontend

Desde la **carpeta raíz**, en una segunda terminal:

```bash
cd frontend
npm install
npm run dev
```

Abrir **http://localhost:5173** en el navegador. Mantener abiertas las dos terminales mientras se usa la aplicación.

**Nota:** Antes el proyecto se abría en `localhost:3333`. Después de separar frontend y backend, la **página** está en `localhost:5173` y el puerto **3333** sirve únicamente la API JSON.

## 6. Tecnologías utilizadas

- **Backend:** Node.js, Express, MongoDB Driver, bcryptjs, jsonwebtoken, cors.
- **Frontend:** React, React DOM, React Router, Vite, Context API, `useState`, `useEffect` y componentes funcionales.
- **Base de datos:** MongoDB Atlas (NoSQL) con colecciones `usuarios`, `videojuegos` y `jugadores`.

## 7. Recursos de la API REST

| Método | Ruta | Acción | Autenticación |
|---|---|---|---|
| GET | `/api/health` | Comprobar estado de API | No |
| POST | `/api/auth/registro` | Registrar usuario con contraseña hasheada | No |
| POST | `/api/auth/login` | Iniciar sesión y obtener JWT | No |
| GET | `/api/auth/yo` | Obtener usuario autenticado | Sí |
| GET | `/api/videojuegos` | Listar juegos (filtro género/plataforma) | No |
| GET | `/api/videojuegos/:id` | Detalle de juego | No |
| POST | `/api/videojuegos` | Crear juego | Sí |
| PUT | `/api/videojuegos/:id` | Editar juego | Sí |
| DELETE | `/api/videojuegos/:id` | Eliminar juego | Sí |
| GET | `/api/jugadores` | Listar jugadores | No |
| GET | `/api/jugadores/:id` | Detalle de jugador | No |
| POST | `/api/jugadores` | Crear jugador | Sí |
| PUT | `/api/jugadores/:id` | Editar jugador | Sí |
| DELETE | `/api/jugadores/:id` | Eliminar jugador | Sí |

Para operaciones protegidas, enviar la cabecera `Authorization: Bearer <TOKEN>`. Las contraseñas se almacenan como hash bcrypt, no en texto plano.

## 8. Funcionalidades y manejo del estado

- Páginas de catálogo, detalle, jugadores, inicio de sesión, registro y formularios de administración mediante **React Router**.
- Componentes funcionales separados, `useState` y `useEffect` para datos, formularios y carga.
- **Context API** en `src/context/AuthContext.jsx` para el usuario autenticado y el token.
- `src/services/api.js` centraliza las solicitudes HTTP, separado de los componentes de vista.
- Filtros de nombre, género y plataforma para buscar videojuegos.
- Validaciones de formularios en frontend y controles de datos en el backend.
- CRUD de videojuegos y jugadores con autorización JWT para los cambios.
- Estilos adaptables a escritorio, tablet y celular.

## 9. Pruebas recomendadas

1. Ejecutar `npm run check` en `backend/` para validar las reglas del proyecto.
2. Ejecutar `npm run build` en `frontend/` para comprobar la compilación de React.
3. Verificar `GET /api/health` y `GET /api/videojuegos` desde el navegador.
4. Registrar usuario, probar correo duplicado, login correcto e incorrecto y cerrar sesión.
5. Crear, editar y eliminar un videojuego y un jugador; actualizar la página y verificar persistencia en Atlas.
6. Intentar crear/editar sin iniciar sesión: el servidor debe rechazar la solicitud.
7. Probar validaciones con formularios vacíos o incorrectos.
8. Probar filtros, navegación y menú responsive en pantalla móvil.

## 10. Entrega

- Un ZIP con las carpetas completas `backend/`, `frontend/` y este `README.md`, incluidos ambos `package.json` y archivos `package-lock.json`.
- Excluir carpetas `node_modules/`, archivos compilados `dist/` y credenciales privadas.
- La consigna de la materia indica entregar **aparte el/los archivos `.env`**. Compartir el archivo real solo por el mecanismo privado definido por el docente.

La estructura usa un único repositorio con dos carpetas, alternativa permitida por el enunciado del Parcial 2.
