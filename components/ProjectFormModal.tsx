import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types';
import { addProject, updateProject } from '../lib/portfolioService';
import { X, Plus } from 'lucide-react';

interface ProjectFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    project: Project | null;
}

type ProjectFormData = Omit<Project, 'id' | 'created_at'>;

const defaultProjectState: ProjectFormData = {
    title: '',
    description: '',
    long_description: '',
    thumbnail_url: '',
    category: '',
    images: [],
};

const ProjectFormModal: React.FC<ProjectFormModalProps> = ({ isOpen, onClose, onSuccess, project }) => {
    const [formData, setFormData] = useState<ProjectFormData>(defaultProjectState);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [newImageUrl, setNewImageUrl] = useState('');

    useEffect(() => {
        if (isOpen) {
            if (project) {
                setFormData({
                    title: project.title,
                    description: project.description,
                    long_description: project.long_description,
                    thumbnail_url: project.thumbnail_url,
                    category: project.category,
                    images: project.images,
                });
            } else {
                setFormData(defaultProjectState);
            }
            setNewImageUrl(''); // Reset on open
        }
    }, [project, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileRead = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    };

    const handleThumbnailChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            try {
                const dataUrl = await handleFileRead(file);
                setFormData(prev => ({ ...prev, thumbnail_url: dataUrl }));
            } catch (error) {
                console.error("Failed to read thumbnail file", error);
                alert("Failed to read thumbnail file.");
            }
        }
    };

    const handleImagesChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            try {
                const dataUrls = await Promise.all(files.map(handleFileRead));
                setFormData(prev => ({ ...prev, images: [...prev.images, ...dataUrls] }));
            } catch (error) {
                 console.error("Failed to read image files", error);
                alert("Failed to read one or more image files.");
            }
        }
    };
    
    const handleAddImageUrl = () => {
        const url = newImageUrl.trim();
        if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
            setFormData(prev => ({ ...prev, images: [...prev.images, url] }));
            setNewImageUrl('');
        } else {
            alert('Please enter a valid image URL (starting with http:// or https://).');
        }
    };

    const handleRemoveImage = (indexToRemove: number) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.filter((_, index) => index !== indexToRemove)
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!formData.thumbnail_url) {
            alert("Please provide a thumbnail image by URL or upload.");
            return;
        }
        if (formData.images.length === 0) {
            alert("Please add at least one project image by URL or upload.");
            return;
        }
        
        setIsSubmitting(true);
        const submissionData = { ...formData };

        try {
            if (project) {
                await updateProject({ ...submissionData, id: project.id, created_at: project.created_at });
            } else {
                await addProject(submissionData);
            }
            onSuccess();
        } catch (error) {
            console.error("Failed to save project", error);
            alert("Failed to save project. See console for details.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-gray-900 rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col"
                    >
                        <div className="flex justify-between items-center p-4 border-b border-gray-700">
                            <h2 className="text-xl font-bold text-white">{project ? 'Edit Project' : 'Add New Project'}</h2>
                            <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={24} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
                            <InputField name="title" label="Title" value={formData.title} onChange={handleChange} required />
                            <InputField name="category" label="Category" value={formData.category} onChange={handleChange} required />
                            <TextAreaField name="description" label="Short Description" value={formData.description} onChange={handleChange} required />
                            <TextAreaField name="long_description" label="Long Description" value={formData.long_description} onChange={handleChange} rows={4} required />
                            
                            {/* Thumbnail Section */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Thumbnail</label>
                                {formData.thumbnail_url && <img src={formData.thumbnail_url} alt="Thumbnail preview" className="w-32 h-32 object-cover rounded-md mb-2 border-2 border-gray-700" />}
                                <InputField name="thumbnail_url" label="Thumbnail URL" type="url" placeholder="Paste image URL" value={formData.thumbnail_url} onChange={handleChange} />
                                <p className="text-center text-xs text-gray-500 my-2">OR</p>
                                <input type="file" id="thumbnail" accept="image/*" onChange={handleThumbnailChange} className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-amber-400 file:text-black hover:file:bg-amber-300 cursor-pointer" />
                            </div>

                            {/* Images Section */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Project Images</label>
                                <div className="flex flex-wrap gap-2 mb-2 min-h-[6rem] p-2 border-2 border-dashed border-gray-700 rounded-md">
                                    {formData.images.map((img, index) => (
                                        <div key={index} className="relative">
                                            <img src={img} alt={`Preview ${index + 1}`} className="w-24 h-24 object-cover rounded-md" />
                                            <button type="button" onClick={() => handleRemoveImage(index)} className="absolute top-0 right-0 bg-red-600 text-white rounded-full p-0.5 leading-none transform translate-x-1/2 -translate-y-1/2 hover:bg-red-500">
                                                <X size={14} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex gap-2 my-2">
                                    <input 
                                        type="url"
                                        placeholder="Paste image URL to add"
                                        value={newImageUrl}
                                        onChange={(e) => setNewImageUrl(e.target.value)}
                                        className="w-full bg-gray-800 border-gray-700 rounded-md p-2 focus:ring-amber-400 focus:border-amber-400 transition"
                                    />
                                    <button type="button" onClick={handleAddImageUrl} className="py-2 px-4 bg-gray-700 rounded-md text-white hover:bg-gray-600 transition-colors shrink-0 flex items-center gap-1">
                                        <Plus size={16} /> Add
                                    </button>
                                </div>
                                <p className="text-center text-xs text-gray-500 my-2">OR</p>
                                <input type="file" id="images" accept="image/*" multiple onChange={handleImagesChange} className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-amber-400 file:text-black hover:file:bg-amber-300 cursor-pointer" />
                            </div>
                            
                            <div className="pt-4 flex justify-end gap-4">
                                <button type="button" onClick={onClose} className="py-2 px-4 bg-gray-700 rounded-md text-white hover:bg-gray-600 transition-colors">
                                    Cancel
                                </button>
                                <button type="submit" disabled={isSubmitting} className="py-2 px-4 bg-amber-400 text-black font-bold rounded-md hover:bg-amber-300 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed">
                                    {isSubmitting ? 'Saving...' : 'Save Project'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    name: string;
}

const InputField: React.FC<InputFieldProps> = ({ name, label, ...rest }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
        <input id={name} name={name} {...rest} className="w-full bg-gray-800 border-gray-700 rounded-md p-3 focus:ring-amber-400 focus:border-amber-400 transition" />
    </div>
);

interface TextAreaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    name: string;
}

const TextAreaField: React.FC<TextAreaFieldProps> = ({ name, label, ...rest }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
        <textarea id={name} name={name} {...rest} className="w-full bg-gray-800 border-gray-700 rounded-md p-3 focus:ring-amber-400 focus:border-amber-400 transition"></textarea>
    </div>
);

export default ProjectFormModal;
