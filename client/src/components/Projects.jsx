import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Projects = () => {
    // ... portfolios data ...
    const portfolios = [
        {
            id: 1,
            title: 'AI-Chatbot',
            description: 'An AI-powered chatbot application with natural language processing capabilities.',
            tech: 'html, css, js, express',
            github: 'https://github.com/Aradhya-Bhardwaj/AI-Chatbot',
            demo: 'https://demo.com',
        },
        {
            id: 2,
            title: 'Task Management App',
            description: 'A productivity tool to manage tasks with drag-and-drop features.',
            tech: 'React, Firebase, Tailwind',
            github: 'https://github.com',
            demo: 'https://demo.com',
        },
        {
            id: 3,
            title: 'Weather Dashboard',
            description: 'Real-time weather forecasting app using OpenWeather API.',
            tech: 'React, API, CSS',
            github: 'https://github.com',
            demo: 'https://demo.com',
        },
        {
            id: 4,
            title: 'Chat Application',
            description: 'Real-time chat app using Socket.io.',
            tech: 'Node.js, Socket.io, React',
            github: 'https://github.com',
            demo: 'https://demo.com',
        },
    ];

    return (
        <div
            name="projects"
            className="w-full text-white md:min-h-screen pt-20"
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full"
            >
                <div className="pb-8">
                    <p className="text-4xl font-bold inline border-b-4 border-gray-500">
                        Projects
                    </p>
                    <p className="py-6">Check out some of my work right here</p>
                </div>

                <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-12 px-12 sm:px-0">
                    {portfolios.map(({ id, title, description, tech, github, demo }) => (
                        <div key={id} className="glass-card rounded-xl duration-300 hover:scale-[1.02] p-6 flex flex-col justify-between group relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                            <div>
                                <h3 className="text-2xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                    {title}
                                </h3>
                                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                                    {description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {tech.split(',').map((item, index) => (
                                        <span key={index} className="px-3 py-1 text-xs font-medium text-cyan-300 bg-cyan-900/30 rounded-full border border-cyan-500/30">
                                            {item.trim()}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center gap-4 mt-auto">
                                <a
                                    href={github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex-1 px-4 py-2 flex items-center justify-center gap-2 text-sm font-semibold text-white bg-gradient-to-r from-gray-700 to-gray-900 rounded-lg hover:from-gray-600 hover:to-gray-800 transition-all duration-300 border border-gray-600 group/btn"
                                >
                                    <FaGithub size={18} className="group-hover/btn:scale-110 transition-transform" /> Code
                                </a>
                                <a
                                    href={demo}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex-1 px-4 py-2 flex items-center justify-center gap-2 text-sm font-semibold text-white bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/20 group/btn"
                                >
                                    <FaExternalLinkAlt size={16} className="group-hover/btn:scale-110 transition-transform" /> Demo
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default Projects;
