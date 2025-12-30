import { Project } from '../types';

/*
-- Supabase SQL to create the 'projects' table
CREATE TABLE projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  long_description text NOT NULL,
  thumbnail_url text NOT NULL,
  category text NOT NULL,
  images text[] NOT NULL
);
*/

let mockProjects: Project[] = [
  {
    id: 'cosmic-odyssey',
    created_at: '2023-10-26T10:00:00Z',
    title: 'Cosmic Odyssey',
    description: 'A journey through surreal galaxies and vibrant nebulas.',
    long_description: 'Cosmic Odyssey is a 3D animated short film that explores the vastness of space through the eyes of a lone astronaut. We used procedural generation to create unique star systems and celestial bodies, pushing the boundaries of what\'s possible in animated space exploration.',
    thumbnail_url: 'https://picsum.photos/seed/cosmic/800/600',
    category: '3D Animation',
    images: ['https://picsum.photos/seed/cosmic1/1200/800', 'https://picsum.photos/seed/cosmic2/1200/800', 'https://picsum.photos/seed/cosmic3/1200/800'],
  },
  {
    id: 'forest-spirit',
    created_at: '2023-09-15T14:30:00Z',
    title: 'The Forest Spirit',
    description: 'A heartwarming tale of friendship in an enchanted forest.',
    long_description: 'This 2D animated feature tells the story of a young girl who befriends a gentle spirit of the forest. The art style is inspired by traditional watercolor paintings, giving it a soft and timeless feel. The project involved extensive character design and hand-drawn animation frames.',
    thumbnail_url: 'https://picsum.photos/seed/forest/800/600',
    category: '2D Animation',
    images: ['https://picsum.photos/seed/forest1/1200/800', 'https://picsum.photos/seed/forest2/1200/800'],
  },
  {
    id: 'mech-city-rumble',
    created_at: '2023-11-01T18:00:00Z',
    title: 'Mech City Rumble',
    description: 'High-octane action with giant robots in a futuristic city.',
    long_description: 'Mech City Rumble is a fast-paced 3D animation created for a video game trailer. We focused on dynamic camera work, explosive visual effects, and detailed hard-surface modeling to bring the mechanical titans to life.',
    thumbnail_url: 'https://picsum.photos/seed/mech/800/600',
    category: '3D Animation',
    images: ['https://picsum.photos/seed/mech1/1200/800', 'https://picsum.photos/seed/mech2/1200/800', 'https://picsum.photos/seed/mech3/1200/800', 'https://picsum.photos/seed/mech4/1200/800'],
  },
    {
    id: 'quantum-leap',
    created_at: '2023-11-15T10:00:00Z',
    title: 'QuantumLeap Explainer',
    description: 'Simplifying complex tech through engaging motion graphics.',
    long_description: 'For the tech startup QuantumLeap, we created a series of explainer videos to break down their complex quantum computing concepts. The project relied heavily on abstract data visualization and clean, modern motion graphics to make the subject matter accessible and exciting.',
    thumbnail_url: 'https://picsum.photos/seed/quantum/800/600',
    category: 'Motion Graphics',
    images: ['https://picsum.photos/seed/quantum1/1200/800', 'https://picsum.photos/seed/quantum2/1200/800'],
  },
  {
    id: 'dream-weavers',
    created_at: '2023-08-20T11:00:00Z',
    title: 'Dream Weavers',
    description: 'A whimsical story about creatures who craft our dreams.',
    long_description: 'An imaginative 2D animated series pilot, Dream Weavers introduces a world of fantasy creatures who work behind the scenes of our sleep. The style is colorful, playful, and aimed at a family audience.',
    thumbnail_url: 'https://picsum.photos/seed/dream/800/600',
    category: 'Storyboarding',
    images: ['https://picsum.photos/seed/dream1/1200/800', 'https://picsum.photos/seed/dream2/1200/800'],
  },
    {
    id: 'neon-noir',
    created_at: '2023-07-10T12:00:00Z',
    title: 'Neon Noir',
    description: 'A stylish detective story set in a cyberpunk metropolis.',
    long_description: 'Neon Noir is a motion graphics project that combines 2D character animation with 3D environments. We aimed for a high-contrast, atmospheric look inspired by classic film noir and modern cyberpunk aesthetics.',
    thumbnail_url: 'https://picsum.photos/seed/noir/800/600',
    category: 'Motion Graphics',
    images: ['https://picsum.photos/seed/noir1/1200/800', 'https://picsum.photos/seed/noir2/1200/800'],
  },
  {
    id: 'the-bakers-dozen',
    created_at: '2023-12-01T09:00:00Z',
    title: 'The Baker\'s Dozen',
    description: 'A charming animated short about a magical bakery.',
    long_description: 'This heartwarming 2D short tells the tale of a baker whose pastries come to life at night. We used a soft, painterly style with expressive character animation to create a cozy and magical atmosphere. The entire project was animated frame-by-frame in a traditional style.',
    thumbnail_url: 'https://picsum.photos/seed/baker/800/600',
    category: '2D Animation',
    images: ['https://picsum.photos/seed/baker1/1200/800', 'https://picsum.photos/seed/baker2/1200/800', 'https://picsum.photos/seed/baker3/1200/800'],
  },
  {
    id: 'elemental-guardians',
    created_at: '2023-06-05T09:00:00Z',
    title: 'Elemental Guardians',
    description: 'Character concepts for a fantasy world.',
    long_description: 'This project involved creating a full lineup of character designs for a proposed animated series, "Elemental Guardians." Each character\'s design reflects their elemental power—fire, water, earth, and air.',
    thumbnail_url: 'https://picsum.photos/seed/elemental/800/600',
    category: 'Character Design',
    images: ['https://picsum.photos/seed/elemental1/1200/800'],
  },
  {
    id: 'chronos-watch',
    created_at: '2024-01-15T11:00:00Z',
    title: 'Chronos Watch Commercial',
    description: 'A sleek 3D product animation for a luxury timepiece.',
    long_description: 'This project involved creating a hyper-realistic 3D model of the Chronos watch and animating it to showcase its intricate details and craftsmanship. We used advanced lighting and texturing techniques to achieve a photorealistic look, highlighting the premium materials of the product.',
    thumbnail_url: 'https://picsum.photos/seed/watch/800/600',
    category: '3D Animation',
    images: ['https://picsum.photos/seed/watch1/1200/800', 'https://picsum.photos/seed/watch2/1200/800'],
  },
  {
    id: 'wanderlust-title-sequence',
    created_at: '2024-02-01T16:30:00Z',
    title: 'Wanderlust: Title Sequence',
    description: 'An adventurous motion graphics title sequence for a travel show.',
    long_description: 'We created a dynamic title sequence for the travel documentary series "Wanderlust." The sequence blends live-action footage with animated maps, kinetic typography, and illustrated elements to capture the spirit of adventure and exploration.',
    thumbnail_url: 'https://picsum.photos/seed/wanderlust/800/600',
    category: 'Motion Graphics',
    images: ['https://picsum.photos/seed/wanderlust1/1200/800', 'https://picsum.photos/seed/wanderlust2/1200/800', 'https://picsum.photos/seed/wanderlust3/1200/800'],
  }
];

// Simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getProjects = async (): Promise<Project[]> => {
  await delay(200);
  return [...mockProjects].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
};

export const getProjectById = async (id: string): Promise<Project | undefined> => {
  await delay(200);
  return mockProjects.find(p => p.id === id);
};

export const getFeaturedProjects = async (): Promise<Project[]> => {
    await delay(200);
    const sortedProjects = [...mockProjects].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    return sortedProjects.slice(0, 3);
};

export const addProject = async (projectData: Omit<Project, 'id' | 'created_at'>): Promise<Project> => {
    await delay(300);
    const newProject: Project = {
        ...projectData,
        id: `new-project-${Date.now()}`,
        created_at: new Date().toISOString(),
    };
    mockProjects.unshift(newProject);
    return newProject;
};

export const updateProject = async (projectData: Project): Promise<Project> => {
    await delay(300);
    const index = mockProjects.findIndex(p => p.id === projectData.id);
    if (index !== -1) {
        mockProjects[index] = projectData;
        return projectData;
    }
    throw new Error("Project not found");
};

export const deleteProject = async (id: string): Promise<void> => {
    await delay(300);
    mockProjects = mockProjects.filter(p => p.id !== id);
};