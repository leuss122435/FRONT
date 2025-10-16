# Gestor de Proyectos - Frontend

Frontend responsive para sistema de gestión de proyectos de construcción, desarrollado con React + Vite.

## 🚀 Características

- **SPA Responsive**: Diseño mobile-first con Tailwind CSS
- **Autenticación JWT**: Sistema completo de login/logout con refresh tokens
- **Tiempo Real**: Comunicación en tiempo real con Socket.IO
- **Gestión de Archivos**: Subida y visualización de evidencias y documentos
- **Dashboard Interactivo**: KPIs y métricas en tiempo real
- **Last Planner System (LPS)**: Planificación colaborativa semanal
- **Roles y Permisos**: Control de acceso basado en roles
- **Internacionalización**: Interfaz en español con soporte para i18n

## 🛠️ Stack Tecnológico

- **React 18** - Biblioteca de UI
- **Vite** - Build tool y dev server
- **React Router DOM** - Enrutamiento
- **Axios** - Cliente HTTP con interceptores
- **Socket.IO Client** - Comunicación en tiempo real
- **React Query** - Gestión de estado del servidor
- **React Hook Form** - Manejo de formularios
- **Zustand** - Gestión de estado global
- **Tailwind CSS** - Framework de estilos
- **Lucide React** - Iconografía
- **Recharts** - Gráficos y visualizaciones
- **React Dropzone** - Subida de archivos
- **React Hot Toast** - Notificaciones

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Layout.jsx      # Layout principal con sidebar y header
│   ├── Header.jsx      # Barra superior con navegación
│   ├── Sidebar.jsx     # Navegación lateral
│   ├── LoadingSpinner.jsx
│   ├── KPICard.jsx     # Tarjetas de métricas
│   ├── ProjectCard.jsx # Tarjeta de proyecto
│   ├── TaskCard.jsx    # Tarjeta de tarea
│   ├── FileUpload.jsx  # Componente de subida de archivos
│   └── ...
├── pages/              # Páginas de la aplicación
│   ├── Login.jsx       # Página de inicio de sesión
│   ├── Dashboard.jsx   # Panel principal
│   ├── Projects.jsx    # Lista de proyectos
│   ├── ProjectDetail.jsx
│   ├── Tasks.jsx       # Lista de tareas
│   ├── Documents.jsx   # Gestión de documentos
│   ├── LPS.jsx         # Last Planner System
│   ├── Reports.jsx     # Reportes y análisis
│   ├── Users.jsx       # Gestión de usuarios
│   └── Profile.jsx     # Perfil de usuario
├── context/            # Contextos de React
│   ├── AuthContext.jsx # Contexto de autenticación
│   └── SocketContext.jsx # Contexto de Socket.IO
├── services/           # Servicios y API
│   ├── api.js          # Cliente HTTP con interceptores
│   └── socket.js       # Cliente Socket.IO
├── hooks/              # Custom hooks
├── utils/              # Utilidades
├── assets/             # Recursos estáticos
└── styles/             # Estilos globales
    └── index.css       # Estilos principales con Tailwind
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js 16+ 
- npm o yarn
- Backend API funcionando en puerto 3000

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd project-management-frontend
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   # o
   yarn install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env.local
   ```
   
   Editar `.env.local`:
   ```env
   VITE_API_URL=http://localhost:3000/api
   VITE_SOCKET_URL=http://localhost:3000
   ```

4. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   # o
   yarn dev
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:3001
   ```

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Servidor de desarrollo en puerto 3001

# Construcción
npm run build        # Build para producción
npm run preview      # Preview del build

# Linting
npm run lint         # Ejecutar ESLint
```

## 🔌 Integración con Backend

### Endpoints de API

El frontend consume los siguientes endpoints del backend:

#### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/refresh` - Renovar token
- `POST /api/auth/logout` - Cerrar sesión
- `GET /api/users/me` - Obtener perfil

