import { motion } from "motion/react";
import { link } from "motion/react-client";
import React from "react";
import { FaDownload } from "react-icons/fa";

const Resume = () => {
    const certification = [
        { name: "Cloud Computing - NPTEL", link: "https://drive.google.com/file/d/14ovEx-T-zKsElZ8y9RqYX19oec57FoJE/view?usp=sharing" },
        { name: "DIGITAL SKILLS: SOCIAL MEDIA - ACCENTURE", link: "https://drive.google.com/file/d/1hB9ep3KSFfMytdr9WbZOrrQf4WIEGQ_V/view?usp=sharing" },
        { name: "React Js - HackerRank", link: "https://drive.google.com/file/d/16e-RzI9Zefa2srFYYNGKmn2Yz0GxZzqO/view?usp=sharing" },
        { name: "Ethical Hacking Industrial Training - Code Sprint", link: "https://drive.google.com/file/d/1jWHp6ahhcUfhL9GqA3CWRtR_CaYlqHdw/view?usp=sharing" }
    ];
    return (
        <section className="min-h-screen relative z-10 pt-32 pb-20 px-6 md:px-12 w-full">

            {/* Title */}
            <motion.h1
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-extrabold text-center mb-16 tracking-tight bg-linear-to-r from-white to-indigo-500 text-transparent bg-clip-text"
            >
                My Resume
            </motion.h1>

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 lg:gap-12">

                {/* PROFILE */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="glass-intense rounded-3xl p-8 lg:p-10 border border-white/10"
                >
                    <h2 className="text-2xl font-bold mb-6 text-sky-400">Profile</h2>
                    <p className="text-slate-300 leading-relaxed text-lg">
                        Passionate MERN Stack Developer and Android Developer with a
                        strong interest in building scalable web applications and
                        modern mobile experiences. Skilled in problem solving,
                        full-stack development, and UI design.
                    </p>
                </motion.div>

                {/* SKILLS */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="glass-intense rounded-3xl p-8 lg:p-10 border border-white/10"
                >
                    <h2 className="text-2xl font-bold mb-6 text-indigo-400">Skills</h2>

                    <div className="flex flex-wrap gap-3">
                        {[
                            "Java",
                            "JavaScript",
                            "React",
                            "Node.js",
                            "Express",
                            "MongoDB",
                            "Android - Jetpack Compose",
                            "Kotlin",
                            "TailwindCSS",
                            "Git",
                            "DSA",
                        ].map((skill, index) => (
                            <span
                                key={index}
                                className="px-5 py-2.5 bg-white/5 border border-white/10 text-slate-200 
                                rounded-full text-sm font-medium tracking-wide
                                 hover:bg-white/10 transition-colors cursor-default"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* EDUCATION */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="glass-intense rounded-3xl p-8 lg:p-10 border border-white/10"
                >
                    <h2 className="text-2xl font-bold mb-6 text-blue-400">Education</h2>

                    <div className="space-y-8">
                        <div className="relative pl-6 border-l-2 border-slate-700/50">
                            <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[7px] top-1.5 shadow-[0_0_10px_rgba(59,130,246,0.6)]"></div>
                            <h3 className="text-xl font-bold text-slate-200">B.Tech - Computer Science</h3>
                            <p className="text-sky-300 font-medium mt-1">Lovely Professional University</p>
                            <p className="text-sm text-slate-400 mt-2 font-mono bg-black/30 inline-block px-3 py-1 rounded-md">2023 – present</p>
                        </div>

                        <div className="relative pl-6 border-l-2 border-slate-700/50">
                            <div className="absolute w-3 h-3 bg-slate-500 rounded-full -left-[7px] top-1.5"></div>
                            <h3 className="text-xl font-bold text-slate-200">Higher Secondary</h3>
                            <p className="text-slate-300 font-medium mt-1">Rashtriya Sr. Sec. School</p>
                            <p className="text-sm text-slate-400 mt-2 font-mono bg-black/30 inline-block px-3 py-1 rounded-md">2021 – 2022</p>
                        </div>
                        <div className="relative pl-6 border-l-2 border-slate-700/50">
                            <div className="absolute w-3 h-3 bg-slate-500 rounded-full -left-[7px] top-1.5"></div>
                            <h3 className="text-xl font-bold text-slate-200">Matriculation</h3>
                            <p className="text-slate-300 font-medium mt-1">Holy Child School</p>
                            <p className="text-sm text-slate-400 mt-2 font-mono bg-black/30 inline-block px-3 py-1 rounded-md">2019 – 2020</p>
                        </div>
                    </div>
                </motion.div>

                {/* CERTIFICATIONS */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="glass-intense rounded-3xl p-8 lg:p-10 border border-white/10"
                >
                    <h2 className="text-2xl font-bold mb-6 text-purple-400">Certifications</h2>

                    <div className="space-y-4">
                        {certification.map((cert, i) => (
                            <a
                                key={i}
                                href={cert.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group cursor-pointer"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-2 h-2 rounded-full bg-purple-500 group-hover:scale-125 transition-transform duration-300"></div>
                                    <span className="text-slate-200 font-medium group-hover:text-purple-300 transition-colors">{cert.name}</span>
                                </div>
                                <span className="bg-purple-500/10 text-purple-400 text-sm font-semibold px-4 py-1.5 rounded-lg border border-purple-500/20 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300">
                                    View Credential
                                </span>
                            </a>
                        ))}
                    </div>
                </motion.div>

            </div>

            {/* DOWNLOAD RESUME */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex justify-center mt-20 pb-10"
            >
                <a
                    href="https://drive.google.com/file/d/1qSBuorTHyPbtGc6w_R-INtQIhyegZE9l/view?usp=sharing"
                    download
                    className="group relative flex items-center justify-center gap-3 bg-linear-to-r from-sky-500 to-indigo-500 text-white px-8 py-4 rounded-2xl font-bold tracking-wide shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    target="_main"
                >
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                    <FaDownload className="text-xl relative z-10" />
                    <span className="relative z-10">Download Resume</span>
                </a>
            </motion.div>

        </section>
    );
};

export default Resume;