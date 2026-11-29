import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
    // ... existing data ...
    const education = [
        {
            id: 1,
            institution: 'University Name',
            degree: 'Bachelor of Technology in Computer Science',
            duration: '2020 - 2024',
            description: 'Focused on Data Structures, Algorithms, Web Development, and Database Management.'
        },
        {
            id: 2,
            institution: 'High School Name',
            degree: 'Higher Secondary Education',
            duration: '2018 - 2020',
            description: 'Major in Science with Mathematics and Computer Science.'
        }
    ];

    const experience = [
        {
            id: 1,
            role: 'Web Developer Intern',
            company: 'Tech Company Name',
            duration: 'June 2023 - Aug 2023',
            description: 'Worked on frontend development using React.js and Tailwind CSS. Assisted in backend API integration.'
        }
    ];

    return (
        <div
            name="experience"
            className="w-full min-h-screen text-white pt-20"
        >
            <motion.div
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full"
            >
                <div className="mb-12">
                    <p className="text-4xl font-bold border-b-4 border-cyan-500 p-2 inline text-gray-200">
                        Education & Experience
                    </p>
                    <p className="py-6 text-gray-300">My academic and professional journey</p>
                </div>

                <div className="w-full grid md:grid-cols-2 gap-10">
                    <div className="glass-card rounded-xl p-8 hover:scale-[1.02] transition-transform duration-300">
                        <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Education</h3>
                        {education.map(({ id, institution, degree, duration, description }) => (
                            <div key={id} className="mb-8 border-l-4 border-cyan-500 pl-6 relative">
                                <div className="absolute w-3 h-3 bg-cyan-500 rounded-full -left-[10px] top-1.5 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
                                <h4 className="text-xl font-bold text-gray-100">{institution}</h4>
                                <p className="text-cyan-400 font-medium">{degree}</p>
                                <p className="text-gray-500 text-sm mb-3 mt-1 font-mono">{duration}</p>
                                <p className="text-gray-300 leading-relaxed">{description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="glass-card rounded-xl p-8 hover:scale-[1.02] transition-transform duration-300">
                        <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Experience</h3>
                        {experience.map(({ id, role, company, duration, description }) => (
                            <div key={id} className="mb-8 border-l-4 border-cyan-500 pl-6 relative">
                                <div className="absolute w-3 h-3 bg-cyan-500 rounded-full -left-[10px] top-1.5 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
                                <h4 className="text-xl font-bold text-gray-100">{role}</h4>
                                <p className="text-cyan-400 font-medium">{company}</p>
                                <p className="text-gray-500 text-sm mb-3 mt-1 font-mono">{duration}</p>
                                <p className="text-gray-300 leading-relaxed">{description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Education;
