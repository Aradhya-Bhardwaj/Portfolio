import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import HeroImage from '../assets/hero_image.png';

const Hero = () => {
    return (
        <div
            name="home"
            className="h-screen w-full bg-transparent"
        >
            <div className="max-w-screen-lg mx-auto flex flex-col items-center justify-center h-full px-4 md:flex-row">

                {/* Text Section */}
                <div className="flex flex-col justify-center h-full md:w-1/2">
                    <h2 className="text-4xl sm:text-7xl font-bold text-white">
                        I'm a <br />
                        <span className="text-cyan-500">
                            <Typewriter
                                words={['Full Stack Developer', 'UI Designer', 'Tech Enthusiast']}
                                loop={0}
                                cursor
                                cursorStyle='_'
                                typeSpeed={70}
                                deleteSpeed={50}
                                delaySpeed={1000}
                            />
                        </span>
                    </h2>
                    <motion.p
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-gray-400 py-4 max-w-md font-body text-lg"
                    >
                        I have a passion for building and designing software.
                        Currently, I love to work on web application using technologies like
                        React, Tailwind, Node JS and Express.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <Link
                            to="projects"
                            smooth
                            duration={500}
                            className="group text-white w-fit px-6 py-3 my-2 flex items-center rounded-md bg-gradient-to-r from-cyan-500 to-blue-500 cursor-pointer hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
                        >
                            Portfolio
                            <span className="group-hover:rotate-90 duration-300">
                                <FaArrowRight size={25} className="ml-1" />
                            </span>
                        </Link>
                    </motion.div>
                </div>

                {/* Image Section */}
                <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
                    <motion.img
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        src={HeroImage}
                        alt="my profile"
                        className="rounded-2xl mx-auto w-2/3 md:w-full max-w-sm shadow-2xl shadow-cyan-500/20 hover:scale-105 duration-300 ring-2 ring-cyan-500/50"
                    />
                </div>

            </div>
        </div>
    );
};

export default Hero;
