// =============================================================================
// types.ts - Definiciones de Tipos TypeScript
// =============================================================================
// Descripción: Define las interfaces y tipos utilizados en toda la aplicación.
// Esto proporciona tipado estático para proyectos, servicios, miembros del
// equipo y comentarios.
// =============================================================================

import React from 'react';

/**
 * Interfaz para proyectos del portafolio
 * Representa un trabajo de animación o producción
 */
export interface Project {
  id: string;                 // Identificador único
  created_at: string;         // Fecha de creación
  title: string;              // Título del proyecto
  description: string;        // Descripción corta
  long_description: string;   // Descripción detallada
  thumbnail_url: string;      // URL de la imagen miniatura
  category: string;           // Categoría (2D, 3D, etc.)
  images: string[];           // Galería de imágenes
}

/**
 * Interfaz para servicios ofrecidos
 * Define los tipos de trabajo que realiza el estudio
 */
export interface Service {
  icon: React.ReactNode;      // Icono representativo del servicio
  title: string;              // Nombre del servicio
  description: string;        // Descripción del servicio
}

/**
 * Interfaz para miembros del equipo
 * Información sobre el personal del estudio
 */
export interface TeamMember {
  name: string;               // Nombre del miembro
  role: string;               // Cargo o rol en el equipo
  photoUrl: string;           // URL de la foto de perfil
}

/**
 * Interfaz para comentarios de proyectos
 * Permite a los usuarios dejar feedback en los proyectos
 */
export interface Comment {
  id: string;                 // Identificador único
  project_id: string | null;  // ID del proyecto relacionado
  project_title: string | null; // Título del proyecto (para referencia)
  author: string;             // Nombre del autor del comentario
  email?: string;             // Email del autor (opcional)
  content: string;            // Contenido del comentario
  created_at: string;         // Fecha de creación
}