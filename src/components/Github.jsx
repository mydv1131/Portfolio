import { useEffect, useState } from "react";
import { motion } from "motion/react";

function Github() {
    const [repos, setRepos] = useState([]);

    useEffect(() => {
        fetch("https://api.github.com/users/mydv1131/repos")
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data)) {
                    setRepos(data);
                } else {
                    console.error("GitHub API returned non-array data:", data);
                }
            })
            .catch((error) => console.error("Error fetching repos:", error));
    }, []);

    return (
        <div className="min-h-screen relative z-10 pt-32 pb-20 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Heading */}
                <motion.h1 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-extrabold text-center mb-16 tracking-tight bg-linear-to-r from-sky-400 to-indigo-500 text-transparent bg-clip-text"
                >
                    GitHub Repositories
                </motion.h1>

                {/* Repo Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {repos.map((repo, index) => (
                        <motion.div
                            key={repo.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            className="glass-intense rounded-2xl p-6 flex flex-col h-full hover:-translate-y-2 transition-transform duration-300 group"
                        >
                            <div className="flex-1">
                                {/* Repo Name */}
                                <h3 className="text-xl font-bold text-slate-200 mb-3 group-hover:text-sky-400 transition-colors">
                                    {repo.name}
                                </h3>
                                {/* Description */}
                                {repo.description && (
                                    <p className="text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed">
                                        {repo.description}
                                    </p>
                                )}
                            </div>

                            {/* View Button */}
                            <div className="mt-auto pt-4 border-t border-white/5">
                                <a
                                    href={repo.html_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center w-full px-5 py-2.5 text-sm font-medium rounded-xl text-white bg-white/5 hover:bg-sky-500 hover:text-white transition-colors duration-300 border border-white/10"
                                >
                                    View Repository
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Github;