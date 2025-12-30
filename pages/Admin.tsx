import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Project, Comment } from '../types';
import { getProjects, deleteProject } from '../lib/portfolioService';
import { getComments, deleteComment } from '../lib/commentService';
import AnimatedPage from '../components/AnimatedPage';
import ProjectFormModal from '../components/ProjectFormModal';
import { Plus, Edit, Trash2, LogOut, Film, MessageSquare } from 'lucide-react';

const Admin: React.FC = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [activeTab, setActiveTab] = useState<'projects' | 'comments'>('projects');
    const { logout } = useAuth();
    const navigate = useNavigate();

    const fetchAdminData = async () => {
        setLoading(true);
        if (activeTab === 'projects') {
            const data = await getProjects();
            setProjects(data);
        } else {
            const data = await getComments();
            setComments(data.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchAdminData();
    }, [activeTab]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleAddNew = () => {
        setEditingProject(null);
        setIsModalOpen(true);
    };

    const handleEdit = (project: Project) => {
        setEditingProject(project);
        setIsModalOpen(true);
    };

    const handleDeleteProject = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            await deleteProject(id);
            await fetchAdminData();
        }
    };

    const handleDeleteComment = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this comment?')) {
            await deleteComment(id);
            await fetchAdminData();
        }
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
        setEditingProject(null);
    };

    const handleFormSuccess = () => {
        handleModalClose();
        if(activeTab !== 'projects') {
            setActiveTab('projects');
        } else {
            fetchAdminData();
        }
    };

    return (
        <AnimatedPage>
            <div className="container mx-auto px-6 py-24 md:py-32">
                <div className="pt-16 flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black text-white">Admin Panel</h1>
                        <p className="text-lg text-gray-400 mt-2">Manage portfolio content.</p>
                    </div>
                     <button onClick={handleLogout} className="flex items-center gap-2 bg-red-600 text-white font-bold py-2 px-4 rounded-md hover:bg-red-500 transition-colors">
                        <LogOut size={20} /> Logout
                    </button>
                </div>

                <div className="flex border-b border-gray-700 mb-8">
                    <TabButton
                        icon={<Film size={18} />}
                        label="Projects"
                        isActive={activeTab === 'projects'}
                        onClick={() => setActiveTab('projects')}
                    />
                    <TabButton
                        icon={<MessageSquare size={18} />}
                        label="Comments"
                        isActive={activeTab === 'comments'}
                        onClick={() => setActiveTab('comments')}
                    />
                     <div className="flex-grow border-b border-gray-700 relative">
                     {activeTab === 'projects' && (
                         <div className="absolute bottom-0 right-0">
                             <button onClick={handleAddNew} className="mb-[-1px] flex items-center gap-2 bg-amber-400 text-black font-bold py-2 px-4 rounded-t-md hover:bg-amber-300 transition-colors">
                                <Plus size={20} /> Add New Project
                            </button>
                         </div>
                     )}
                    </div>
                </div>


                {loading ? (
                    <div className="text-center py-16 text-gray-400">Loading...</div>
                ) : (
                    <>
                        {activeTab === 'projects' && (
                            <ProjectsTable projects={projects} onEdit={handleEdit} onDelete={handleDeleteProject} />
                        )}
                        {activeTab === 'comments' && (
                            <CommentsTable comments={comments} onDelete={handleDeleteComment} />
                        )}
                    </>
                )}
            </div>

            <ProjectFormModal
                isOpen={isModalOpen}
                onClose={handleModalClose}
                onSuccess={handleFormSuccess}
                project={editingProject}
            />
        </AnimatedPage>
    );
};

const TabButton: React.FC<{ icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }> = ({ icon, label, isActive, onClick }) => (
    <button
        onClick={onClick}
        aria-selected={isActive}
        role="tab"
        className={`flex items-center gap-2 py-3 px-5 font-semibold border-b-2 transition-colors ${
            isActive
                ? 'border-amber-400 text-amber-400'
                : 'border-transparent text-gray-400 hover:text-white'
        }`}
    >
        {icon}
        {label}
    </button>
);

const ProjectsTable: React.FC<{ projects: Project[], onEdit: (p: Project) => void, onDelete: (id: string) => void }> = ({ projects, onEdit, onDelete }) => (
    <div className="bg-gray-900/50 rounded-lg overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-gray-300">
                <thead className="bg-black/30 text-xs text-gray-400 uppercase">
                    <tr>
                        <th scope="col" className="px-6 py-3">Title</th>
                        <th scope="col" className="px-6 py-3 hidden md:table-cell">Category</th>
                        <th scope="col" className="px-6 py-3 hidden lg:table-cell">Description</th>
                        <th scope="col" className="px-6 py-3 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {projects.map(project => (
                        <tr key={project.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                            <td className="px-6 py-4 font-medium text-white">{project.title}</td>
                            <td className="px-6 py-4 hidden md:table-cell">{project.category}</td>
                            <td className="px-6 py-4 hidden lg:table-cell max-w-sm truncate">{project.description}</td>
                            <td className="px-6 py-4 text-right">
                                <div className="flex justify-end gap-4">
                                    <button onClick={() => onEdit(project)} className="text-blue-400 hover:text-blue-300" aria-label={`Edit ${project.title}`}><Edit size={18} /></button>
                                    <button onClick={() => onDelete(project.id)} className="text-red-500 hover:text-red-400" aria-label={`Delete ${project.title}`}><Trash2 size={18} /></button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const CommentsTable: React.FC<{ comments: Comment[], onDelete: (id: string) => void }> = ({ comments, onDelete }) => (
     <div className="bg-gray-900/50 rounded-lg overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-gray-300">
                <thead className="bg-black/30 text-xs text-gray-400 uppercase">
                    <tr>
                        <th scope="col" className="px-6 py-3">Author</th>
                        <th scope="col" className="px-6 py-3">Comment</th>
                        <th scope="col" className="px-6 py-3 hidden md:table-cell">Source / Project</th>
                        <th scope="col" className="px-6 py-3 hidden lg:table-cell">Date</th>
                        <th scope="col" className="px-6 py-3 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {comments.map(comment => (
                        <tr key={comment.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                            <td className="px-6 py-4 font-medium">
                                <div className="text-white">{comment.author}</div>
                                {comment.email && <a href={`mailto:${comment.email}`} className="text-xs text-amber-400 hover:underline">{comment.email}</a>}
                            </td>
                            <td className="px-6 py-4 max-w-sm">
                                <p className="truncate" title={comment.content}>{comment.content}</p>
                            </td>
                            <td className="px-6 py-4 hidden md:table-cell">
                                {comment.project_id ? (
                                    <a href={`#/portfolio/${comment.project_id}`} className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">
                                        {comment.project_title}
                                    </a>
                                ) : (
                                    <span className="text-gray-400 italic">{comment.project_title || 'General Message'}</span>
                                )}
                            </td>
                            <td className="px-6 py-4 hidden lg:table-cell">{new Date(comment.created_at).toLocaleDateString()}</td>
                            <td className="px-6 py-4 text-right">
                                <button onClick={() => onDelete(comment.id)} className="text-red-500 hover:text-red-400" aria-label={`Delete comment by ${comment.author}`}><Trash2 size={18} /></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);


export default Admin;