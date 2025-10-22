import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../types';
import { staggerContainer, fadeIn } from '../utils/motion';

interface HeroProps {
    setActiveSection: (section: Section) => void;
}

const Hero: React.FC<HeroProps> = ({ setActiveSection }) => {
    return (
        <motion.section 
            id="home" 
            className="flex items-center min-h-[calc(100vh-4rem)] px-4 py-10"
            variants={staggerContainer(0.2, 0.5)}
            initial="hidden"
            animate="show"
        >
            <div className="container mx-auto">
                <div className="grid md:grid-cols-2 gap-10 items-center">
                    <motion.div variants={fadeIn('right', 'tween', 0.3, 0.8)} className="order-last md:order-first text-center md:text-left">
                        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-accent-cyan to-accent-magenta text-transparent bg-clip-text animate-text-gradient bg-[200%_auto]">
                            Dawit Tefera
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-2">Senior Frontend React Engineer</p>
                        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto md:mx-0">
                            Crafting futuristic, user-centric web experiences with cutting-edge technology.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center md:justify-start items-center space-y-4 sm:space-y-0 sm:space-x-4">
                            <button 
                                onClick={() => setActiveSection('contact')}
                                className="w-full sm:w-auto px-8 py-3 bg-transparent border-2 border-accent-cyan text-accent-cyan font-semibold rounded-lg shadow-lg shadow-accent-cyan/20 hover:bg-accent-cyan hover:text-primary-dark transition-all duration-300 transform hover:scale-105"
                            >
                                Get In Touch
                            </button>
                            <button
                                onClick={() => setActiveSection('projects')}
                                className="w-full sm:w-auto px-8 py-3 bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700/50 dark:text-white dark:hover:bg-gray-600/50 font-semibold rounded-lg transition-colors duration-300"
                            >
                                View My Work
                            </button>
                        </div>
                    </motion.div>
                    <motion.div variants={fadeIn('left', 'tween', 0.3, 0.8)} className="flex justify-center">
                        <div className="p-1.5 rounded-full bg-gradient-to-r from-accent-cyan to-accent-magenta animate-pulse-glow">
                           <div className="p-2 bg-primary-light dark:bg-primary-dark rounded-full">
                                <img 
                                    src="https://i.pravatar.cc/400?u=dawit-tefera" 
                                    alt="Dawit Tefera" 
                                    className="rounded-full w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 object-cover"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
};

export default Hero;