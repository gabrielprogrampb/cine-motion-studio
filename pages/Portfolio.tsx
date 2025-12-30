
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import { Project } from '../types';
import { getProjects } from '../lib/portfolioService';
import ProjectCard from '../components/ProjectCard';
import AnimatedPage from '../components/AnimatedPage';

const Portfolio: React.FC = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [activeFilter, setActiveFilter] = useState<string>('All');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            setLoading(true);
            const data = await getProjects();
            setProjects(data);
            setFilteredProjects(data);
            const uniqueCategories = ['All', ...Array.from(new Set(data.map(p => p.category)))];
            setCategories(uniqueCategories);
            setLoading(false);
        };
        fetchProjects();
    }, []);

    useEffect(() => {
        if (activeFilter === 'All') {
            setFilteredProjects(projects);
        } else {
            setFilteredProjects(projects.filter(p => p.category === activeFilter));
        }
    }, [activeFilter, projects]);

    return (
        <AnimatedPage>
            <div className="container mx-auto px-6 py-24 md:py-32">
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center pt-16">
                    <h1 className="text-4xl md:text-6xl font-black text-white">Our Work</h1>
                    <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">A collection of our passion projects and client collaborations.</p>
                </motion.div>

                <div className="flex justify-center flex-wrap gap-2 md:gap-4 my-12">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveFilter(category)}
                            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${activeFilter === category ? 'bg-amber-400 text-black' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="text-center py-16 text-gray-400">Loading projects...</div>
                ) : (
                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {filteredProjects.map(project => (
                             <ProjectCard key={project.id} project={project} />
                        ))}
                    </motion.div>
                )}
            </div>
        </AnimatedPage>
    );
};

export default Portfolio;
