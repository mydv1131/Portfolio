import { motion } from "motion/react";
import React from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import profile from "../assets/profile.jpeg"; // add your photo

const Home = () => {
    return (
        <section className="h-screen w-full flex items-center justify-center
         bg-transparent px-6 top-5 relative overflow-hidden">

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
                        className="mt-6 text-white max-w-lg bg-[#9b730e73] rounded-2xl p-2"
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
                        <button className="px-6 py-3 bg-black text-white rounded-full hover:scale-105 transition">
                            View Projects
                        </button>

                        <button className="px-6 py-3 border border-black rounded-full hover:bg-black hover:text-white transition">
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

                        {/* Floating Ring Animation */}
                        <div className="absolute inset-0 rounded-full border-2 border-yellow-500 animate-ping"></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Home;