import { Comment } from '../types';
import { getProjectById } from './portfolioService';

let mockComments: Comment[] = [
    {
        id: 'comment-1',
        project_id: 'cosmic-odyssey',
        project_title: 'Cosmic Odyssey',
        author: 'Jane Doe',
        content: 'Absolutely stunning visuals! The sense of scale is incredible.',
        created_at: '2023-10-27T11:00:00Z',
    },
    {
        id: 'comment-2',
        project_id: 'cosmic-odyssey',
        project_title: 'Cosmic Odyssey',
        author: 'John Smith',
        content: 'Loved the sound design. It really added to the atmosphere.',
        created_at: '2023-10-27T12:30:00Z',
    },
    {
        id: 'comment-3',
        project_id: 'forest-spirit',
        project_title: 'The Forest Spirit',
        author: 'Emily White',
        content: 'Such a touching story. The watercolor style is beautiful.',
        created_at: '2023-09-16T10:00:00Z',
    },
    {
        id: 'comment-10',
        project_id: 'mech-city-rumble',
        project_title: 'Mech City Rumble',
        author: 'GamerX',
        content: 'This trailer is pure hype! The action is incredible. I wish the game looked this good!',
        created_at: '2023-11-02T10:00:00Z',
    },
    {
        id: 'comment-5',
        project_id: 'quantum-leap',
        project_title: 'QuantumLeap Explainer',
        author: 'TechReviewer',
        content: 'Finally, someone made quantum computing understandable! Brilliant motion graphics.',
        created_at: '2023-11-16T15:00:00Z',
    },
    {
        id: 'comment-6',
        project_id: 'the-bakers-dozen',
        project_title: 'The Baker\'s Dozen',
        author: 'AnimationFan',
        content: 'So charming and sweet! The character animation on the little croissant was my favorite part. More please!',
        created_at: '2023-12-02T18:45:00Z',
    },
    {
        id: 'comment-7',
        project_id: 'neon-noir',
        project_title: 'Neon Noir',
        author: 'CyberpunkGeek',
        content: 'The atmosphere in this is just perfect. Captures that Blade Runner vibe perfectly. Great work.',
        created_at: '2023-07-11T14:20:00Z',
    },
    {
        id: 'comment-8',
        project_id: 'chronos-watch',
        project_title: 'Chronos Watch Commercial',
        author: 'HorologyFan',
        content: 'The level of detail is insane. It looks like a real photograph! Amazing work on the lighting and materials.',
        created_at: '2024-01-16T09:25:00Z',
    },
    {
        id: 'comment-9',
        project_id: 'wanderlust-title-sequence',
        project_title: 'Wanderlust: Title Sequence',
        author: 'Sarah L.',
        content: 'This title sequence gets me so hyped for the show! Love the combination of graphics and footage.',
        created_at: '2024-02-02T11:10:00Z',
    },
    {
        id: 'comment-4',
        project_id: null,
        project_title: 'Contact Message',
        author: 'A Potential Client',
        email: 'client@example.com',
        content: 'Hello! I am very interested in your 3D animation services for a new product launch. Could we schedule a call?',
        created_at: '2023-11-05T09:15:00Z',
    }
];

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getComments = async (): Promise<Comment[]> => {
    await delay(100);
    return [...mockComments];
};

export const getCommentsByProjectId = async (projectId: string): Promise<Comment[]> => {
    await delay(100);
    return mockComments.filter(c => c.project_id === projectId);
};

// This function is for project-specific comments
export const addComment = async (commentData: { project_id: string; author: string; content: string; }): Promise<Comment> => {
    await delay(200);
    const project = await getProjectById(commentData.project_id);
    if (!project) {
        throw new Error("Project not found for comment");
    }
    const newComment: Comment = {
        ...commentData,
        id: `comment-${Date.now()}`,
        created_at: new Date().toISOString(),
        project_title: project.title,
    };
    mockComments.push(newComment);
    return newComment;
};

// This function is for general contact form messages
export const addContactMessage = async (data: { author: string; email: string; content: string }): Promise<Comment> => {
    await delay(200);
    const newContactMessage: Comment = {
        id: `comment-${Date.now()}`,
        project_id: null,
        project_title: 'Contact Message',
        author: data.author,
        email: data.email,
        content: data.content,
        created_at: new Date().toISOString(),
    };
    mockComments.push(newContactMessage);
    return newContactMessage;
};


export const deleteComment = async (id: string): Promise<void> => {
    await delay(200);
    mockComments = mockComments.filter(c => c.id !== id);
};