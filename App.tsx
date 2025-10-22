import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useTheme } from './hooks/useTheme';
import { Section } from './types';

const pageVariants = {
    initial: {
        opacity: 0,
        y: 20,
    },
    in: {
        opacity: 1,
        y: 0,
    },
    out: {
        opacity: 0,
        y: -20,
    },
};

const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.5,
};

const App: React.FC = () => {
    const [activeSection, setActiveSection] = useState<Section>('home');
    const [theme, toggleTheme] = useTheme();

    const renderSection = () => {
        switch (activeSection) {
            case 'home':
                return <Hero setActiveSection={setActiveSection} />;
            case 'about':
                return <About />;
            case 'experience':
                return <Experience />;
            case 'projects':
                return <Projects />;
            case 'skills':
                return <Skills />;
            case 'contact':
                return <Contact />;
            default:
                return <Hero setActiveSection={setActiveSection} />;
        }
    };

    return (
        <div className={`min-h-screen font-sans text-gray-800 dark:text-gray-200 bg-primary-light dark:bg-primary-dark transition-colors duration-500`}>
            <div className="absolute inset-0 h-full w-full bg-transparent bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] dark:[mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_30%,transparent_100%)]"></div>
            <div className="relative z-10">
                <Header activeSection={activeSection} setActiveSection={setActiveSection} theme={theme} toggleTheme={toggleTheme} />
                <main className="px-4 sm:px-8 md:px-16 lg:px-24 py-12">
                     <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSection}
                            initial="initial"
                            animate="in"
                            exit="out"
                            variants={pageVariants}
                            transition={pageTransition}
                        >
                            {renderSection()}
                        </motion.div>
                    </AnimatePresence>
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default App;