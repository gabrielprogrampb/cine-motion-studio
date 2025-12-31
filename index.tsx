// =============================================================================
// index.tsx - Punto de Entrada de la Aplicación React
// =============================================================================
// Descripción: Inicializa la aplicación React y la monta en el DOM.
// =============================================================================

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Obtener el elemento root del DOM
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("No se encontró el elemento 'root' para montar la aplicación");
}

// Crear e inicializar la aplicación React
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
