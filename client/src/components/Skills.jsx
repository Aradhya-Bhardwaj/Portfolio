import React from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGithub } from 'react-icons/fa';
import { SiTailwindcss, SiExpress, SiMongodb } from 'react-icons/si';
import { motion } from 'framer-motion';

const Skills = () => {
    const techs = [
        {
            id: 1,
            src: <FaHtml5 size={50} className="mx-auto text-orange-500" />,
            title: 'HTML',
            style: 'shadow-orange-500',
        },
        {
            id: 2,
            src: <FaCss3Alt size={50} className="mx-auto text-blue-500" />,
            title: 'CSS',
            style: 'shadow-blue-500',
        },
        {
            id: 3,
            src: <FaJs size={50} className="mx-auto text-yellow-500" />,
            title: 'JavaScript',
            style: 'shadow-yellow-500',
        },
        {
            id: 4,
            src: <FaReact size={50} className="mx-auto text-blue-600" />,
            title: 'React',
            style: 'shadow-blue-600',
        },
        {
            id: 5,
            src: <SiTailwindcss size={50} className="mx-auto text-sky-400" />,
            title: 'Tailwind',
            style: 'shadow-sky-400',
        },
        {
            id: 6,
            src: <FaNodeJs size={50} className="mx-auto text-green-500" />,
            title: 'Node JS',
            style: 'shadow-green-500',
        },
        {
            id: 7,
            src: <SiExpress size={50} className="mx-auto text-white" />,
            title: 'Express',
            style: 'shadow-white',
        },
        {
            id: 8,
            src: <SiMongodb size={50} className="mx-auto text-green-400" />,
            title: 'MongoDB',
            style: 'shadow-green-400',
        },
        {
            id: 9,
            src: <FaGithub size={50} className="mx-auto text-gray-400" />,
            title: 'GitHub',
            style: 'shadow-gray-400',
        },
    ];

    return (
        <div
            name="skills"
            className="w-full min-h-screen pt-20"
        >
            <motion.div
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-screen-lg mx-auto p-4 flex flex-col justify-center w-full h-full text-white"
            >
                <div>
                    <p className="text-4xl font-bold border-b-4 border-gray-500 p-2 inline">
                        Skills
                    </p>
                    <p className="py-6">These are the technologies I've worked with</p>
                </div>

                <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-8 text-center py-8 px-12 sm:px-0">
                    {techs.map(({ id, src, title, style }) => (
                        <div
                            key={id}
                            className={`glass-card group hover:scale-105 duration-500 py-4 rounded-xl ${style} relative overflow-hidden`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative z-10">
                                <div className="w-20 mx-auto py-3 group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all duration-300">
                                    {src}
                                </div>
                                <p className="mt-4 font-semibold tracking-wide group-hover:text-cyan-400 transition-colors duration-300">
                                    {title}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default Skills;
