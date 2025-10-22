import React from 'react';
import { GitHubIcon } from './icons/GitHubIcon';
import { LinkedInIcon } from './icons/LinkedInIcon';

const Footer: React.FC = () => {
    return (
        <footer className="bg-secondary-dark/50 border-t border-gray-700/50">
            <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-400">
                <div className="flex justify-center space-x-6 mb-4">
                    <a href="#" className="hover:text-accent-cyan transition-colors">
                        <GitHubIcon className="w-6 h-6" />
                    </a>
                    <a href="#" className="hover:text-accent-cyan transition-colors">
                        <LinkedInIcon className="w-6 h-6" />
                    </a>
                </div>
                <p>&copy; {new Date().getFullYear()} Dawit Tefera. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;