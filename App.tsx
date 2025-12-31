// =============================================================================
// App.tsx - Componente Principal de la Aplicación
// =============================================================================
// Descripción: Configura el enrutamiento y la estructura principal de la app.
// Utiliza React Router con HashRouter para navegación y Framer Motion para
// transiciones animadas entre páginas.
// 
// Rutas principales:
// - /           : Página de inicio
// - /portfolio  : Galería de proyectos
// - /portfolio/:id : Detalle de proyecto
// - /about      : Sobre nosotros
// - /contact    : Formulario de contacto
// - /login      : Iniciar sesión
// - /admin      : Panel de administración (protegido)
// =============================================================================

import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion'; // Para animaciones de transición

// Componentes de layout y páginas
import Layout from './components/Layout';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import ProjectDetail from './pages/ProjectDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Admin from './pages/Admin';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

/**
 * Componente de rutas con animaciones
 * Utiliza AnimatePresence para animar transiciones entre páginas
 */
const AppRoutes: React.FC = () => {
  const location = useLocation(); // Hook para obtener la ubicación actual

  return (
    // mode="wait" espera a que termine la animación de salida antes de montar la nueva página
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Rutas públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:id" element={<ProjectDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />

        {/* Ruta protegida - Solo accesible para usuarios autenticados */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

/**
 * Componente principal de la aplicación
 * Envuelve todo con los providers necesarios (Auth) y el Router
 */
const App: React.FC = () => {
  return (
    // AuthProvider proporciona el contexto de autenticación a toda la app
    <AuthProvider>
      {/* HashRouter usa URLs con # para compatibilidad con hosting estático */}
      <HashRouter>
        <Layout>
          <AppRoutes />
        </Layout>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;
