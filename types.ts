import React from 'react';

export interface Project {
  id: string;
  created_at: string;
  title: string;
  description: string;
  long_description: string;
  thumbnail_url: string;
  category: string;
  images: string[];
}

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  photoUrl: string;
}

export interface Comment {
  id: string;
  project_id: string | null;
  project_title: string | null;
  author: string;
  email?: string;
  content: string;
  created_at: string;
}