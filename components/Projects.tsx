import React from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/projects';
import { Project } from '../types';
import { GitHubIcon } from './icons/GitHubIcon';
import { staggerContainer, fadeIn } from '../utils/motion';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
    <motion.div 
        variants={fadeIn('up', 'spring', 0, 0.75)}
        className="bg-secondary-dark rounded-lg overflow-hidden group border border-gray-800 hover:border-accent-cyan/50 transition-all duration-300 transform hover:-translate-y-1"
    >
        <img className="w-full h-48 object-cover group-hover:opacity-75 transition-opacity" src={project.imageUrl} alt={project.title} />
        <div className="p-6">
            <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
            <p className="text-gray-400 text-sm mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 text-xs font-semibold text-accent-magenta bg-accent-magenta/10 rounded-full">{tag}</span>
                ))}
            </div>
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-700/50">
                {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-accent-cyan hover:underline">
                        Live Demo
                    </a>
                )}
                {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                        <GitHubIcon className="w-6 h-6" />
                    </a>
                )}
            </div>
        </div>
    </motion.div>
);

const Projects: React.FC = () => {
    return (
        <section id="projects" className="py-20">
            <div className="container mx-auto">
                 <motion.h2 
                    className="text-4xl font-bold text-center mb-12"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="bg-gradient-to-r from-accent-cyan to-accent-magenta text-transparent bg-clip-text">Projects</span>
                </motion.h2>
                <motion.div 
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                    variants={staggerContainer(0.1, 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {projectsData.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;