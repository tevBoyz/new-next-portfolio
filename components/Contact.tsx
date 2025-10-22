import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../utils/motion';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // This is a simulation. In a real app, you'd send this data to a backend.
        setStatus('Sending...');
        setTimeout(() => {
            alert(`Thank you, ${formData.name}! Your message has been "sent".`);
            setStatus('Sent!');
            setFormData({ name: '', email: '', message: '' });
        }, 1000);
    };

    return (
        <section id="contact" className="py-20">
            <div className="container mx-auto max-w-2xl">
                <motion.h2 
                    className="text-4xl font-bold text-center mb-12"
                     initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="bg-gradient-to-r from-accent-cyan to-accent-magenta text-transparent bg-clip-text">Contact Me</span>
                </motion.h2>
                <motion.form 
                    onSubmit={handleSubmit} 
                    className="bg-secondary-dark p-8 rounded-lg border border-gray-700 space-y-6"
                    variants={fadeIn('up', 'tween', 0.2, 0.5)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="block w-full bg-gray-800 border-gray-600 rounded-md shadow-sm focus:ring-accent-cyan focus:border-accent-cyan sm:text-sm p-3"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="block w-full bg-gray-800 border-gray-600 rounded-md shadow-sm focus:ring-accent-cyan focus:border-accent-cyan sm:text-sm p-3"
                        />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                        <textarea
                            name="message"
                            id="message"
                            rows={4}
                            required
                            value={formData.message}
                            onChange={handleChange}
                            className="block w-full bg-gray-800 border-gray-600 rounded-md shadow-sm focus:ring-accent-cyan focus:border-accent-cyan sm:text-sm p-3"
                        ></textarea>
                    </div>
                    <div className="text-center">
                        <button
                            type="submit"
                            className="w-full px-8 py-3 bg-transparent border-2 border-accent-cyan text-accent-cyan font-semibold rounded-lg shadow-lg shadow-accent-cyan/20 hover:bg-accent-cyan hover:text-primary-dark transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={status === 'Sending...'}
                        >
                            {status === 'Sending...' ? 'Sending...' : 'Send Message'}
                        </button>
                    </div>
                </motion.form>
            </div>
        </section>
    );
};

export default Contact;