#### Proyectos
- `GET /api/projects` - Listar proyectos
- `POST /api/projects` - Crear proyecto
- `GET /api/projects/:id` - Obtener proyecto
- `PUT /api/projects/:id` - Actualizar proyecto

#### Tareas
- `GET /api/projects/:projectId/tasks` - Listar tareas
- `POST /api/projects/:projectId/tasks` - Crear tarea
- `PUT /api/tasks/:id` - Actualizar tarea
- `PATCH /api/tasks/:id/status` - Cambiar estado

#### Archivos
- `POST /api/uploads` - Subir archivo
- `GET /api/uploads/:id` - Descargar archivo

#### LPS
- `GET /api/lps/weeks/:weekId` - Obtener semana LPS
- `POST /api/lps/weeks/:weekId/commitments` - Crear compromiso

#### Reportes
- `GET /api/reports/overview` - Dashboard general
- `GET /api/reports/project/:id` - Reporte de proyecto

### WebSockets

El frontend se conecta al backend via Socket.IO para recibir actualizaciones en tiempo real:

- `task-updated` - Actualización de tarea
- `project-updated` - Actualización de proyecto
- `lps-updated` - Actualización LPS
- `notification` - Nueva notificación

## 👥 Roles y Permisos

### Roles Disponibles

- **Admin**: Acceso completo al sistema
- **Gerente**: Gestión de proyectos y equipos
- **Ingeniero**: Gestión de tareas y documentación
- **Operario**: Visualización y actualización de tareas asignadas

### Permisos por Rol

| Funcionalidad | Admin | Gerente | Ingeniero | Operario |
|---------------|-------|---------|-----------|----------|
| Ver Dashboard | ✅ | ✅ | ✅ | ✅ |
| Gestionar Proyectos | ✅ | ✅ | ✅ | ❌ |
| Gestionar Tareas | ✅ | ✅ | ✅ | ✅ |
| Subir Documentos | ✅ | ✅ | ✅ | ✅ |
| Gestionar LPS | ✅ | ✅ | ❌ | ❌ |
| Ver Reportes | ✅ | ✅ | ✅ | ❌ |
| Gestionar Usuarios | ✅ | ❌ | ❌ | ❌ |

## 📱 Diseño Responsive

El frontend está diseñado con enfoque mobile-first:

- **Mobile (< 640px)**: Navegación colapsable, tarjetas apiladas
- **Tablet (640px - 1024px)**: Sidebar colapsable, grid de 2 columnas
- **Desktop (> 1024px)**: Sidebar fijo, grid de 3-4 columnas

## 🎨 Sistema de Diseño

### Colores
- **Primary**: Azul (#3b82f6)
- **Secondary**: Gris (#64748b)
- **Success**: Verde (#10b981)
- **Warning**: Amarillo (#f59e0b)
- **Error**: Rojo (#ef4444)

### Tipografía
- **Font Family**: Inter
- **Sizes**: text-xs, text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl

### Componentes
- Botones: `btn`, `btn-primary`, `btn-secondary`, `btn-outline`
- Inputs: `input`
- Cards: `card`, `card-header`, `card-content`, `card-footer`

## 🔒 Seguridad

- **JWT Tokens**: Autenticación con access y refresh tokens
- **Interceptores**: Renovación automática de tokens
- **Rutas Protegidas**: Verificación de autenticación y permisos
- **Sanitización**: Validación de inputs con React Hook Form
- **HTTPS**: Configuración para producción

## 🚀 Despliegue

### Build para Producción

```bash
npm run build
```

Los archivos se generan en la carpeta `dist/`.

### Variables de Entorno de Producción

```env
VITE_API_URL=https://api.tudominio.com/api
VITE_SOCKET_URL=https://api.tudominio.com
```

### Servidor Web

Configurar un servidor web (Nginx, Apache) para servir los archivos estáticos de la carpeta `dist/`.

## 🤝 Contribución

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Para soporte técnico o preguntas, contactar al equipo de desarrollo.

---

**Desarrollado con ❤️ para la gestión eficiente de proyectos de construcción**