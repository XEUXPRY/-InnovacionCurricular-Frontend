# Innovación Curricular — Frontend

Aplicación web desarrollada con **React + Vite** que consume la API REST del módulo de **Innovación Curricular**. Forma parte de un sistema de gestión del conocimiento universitario y está diseñada para desplegarse como una aplicación web moderna, responsive y con soporte PWA.

---

## 🧱 Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Framework base | React 19 + Vite |
| Enrutamiento | React Router v6 |
| Estilos | Tailwind CSS |
| Cliente HTTP | Axios |
| Iconografía | Lucide React |
| Gráficos | Chart.js (dashboard, entrega 4) |

> El detalle completo de decisiones de arquitectura se documenta en [`ARQUITECTURA_FRONTEND.md`](./ARQUITECTURA_FRONTEND.md).

---

## 📂 Estructura del proyecto
src/
├── components/ Componentes reutilizables (UI y layout)
│ ├── layout/ Navbar, Footer, Layout general
│ ├── ui/ Tablas, modales, botones genéricos
│ └── formularios/ Campos y formularios reutilizables
├── pages/ Pantallas completas
│ ├── corporativas/ Home, Servicios, Soporte, Contacto, Nosotros
│ ├── auth/ Login y manejo de sesión
│ └── admin/ Panel de gestión por entidad
├── services/ Llamadas a la API (axios)
├── hooks/ Custom hooks reutilizables
├── context/ Estado global (autenticación, etc.)
├── utils/ Funciones auxiliares
├── App.jsx Configuración de rutas
└── main.jsx Punto de entrada


---

## 🚀 Ejecución local

### Requisitos previos
- Node.js 20+
- npm 10+

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo
npm run dev

La aplicación estará disponible en http://localhost:5173.

La API debe estar corriendo en http://localhost:5046 para que las peticiones funcionen. Ver repositorio: InnovacionCurricular-Backend.


🗺️ Rutas principales
Ruta	Descripción
/	Página de inicio corporativa
/login	Inicio de sesión
/admin	Panel de administración
/admin/enfoques	CRUD de enfoques pedagógicos
/admin/practicas-estrategias	CRUD de prácticas y estrategias
/admin/areas-conocimiento	CRUD de áreas de conocimiento
/admin/universidades	CRUD de universidades
/admin/aspectos-normativos	CRUD de aspectos normativos
/admin/caracteristicas-innovacion	CRUD de características de innovación
/admin/aliados	CRUD de aliados
/admin/dashboard	Dashboard con reportes
🔗 Conexión con la API

Las peticiones al backend se centralizan en src/services/api.js:


import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5046/api',
  headers: { 'Content-Type': 'application/json' },
});

export default api;

Las variables de entorno se definen en archivos .env (no versionados).

📋 Estado del proyecto
✅ Completado
Estructura base del proyecto

Configuración de Vite

Conexión con la API verificada

🚧 En progreso
Primer CRUD completo (enfoques)

Layout principal (navbar + footer)

Rutas con React Router

📅 Pendiente
CRUD de las 7 tablas sin clave foránea

CRUD de las 15 tablas con clave foránea

Login con JWT y control de roles

Dashboard con consultas multitabla

Páginas corporativas

PWA y despliegue

🎯 Entregas del proyecto
Entrega	Alcance
1	CRUD de 7 tablas sin FK (API + Frontend)
2	CRUD de las 22 tablas del módulo
3	JWT, sesiones y control de acceso por roles
4	Aplicación completa + dashboard + publicación
🧑‍💻 Autor
Desarrollado como parte del proyecto académico Sistema de Gestión del Conocimiento Universitario — Módulo de Innovación Curricular.

📄 Licencia
Proyecto académico. Uso educativo.

text

---

## 📝 Paso 2: Guardar y commitear

En la terminal (dentro de la carpeta del frontend):

```powershell
git status
Verás README.md modificado. Luego:

powershell
git add README.md
git commit -m "docs: agrega README del frontend con stack, estructura y estado del proyecto"
git push origin main
📋 ¿Qué sigue después de esto?
Una vez tengas el README subido, seguimos con:

Paso 3 — Instalar Tailwind y dependencias base
powershell
npm install -D tailwindcss postcss autoprefixer
npm install react-router-dom axios lucide-react
npx tailwindcss init -p
Y configurar tailwind.config.js y src/index.css.

Paso 4 — Crear ARQUITECTURA_FRONTEND.md
Documentar las decisiones técnicas igual que hicimos con el README (buena práctica para portafolio).

Paso 5 — Configurar React Router y Layout base
Con navbar + footer en Tailwind, usando variables de entorno.

Paso 6 — Primer CRUD: Enfoques
Tabla, formulario crear/editar, modal de eliminar.
