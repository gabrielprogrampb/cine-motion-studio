# 🎬 Cine Motion Studio

Portafolio profesional para un estudio de animación y producción cinematográfica.

## 📋 Descripción

Cine Motion Studio es una aplicación web completa para un estudio de animación. Incluye portafolio de proyectos, información del equipo, formulario de contacto y un panel de administración para gestionar el contenido.

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático para JavaScript
- **Vite** - Herramienta de build rápida
- **React Router DOM** - Navegación SPA
- **Framer Motion** - Animaciones fluidas
- **GSAP + ScrollTrigger** - Animaciones avanzadas de scroll
- **Lucide React** - Iconos modernos
- **Tailwind CSS** - Framework de estilos

## 📁 Estructura del Proyecto

```
cine-motion-studio/
├── components/
│   ├── AnimatedPage.tsx       # Wrapper para animaciones de página
│   ├── Footer.tsx             # Pie de página
│   ├── ImageCarousel.tsx      # Carrusel de imágenes
│   ├── Layout.tsx             # Layout principal
│   ├── Navbar.tsx             # Navegación con menú móvil
│   ├── ProjectCard.tsx        # Tarjeta de proyecto
│   ├── ProjectFormModal.tsx   # Modal para crear/editar proyectos
│   └── ProtectedRoute.tsx     # HOC para rutas protegidas
├── context/
│   └── AuthContext.tsx        # Contexto de autenticación
├── lib/
│   └── portfolioService.ts    # Servicio de datos del portafolio
├── pages/
│   ├── About.tsx              # Sobre nosotros
│   ├── Admin.tsx              # Panel de administración
│   ├── Contact.tsx            # Formulario de contacto
│   ├── Home.tsx               # Página principal
│   ├── Login.tsx              # Inicio de sesión
│   ├── Portfolio.tsx          # Galería de proyectos
│   └── ProjectDetail.tsx      # Detalle de proyecto
├── App.tsx                    # Componente principal con rutas
├── index.tsx                  # Punto de entrada
├── types.ts                   # Definiciones de tipos
└── constants.tsx              # Iconos de redes sociales
```

## 🚀 Instalación y Ejecución

### Prerrequisitos

- Node.js (v18 o superior)
- npm o yarn

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd cine-motion-studio
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   - Copiar `.env.local.example` a `.env.local`
   - Configurar las claves necesarias

4. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

## ✨ Funcionalidades

- **Portafolio dinámico** - Proyectos con galería de imágenes
- **Animaciones fluidas** - Transiciones entre páginas con Framer Motion
- **Efectos de scroll** - Animaciones GSAP activadas por scroll
- **Responsive** - Diseño adaptativo con menú móvil
- **Panel de administración** - Gestión de proyectos (CRUD)
- **Autenticación** - Sistema de login para administradores
- **Formulario de contacto** - Con validación de campos

## 📦 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo |
| `npm run build` | Compila para producción |
| `npm run preview` | Previsualiza el build |

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
