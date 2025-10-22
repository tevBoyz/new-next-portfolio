import React, { useState } from 'react';
import { SunIcon } from './icons/SunIcon';
import { MoonIcon } from './icons/MoonIcon';
import { DownloadIcon } from './icons/DownloadIcon';
import { MenuIcon } from './icons/MenuIcon';
import { XIcon } from './icons/XIcon';
import { Section } from '../types';

interface HeaderProps {
    activeSection: Section;
    setActiveSection: (section: Section) => void;
    theme: string;
    toggleTheme: () => void;
}

const NavLink: React.FC<{
    section: Section;
    activeSection: Section;
    setActiveSection: (section: Section) => void;
    children: React.ReactNode;
    isMobile?: boolean;
    closeMenu?: () => void;
}> = ({ section, activeSection, setActiveSection, children, isMobile, closeMenu }) => {
    const handleClick = () => {
        setActiveSection(section);
        if (closeMenu) {
            closeMenu();
        }
    };
    
    return (
        <button
            onClick={handleClick}
            className={`transition-all duration-300 ${isMobile 
                ? 'block text-lg py-3' 
                : 'px-3 py-2 rounded-md text-sm font-medium'} ${
                activeSection === section 
                ? 'text-accent-cyan' 
                : 'text-gray-400 hover:text-white'
            } ${!isMobile ? 'hover:bg-gray-700/50' : ''}`}
        >
            {children}
        </button>
    );
}

const Header: React.FC<HeaderProps> = ({ activeSection, setActiveSection, theme, toggleTheme }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-secondary-dark/70 dark:bg-secondary-dark/70 backdrop-blur-lg border-b border-gray-700/50">
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <button onClick={() => setActiveSection('home')} className="flex-shrink-0 text-white text-xl font-bold tracking-wider">
                            <span className="text-accent-cyan">&lt;</span>DT<span className="text-accent-magenta">/&gt;</span>
                        </button>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <NavLink section="about" activeSection={activeSection} setActiveSection={setActiveSection}>About</NavLink>
                            <NavLink section="experience" activeSection={activeSection} setActiveSection={setActiveSection}>Experience</NavLink>
                            <NavLink section="projects" activeSection={activeSection} setActiveSection={setActiveSection}>Projects</NavLink>
                            <NavLink section="skills" activeSection={activeSection} setActiveSection={setActiveSection}>Skills</NavLink>
                            <NavLink section="contact" activeSection={activeSection} setActiveSection={setActiveSection}>Contact</NavLink>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button onClick={toggleTheme} className="p-2 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white">
                            {theme === 'dark' ? <SunIcon className="h-6 w-6" /> : <MoonIcon className="h-6 w-6" />}
                        </button>
                        <a 
                            href="/placeholder-cv.pdf" 
                            download="Dawit_Tefera_CV.pdf"
                            className="hidden sm:flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-accent-cyan/20 hover:bg-accent-cyan/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-accent-cyan transition-all duration-300 group"
                        >
                            <DownloadIcon className="h-5 w-5 mr-2 text-accent-cyan group-hover:animate-pulse" />
                            CV
                        </a>
                         <div className="md:hidden">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                                <span className="sr-only">Open main menu</span>
                                {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
            {/* Mobile menu */}
            <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden absolute top-16 left-0 w-full bg-secondary-dark/95 backdrop-blur-lg border-t border-gray-800`}>
                <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 flex flex-col items-center">
                    <NavLink section="about" activeSection={activeSection} setActiveSection={setActiveSection} isMobile closeMenu={() => setIsMenuOpen(false)}>About</NavLink>
                    <NavLink section="experience" activeSection={activeSection} setActiveSection={setActiveSection} isMobile closeMenu={() => setIsMenuOpen(false)}>Experience</NavLink>
                    <NavLink section="projects" activeSection={activeSection} setActiveSection={setActiveSection} isMobile closeMenu={() => setIsMenuOpen(false)}>Projects</NavLink>
                    <NavLink section="skills" activeSection={activeSection} setActiveSection={setActiveSection} isMobile closeMenu={() => setIsMenuOpen(false)}>Skills</NavLink>
                    <NavLink section="contact" activeSection={activeSection} setActiveSection={setActiveSection} isMobile closeMenu={() => setIsMenuOpen(false)}>Contact</NavLink>
                     <a 
                        href="/placeholder-cv.pdf" 
                        download="Dawit_Tefera_CV.pdf"
                        className="mt-4 flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-accent-cyan/20 hover:bg-accent-cyan/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-accent-cyan transition-all duration-300 group"
                    >
                        <DownloadIcon className="h-5 w-5 mr-2 text-accent-cyan group-hover:animate-pulse" />
                        Download CV
                    </a>
                </div>
            </div>
        </header>
    );
};

export default Header;