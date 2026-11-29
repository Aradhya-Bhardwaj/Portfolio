import React, { useState } from 'react';
import axios from 'axios';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Contact = () => {
    // ... existing state ...
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');

        try {
            const response = await axios.post('http://localhost:5000/api/contact', formData);
            if (response.data.success) {
                setStatus('Message sent successfully!');
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('Failed to send message.');
            }
        } catch (error) {
            console.error(error);
            setStatus('Error sending message. Please try again.');
        }
    };

    return (
        <div
            name="contact"
            className="w-full h-screen p-4 text-white"
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col p-4 justify-center max-w-screen-lg mx-auto h-full"
            >
                <div className="pb-8">
                    <p className="text-4xl font-bold inline border-b-4 border-cyan-500 text-gray-200">
                        Contact
                    </p>
                    <p className="py-6 text-gray-300">Submit the form below to get in touch with me</p>
                </div>

                <div className="glass-card p-8 rounded-2xl flex flex-col md:flex-row justify-center items-start gap-8">
                    {/* Contact Info */}
                    <div className="w-full md:w-1/2 flex flex-col gap-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-cyan-900/30 rounded-full text-cyan-400">
                                <FaEnvelope size={24} />
                            </div>
                            <p className="text-xl text-gray-300">email@example.com</p>
                        </div>
                        <div className="flex gap-6 mt-4">
                            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-cyan-400 hover:scale-110 duration-300 transition-colors">
                                <FaGithub size={35} />
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-cyan-400 hover:scale-110 duration-300 transition-colors">
                                <FaLinkedin size={35} />
                            </a>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="w-full md:w-1/2">
                        <form onSubmit={handleSubmit} className="flex flex-col w-full">
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                className="p-3 bg-transparent border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder-gray-500"
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                className="my-4 p-3 bg-transparent border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder-gray-500"
                                required
                            />
                            <textarea
                                name="message"
                                rows="6"
                                placeholder="Enter your message"
                                value={formData.message}
                                onChange={handleChange}
                                className="p-3 bg-transparent border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder-gray-500"
                                required
                            ></textarea>

                            <button className="text-white bg-gradient-to-r from-cyan-600 to-blue-600 px-8 py-3 my-8 mx-auto flex items-center rounded-lg hover:scale-105 duration-300 shadow-lg shadow-cyan-500/20 font-semibold tracking-wide hover:from-cyan-500 hover:to-blue-500">
                                Let's talk
                            </button>
                            {status && <p className="text-center mt-2 font-bold text-cyan-400">{status}</p>}
                        </form>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Contact;
