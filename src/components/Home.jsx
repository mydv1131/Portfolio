import { motion, AnimatePresence } from "motion/react";
import React, { useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { NavLink } from "react-router-dom";
const MotionLink = motion(NavLink);

import profile from "../assets/P3.png";

const Home = () => {

    const [openModal, setOpenModal] = useState(false);

    return (
        <section className="min-h-screen w-full flex items-center justify-center pt-28 pb-12 px-6 relative z-10">

            <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">

                {/* LEFT CONTENT */}
                <div className="text-center md:text-left flex flex-col items-center md:items-start order-2 md:order-1">

                    <motion.div
                        initial={{ y: -30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="inline-block mb-4 px-4 py-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 text-sky-300 text-sm font-medium tracking-wide"
                    >
                        Welcome to my portfolio
                    </motion.div>

                    <motion.h1
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
                        className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4"
                    >
                        <span className="text-white">Mohit </span>
                        <span className="bg-linear-to-r from-sky-400 to-indigo-500 text-transparent bg-clip-text">Yadav</span>
                    </motion.h1>

                    <motion.h3
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                        className="text-xl sm:text-2xl text-slate-300 font-light"
                    >
                        MERN Stack Developer & <br className="md:hidden" /> Android Developer
                    </motion.h3>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="mt-6 text-slate-400 max-w-lg leading-relaxed text-lg"
                    >
                        Passionate about building scalable web applications and modern
                        mobile experiences. I love solving real-world problems through
                        clean and efficient code.
                    </motion.p>

                    {/* Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                        className="mt-10 flex flex-col sm:flex-row gap-5 w-full sm:w-auto"
                    >
                        <MotionLink
                            to="/Github"
                            className="glass-button flex items-center justify-center px-8 py-3.5 rounded-xl text-white font-medium tracking-wide shadow-lg shadow-sky-500/10 w-full sm:w-auto"
                        >
                            View Projects
                        </MotionLink>

                        <button
                            onClick={() => setOpenModal(true)}
                            className="flex items-center justify-center px-8 py-3.5 rounded-xl bg-linear-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white font-medium tracking-wide shadow-lg shadow-indigo-500/25 transition-all w-full sm:w-auto"
                        >
                            Contact Me
                        </button>
                    </motion.div>
                </div>

                {/* RIGHT IMAGE */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="flex justify-center md:justify-end items-center order-1 md:order-2"
                >
                    <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                        {/* Glow behind image */}
                        <div className="absolute inset-0 bg-linear-to-tr from-sky-500 to-purple-600 rounded-full blur-[80px] opacity-40 animate-pulse" style={{ animationDuration: '4s' }}></div>
                        
                        <div className="relative w-full h-full glass-intense rounded-[2.5rem] p-4 flex items-center justify-center overflow-hidden rotate-3 hover:rotate-0 transition-transform duration-500 group">
                            <div className="absolute inset-0 bg-linear-to-b from-white/10 to-transparent pointer-events-none rounded-[2.5rem]" />
                            <img
                                src={profile}
                                alt="Mohit Yadav"
                                className="w-full h-full object-cover rounded-3xl opacity-90 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* ================= CONTACT MODAL ================= */}

            <AnimatePresence>
                {openModal && (

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-4"
                    >

                        {/* Modal Box */}
                        <motion.div
                            initial={{ scale: 0.9, y: 20, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.9, y: 20, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="glass-intense rounded-3xl p-8 w-full max-w-md shadow-2xl relative border border-white/10 overflow-hidden"
                        >
                            {/* Decorative background element */}
                            <div className="absolute -top-24 -right-24 w-48 h-48 bg-sky-500/20 rounded-full blur-3xl pointer-events-none"></div>

                            {/* Close Button */}
                            <button
                                onClick={() => setOpenModal(false)}
                                className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                            >
                                ✕
                            </button>

                            <h2 className="text-3xl font-bold mb-8 text-center bg-linear-to-r from-sky-400 to-indigo-400 text-transparent bg-clip-text">
                                Get In Touch
                            </h2>

                            <div className="space-y-6">

                                <a href="mailto:mohityadav@example.com" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors group">
                                    <div className="w-10 h-10 rounded-full bg-sky-500/20 flex items-center justify-center text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                                        <FaEnvelope />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Email</span>
                                        <span className="text-slate-200">mohityadav@example.com</span>
                                    </div>
                                </a>

                                <a href="tel:+91XXXXXXXXXX" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors group">
                                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 group-hover:bg-green-500 group-hover:text-white transition-colors">
                                        <FaPhoneAlt />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Phone</span>
                                        <span className="text-slate-200">+91 XXXXX XXXXX</span>
                                    </div>
                                </a>

                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                                        <FaMapMarkerAlt />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Location</span>
                                        <span className="text-slate-200">Jalandhar, India</span>
                                    </div>
                                </div>

                                {/* Social Links inside Modal */}
                                <div className="flex justify-center gap-6 pt-4 border-t border-white/10">
                                    <MotionLink to="https://github.com/mydv1131?tab=repositories" target="_main" className="text-slate-400 hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
                                        <FaGithub className="text-xl" />
                                    </MotionLink>

                                    <MotionLink to="https://linkedin.com" target="_main" className="text-slate-400 hover:text-blue-500 transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
                                        <FaLinkedin className="text-xl" />
                                    </MotionLink>
                                    
                                    <MotionLink to="https://instagram.com" target="_main" className="text-slate-400 hover:text-pink-500 transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
                                        <FaInstagram className="text-xl" />
                                    </MotionLink>
                                </div>

                            </div>

                        </motion.div>

                    </motion.div>

                )}
            </AnimatePresence>

        </section>
    );
};

export default Home;