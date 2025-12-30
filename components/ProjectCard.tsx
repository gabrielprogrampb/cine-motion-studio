import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="rounded-lg overflow-hidden group"
    >
      <Link to={`/portfolio/${project.id}`} className="block">
        <div className="relative">
            <img 
                src={project.thumbnail_url} 
                alt={project.title} 
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-4 w-full">
                <span className="inline-block bg-amber-400 text-black text-xs font-semibold px-2 py-1 rounded-full mb-2">
                    {project.category}
                </span>
                <h3 className="text-xl font-bold text-white truncate">{project.title}</h3>
                <p className="text-sm text-gray-200 mt-1 truncate">{project.description}</p>
            </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;