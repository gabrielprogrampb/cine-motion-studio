import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, SquareStack, Rows3 } from 'lucide-react';

import { Project, Comment } from '../types';
import { getProjectById } from '../lib/portfolioService';
import { getCommentsByProjectId, addComment } from '../lib/commentService';
import AnimatedPage from '../components/AnimatedPage';
import ImageCarousel from '../components/ImageCarousel';

const ProjectDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);
    const [comments, setComments] = useState<Comment[]>([]);
    const [newComment, setNewComment] = useState({ author: '', content: '' });
    const [isSubmittingComment, setIsSubmittingComment] = useState(false);
    const [imageViewMode, setImageViewMode] = useState<'carousel' | 'grid'>('carousel');

    const fetchProjectAndComments = async () => {
        if (id) {
            setLoading(true);
            const projectData = await getProjectById(id);
            setProject(projectData || null);
            if (projectData) {
                const commentsData = await getCommentsByProjectId(id);
                setComments(commentsData.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
            }
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
            fetchProjectAndComments();
        }
    }, [id]);

    const handleCommentChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setNewComment({ ...newComment, [e.target.name]: e.target.value });
    };

    const handleCommentSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!id || !newComment.author || !newComment.content) return;
        setIsSubmittingComment(true);
        try {
            await addComment({
                project_id: id,
                author: newComment.author,
                content: newComment.content
            });
            setNewComment({ author: '', content: '' });
            const commentsData = await getCommentsByProjectId(id);
            setComments(commentsData.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
        } catch (error) {
            console.error("Failed to post comment", error);
            alert("Sorry, we couldn't post your comment. Please try again.");
        } finally {
            setIsSubmittingComment(false);
        }
    };


    if (loading) {
        return <div className="flex items-center justify-center h-screen text-gray-400">Loading project...</div>;
    }

    if (!project) {
        return <div className="flex items-center justify-center h-screen text-gray-400">Project not found.</div>;
    }

    return (
        <AnimatedPage>
            <div className="pt-24 md:pt-32">
                <div className="container mx-auto px-6">
                    {/* Header Section */}
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center max-w-3xl mx-auto"
                    >
                        <span className="inline-block bg-amber-400 text-black text-sm font-semibold px-3 py-1 rounded-full mb-4">
                            {project.category}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black text-white">{project.title}</h1>
                        <p className="text-lg text-gray-400 mt-4">{project.long_description}</p>
                    </motion.div>
                    
                    {/* Image Gallery */}
                    <div className="py-16">
                        <div className="flex justify-end items-center gap-4 mb-8">
                            <span className="text-sm font-medium text-gray-400">View as:</span>
                            <button
                                onClick={() => setImageViewMode('carousel')}
                                className={`p-2 rounded-md transition-colors duration-200 ${imageViewMode === 'carousel' ? 'bg-amber-400 text-black' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                                aria-label="Carousel view"
                                title="Carousel View"
                            >
                                <SquareStack size={20} />
                            </button>
                            <button
                                onClick={() => setImageViewMode('grid')}
                                className={`p-2 rounded-md transition-colors duration-200 ${imageViewMode === 'grid' ? 'bg-amber-400 text-black' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                                aria-label="Vertical list view"
                                title="List View"
                            >
                                <Rows3 size={20} />
                            </button>
                        </div>
                        
                        {imageViewMode === 'carousel' ? (
                            <ImageCarousel images={project.images} title={project.title} />
                        ) : (
                            <div className="grid grid-cols-1 gap-8">
                                {project.images.map((image, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 50 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.3 }}
                                        transition={{ duration: 0.6, delay: index * 0.1 }}
                                        className="rounded-lg overflow-hidden shadow-2xl shadow-black/30"
                                    >
                                        <img src={image} alt={`${project.title} - view ${index + 1}`} className="w-full h-auto object-cover" />
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Comments Section */}
                <div className="container mx-auto px-6 pb-16">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold mb-8">Comments ({comments.length})</h2>
                        
                        <div className="bg-gray-900/50 p-6 rounded-lg mb-12 shadow-xl">
                            <form onSubmit={handleCommentSubmit} className="space-y-4">
                                <h3 className="text-xl font-semibold text-white">Leave a Comment</h3>
                                <div>
                                    <label htmlFor="author" className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                                    <input 
                                        type="text" 
                                        name="author" 
                                        id="author" 
                                        value={newComment.author}
                                        onChange={handleCommentChange}
                                        required 
                                        className="w-full bg-gray-800 border-gray-700 rounded-md p-3 focus:ring-amber-400 focus:border-amber-400 transition" 
                                        aria-label="Your name"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="content" className="block text-sm font-medium text-gray-300 mb-1">Comment</label>
                                    <textarea 
                                        name="content" 
                                        id="content" 
                                        rows={4} 
                                        value={newComment.content}
                                        onChange={handleCommentChange}
                                        required 
                                        className="w-full bg-gray-800 border-gray-700 rounded-md p-3 focus:ring-amber-400 focus:border-amber-400 transition"
                                        aria-label="Your comment"
                                    ></textarea>
                                </div>
                                <div className="text-right">
                                    <button type="submit" disabled={isSubmittingComment} className="inline-flex items-center gap-2 bg-amber-400 text-black font-bold py-2 px-6 rounded-md hover:bg-amber-300 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed">
                                        <Send size={18} />
                                        {isSubmittingComment ? 'Posting...' : 'Post Comment'}
                                    </button>
                                </div>
                            </form>
                        </div>

                        <div className="space-y-6">
                            {comments.map(comment => (
                                <motion.div
                                    key={comment.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="bg-black/20 p-5 rounded-lg border border-gray-800"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <p className="font-bold text-amber-400">{comment.author}</p>
                                        <p className="text-xs text-gray-500 shrink-0 ml-4">{new Date(comment.created_at).toLocaleString()}</p>
                                    </div>
                                    <p className="text-gray-300 whitespace-pre-wrap break-words">{comment.content}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AnimatedPage>
    );
};

export default ProjectDetail;