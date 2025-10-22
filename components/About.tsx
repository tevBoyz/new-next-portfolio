import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeIn, slideIn } from '../utils/motion';

const About: React.FC = () => {
    return (
        <motion.section 
            id="about" 
            className="py-20"
            variants={staggerContainer(0.2, 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
        >
            <div className="container mx-auto">
                <motion.h2 variants={fadeIn('down', 'tween', 0.2, 0.5)} className="text-4xl font-bold text-center mb-12">
                    <span className="bg-gradient-to-r from-accent-cyan to-accent-magenta text-transparent bg-clip-text">About Me</span>
                </motion.h2>
                <div className="grid md:grid-cols-5 gap-10 items-center">
                    <motion.div variants={slideIn('left', 'tween', 0.3, 0.6)} className="md:col-span-2">
                        <div className="p-1 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-magenta animate-pulse-glow">
                           <img 
                                src="https://picsum.photos/400/400" 
                                alt="Dawit Tefera" 
                                className="rounded-lg w-full h-auto"
                            />
                        </div>
                    </motion.div>
                    <motion.div variants={slideIn('right', 'tween', 0.3, 0.6)} className="md:col-span-3 text-lg text-gray-400 space-y-4">
                        <p>
                            Hello! I'm a passionate Senior Frontend Engineer with over 8 years of experience specializing in React and the modern web ecosystem. My journey in web development is driven by a fascination with creating seamless, intuitive, and visually stunning user interfaces.
                        </p>
                        <p>
                            I thrive on solving complex problems and turning abstract ideas into tangible, high-performance applications. With a deep expertise in Gemini API integration, I am at the forefront of building next-generation AI-powered web experiences.
                        </p>
                        <p>
                            When I'm not coding, I enjoy exploring the latest in sci-fi, contributing to open-source projects, and experimenting with generative art. I'm always eager to learn and push the boundaries of what's possible on the web.
                        </p>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
};

export default About;