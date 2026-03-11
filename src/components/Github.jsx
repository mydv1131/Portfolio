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
        <div className="min-h-screen overflow-y-auto px-6 pt-28 pb-16 bg-transparent">

            {/* Heading */}
            <h1 className="text-3xl md:text-5xl font-bold text-center mb-10
      bg-gradient-to-r from-black to-yellow-500 bg-clip-text text-transparent">
                GitHub Repositories
            </h1>

            {/* Repo Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">

                {repos.map((repo) => (
                    <motion.div
                        key={repo.id}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="
            bg-white/5
            backdrop-blur-lg
            border border-[#964c0b]
            rounded-2xl
            p-6
            transition-all duration-300
            hover:-translate-y-2
            hover:shadow-xl
            hover:shadow-[#964c0b]/20
            hover:bg-[#964c0b]/20
          "
                    >

                        {/* Repo Name */}
                        <h3 className="text-xl font-semibold bg-gradient-to-r from-black to-yellow-500 bg-clip-text text-transparent mb-2">
                            {repo.name}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-300 text-sm mb-4">
                            {repo.description || "No description available."}
                        </p>

                        {/* View Button */}
                        <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
              inline-block
              px-4 py-2
              text-sm font-medium
              rounded-lg
              text-[#964c0b]
              transition
              hover:bg-[#964c0b]
              hover:text-amber-100
            "
                        >
                            View Repo
                        </a>

                    </motion.div>
                ))}

            </div>
        </div>
    );
}

export default Github;