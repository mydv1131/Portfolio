import { motion } from "motion/react";
import React from "react";
import { FaDownload } from "react-icons/fa";

const Resume = () => {
    return (
        <section className="min-h-screen px-6 md:px-20 py-20">

            {/* Title */}
            <motion.h1
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-bold text-center mb-16 
        bg-gradient-to-r from-black to-yellow-500 bg-clip-text text-transparent"
            >
                My Resume
            </motion.h1>

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

                {/* PROFILE */}
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="bg-white shadow-lg rounded-2xl p-8"
                >
                    <h2 className="text-2xl font-semibold mb-4">Profile</h2>
                    <p className="text-gray-600 leading-relaxed">
                        Passionate MERN Stack Developer and Android Developer with a
                        strong interest in building scalable web applications and
                        modern mobile experiences. Skilled in problem solving,
                        full-stack development, and UI design.
                    </p>
                </motion.div>

                {/* SKILLS */}
                <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="bg-white shadow-lg rounded-2xl p-8"
                >
                    <h2 className="text-2xl font-semibold mb-4">Skills</h2>

                    <div className="flex flex-wrap gap-3">

                        {[
                            "Java",
                            "JavaScript",
                            "React",
                            "Node.js",
                            "Express",
                            "MongoDB",
                            "Android",
                            "Tailwind",
                            "Git",
                            "DSA",
                        ].map((skill, index) => (
                            <span
                                key={index}
                                className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm"
                            >
                                {skill}
                            </span>
                        ))}

                    </div>
                </motion.div>

                {/* EDUCATION */}
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="bg-white shadow-lg rounded-2xl p-8"
                >
                    <h2 className="text-2xl font-semibold mb-4">Education</h2>

                    <div className="space-y-4 text-gray-600">

                        <div>
                            <h3 className="font-semibold">B.Tech - Computer Science</h3>
                            <p>XYZ University</p>
                            <p className="text-sm">2022 – 2026</p>
                        </div>

                        <div>
                            <h3 className="font-semibold">Higher Secondary</h3>
                            <p>ABC School</p>
                            <p className="text-sm">2020 – 2022</p>
                        </div>

                    </div>
                </motion.div>

                {/* CERTIFICATIONS */}
                <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="bg-white shadow-lg rounded-2xl p-8"
                >
                    <h2 className="text-2xl font-semibold mb-4">Certifications</h2>

                    <ul className="list-disc pl-5 text-gray-600 space-y-2">
                        <li>MERN Stack Development</li>
                        <li>Data Structures & Algorithms</li>
                        <li>Android Development</li>
                        <li>Java Programming</li>
                    </ul>

                </motion.div>

            </div>

            {/* DOWNLOAD RESUME */}
            <div className="flex justify-center mt-16">
                <a
                    href="https://drive.google.com/file/d/1qSBuorTHyPbtGc6w_R-INtQIhyegZE9l/view?usp=sharing"
                    download
                    className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-full hover:scale-105 transition"
                    target="_main"
                >
                    <FaDownload />
                    Download Resume
                </a>
            </div>

        </section>
    );
};

export default Resume;