import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/experience';
import { Experience as ExperienceType } from '../types';
import { slideIn } from '../utils/motion';

const ExperienceCard: React.FC<{ experience: ExperienceType; isLeft: boolean }> = ({ experience, isLeft }) => (
    <motion.div 
        className={`mb-8 flex w-full items-center md:justify-between ${isLeft ? 'md:flex-row-reverse' : 'md:flex-row'}`}
        variants={slideIn(isLeft ? 'right' : 'left', 'tween', 0.3, 0.8)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
    >
        {/* Spacer for desktop view */}
        <div className="hidden md:block md:w-5/12"></div>
        
        {/* Dot on the timeline */}
        <div className="z-10 flex h-8 w-8 items-center order-1 shrink-0">
             <div className="mx-auto h-3 w-3 rounded-full bg-accent-cyan border-2 border-secondary-dark"></div>
        </div>
        
        {/* Card */}
        <div className="order-1 ml-4 w-full rounded-lg border border-gray-700 bg-secondary-dark px-6 py-4 shadow-xl transition-all duration-300 hover:border-accent-cyan md:ml-0 md:w-5/12">
            <h3 className="mb-3 text-xl font-bold text-white">{experience.role}</h3>
            <p className="text-sm font-medium leading-snug tracking-wide text-accent-cyan text-opacity-100">{experience.company} | {experience.period}</p>
            <p className="mt-3 text-sm text-gray-400">{experience.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
                {experience.technologies.map(tech => (
                    <span key={tech} className="rounded-full bg-accent-cyan/10 px-2 py-1 text-xs font-semibold text-accent-cyan">{tech}</span>
                ))}
            </div>
        </div>
    </motion.div>
);

const Experience: React.FC = () => {
    return (
        <section id="experience" className="py-20">
            <div className="container mx-auto px-4">
                <motion.h2 
                    className="text-4xl font-bold text-center mb-16"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="bg-gradient-to-r from-accent-cyan to-accent-magenta text-transparent bg-clip-text">Work Experience</span>
                </motion.h2>
                <div className="relative">
                    {/* Timeline bar */}
                    <div className="absolute top-0 h-full w-0.5 bg-gray-700 left-4 -translate-x-1/2 md:left-1/2"></div>
                    
                    {experienceData.map((exp, index) => (
                        <ExperienceCard key={index} experience={exp} isLeft={index % 2 !== 0} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;