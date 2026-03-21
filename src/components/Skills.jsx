import React from 'react';
import { motion } from 'motion/react';

const Skills = () => {
    const skills = ["Java", "JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "SQL", "HTML/CSS", "PHP", "Android", "Tailwind CSS", "Git"];

    return (
        <section className="min-h-screen relative z-10 pt-32 pb-20 px-6 w-full flex flex-col items-center">
            
            <motion.h1 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-extrabold text-center mb-16 tracking-tight bg-linear-to-r from-sky-400 to-indigo-500 text-transparent bg-clip-text"
            >
                Tech Stack
            </motion.h1>

            <div className="max-w-4xl mx-auto w-full">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="glass-intense rounded-[2.5rem] p-8 md:p-12 border border-white/10"
                >
                    <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
                        {skills.map((skill, index) => {
                            return (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    className="px-6 py-3 bg-white/5 hover:bg-white/15 border border-white/10 text-slate-200 rounded-full text-lg font-medium tracking-wide transition-all duration-300 cursor-default shadow-lg hover:-translate-y-1 hover:shadow-sky-500/10 text-center"
                                >
                                    {skill}
                                </motion.span>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
            
        </section>
    );
}

export default Skills;