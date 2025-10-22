import React from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '../data/skills';
import { Skill } from '../types';
import { staggerContainer, fadeIn } from '../utils/motion';

const SkillCard: React.FC<{ skill: Skill }> = ({ skill }) => (
    <motion.div 
        variants={fadeIn('up', 'spring', 0, 0.75)}
        className="bg-secondary-dark p-6 rounded-lg flex flex-col items-center justify-center text-center border border-gray-800 hover:border-accent-cyan/50 transition-all duration-300 transform hover:scale-105"
    >
        <skill.Icon className="w-12 h-12 mb-4 text-accent-cyan" />
        <h3 className="font-semibold text-white">{skill.name}</h3>
    </motion.div>
);

const Skills: React.FC = () => {
    return (
        <section id="skills" className="py-20">
            <div className="container mx-auto">
                <motion.h2 
                    className="text-4xl font-bold text-center mb-12"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="bg-gradient-to-r from-accent-cyan to-accent-magenta text-transparent bg-clip-text">Skills & Technologies</span>
                </motion.h2>
                <motion.div 
                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
                    variants={staggerContainer(0.05, 0.1)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {skillsData.map((skill, index) => (
                        <SkillCard key={index} skill={skill} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;