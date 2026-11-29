import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div
            name="about"
            className="w-full h-screen text-white"
        >
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full"
            >
                <div className="pb-8">
                    <p className="text-4xl font-bold inline border-b-4 border-cyan-500 text-gray-200">
                        About
                    </p>
                </div>

                <div className="glass-card p-8 rounded-2xl mt-10 border-l-4 border-cyan-500">
                    <p className="text-xl leading-relaxed text-gray-300">
                        I am a passionate <span className="text-cyan-400 font-semibold">Computer Science Engineering student</span> with a keen interest in web development.
                        My journey started with a curiosity about how websites work, which led me to dive deep into
                        HTML, CSS, and JavaScript. Since then, I've expanded my skillset to include modern frameworks
                        like <span className="text-cyan-400">React</span> and backend technologies like <span className="text-cyan-400">Node.js</span> and Express.
                    </p>

                    <br />

                    <p className="text-xl leading-relaxed text-gray-300">
                        I enjoy solving complex problems and building efficient, scalable applications.
                        Currently, I am focusing on mastering full-stack development and exploring cloud technologies.
                        When I'm not coding, you can find me exploring new tech trends, participating in hackathons,
                        or gaming.
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default About;
