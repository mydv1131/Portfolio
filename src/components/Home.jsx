import { motion, AnimatePresence } from "motion/react";
import React, { useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { NavLink } from "react-router-dom";
const MotionLink = motion(NavLink);

import profile from "../assets/profile.jpeg";

const Home = () => {

    const [openModal, setOpenModal] = useState(false);

    return (
        <section className="h-screen w-full flex items-center justify-center
         bg-transparent px-6 top-8 relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute w-72 h-72 bg-yellow-400/30 rounded-full blur-3xl top-20 left-10"></div>
            <div className="absolute w-72 h-72 bg-blue-400/30 rounded-full blur-3xl bottom-20 right-10"></div>

            <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center z-10">

                {/* LEFT CONTENT */}
                <div className="text-center md:text-left">

                    <motion.h1
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1 }}
                        className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-black to-yellow-500 bg-clip-text text-transparent"
                    >
                        Mohit Yadav
                    </motion.h1>

                    <motion.h3
                        initial={{ y: -80, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="mt-4 text-lg text-gray-600"
                    >
                        MERN Stack Developer | Android Developer
                    </motion.h3>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="mt-6 text-white max-w-lg bg-[#060606ca] rounded-2xl p-2"
                    >
                        Passionate about building scalable web applications and modern
                        mobile experiences. I love solving real-world problems through
                        clean and efficient code.
                    </motion.p>

                    {/* Buttons */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
                    >
                        <MotionLink
                            to="/Github"
                            className="px-6 py-3 border border-black rounded-full hover:bg-black hover:text-white transition"
                        >
                            View Projects
                        </MotionLink>

                        <button
                            onClick={() => setOpenModal(true)}
                            className="px-6 py-3 border border-black rounded-full hover:bg-black hover:text-white transition"
                        >
                            Contact Me
                        </button>
                    </motion.div>

                    {/* Social Icons */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                        className="flex gap-6 mt-8 justify-center md:justify-start text-2xl text-gray-700"
                    >
                        <FaGithub className="cursor-pointer hover:text-black hover:scale-110 transition" />
                        <FaLinkedin className="cursor-pointer hover:text-blue-600 hover:scale-110 transition" />
                        <FaInstagram className="cursor-pointer hover:text-pink-500 hover:scale-110 transition" />
                    </motion.div>
                </div>

                {/* RIGHT IMAGE */}
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="flex justify-center"
                >
                    <div className="relative">
                        <img
                            src={profile}
                            alt="Profile"
                            className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-yellow-400 shadow-xl"
                        />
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
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
                    >

                        {/* Modal Box */}
                        <motion.div
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.7, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="bg-white rounded-2xl p-8 w-[90%] max-w-md shadow-xl relative"
                        >

                            {/* Close Button */}
                            <button
                                onClick={() => setOpenModal(false)}
                                className="absolute top-3 right-4 text-gray-500 hover:text-black text-xl"
                            >
                                ✕
                            </button>

                            <h2 className="text-2xl font-bold mb-6 text-center">
                                Contact Me
                            </h2>

                            <div className="space-y-4 text-center">

                                <p className="text-gray-700">
                                    📧 Email: <span className="font-medium">mohityadav@example.com</span>
                                </p>

                                <p className="text-gray-700">
                                    📞 Phone: <span className="font-medium">+91 XXXXX XXXXX</span>
                                </p>

                                <p className="text-gray-700">
                                    📍 Location: <span className="font-medium">Jalandhar, India</span>
                                </p>

                                <div className="flex justify-center gap-6 text-2xl mt-6">

                                    <FaGithub className="cursor-pointer hover:scale-110 transition" />
                                    <FaLinkedin className="cursor-pointer hover:text-blue-600 hover:scale-110 transition" />
                                    <FaInstagram className="cursor-pointer hover:text-pink-500 hover:scale-110 transition" />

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