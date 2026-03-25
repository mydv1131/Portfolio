import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

const LeetCode = () => {
    const [data, setData] = useState(null);
    const [submissions, setSubmissions] = useState([]);
    const username = "mohityadav1131";

    useEffect(() => {
        // Fetch overall stats
        fetch("https://leetcode-stats.tashif.codes/" + username)
            .then((res) => res.json())
            .then((res) => setData(res))
            .catch((err) => console.error(err));

        // Fetch recent submissions
        fetch(`https://alfa-leetcode-api.onrender.com/${username}/acSubmission?limit=50`)
            .then((res) => res.json())
            .then((res) => {
                if (res && res.submission) {
                    setSubmissions(res.submission);
                }
            })
            .catch((err) => console.error(err));
    }, []);

    return (
        <section className="w-full relative z-10 py-8 flex flex-col items-center top-17">
            <div className="max-w-5xl w-full">

                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-3"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-linear-to-r from-white to-blue-700 text-transparent bg-clip-text">
                        LeetCode Stats
                    </h2>
                    <p className="text-slate-400 mt-4 text-lg">
                        My problem solving journey
                    </p>
                </motion.div>

                {!data && (
                    <div className="flex justify-center items-center h-40">
                        <div className="text-slate-400 animate-pulse text-lg">Loading statistics...</div>
                    </div>
                )}

                {data && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="glass-intense rounded-[2.5rem] py-8 md:p-5 m-0 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center border border-white/10"
                    >
                        {/* LEFT SIDE */}
                        <div className="flex flex-col items-center md:items-start text-center md:text-left">
                            <h3 className="text-3xl font-bold text-slate-200 mb-6 bg-white/5 px-6 py-2 rounded-full border border-white/10">
                                @{username}
                            </h3>

                            <div className="space-y-4 text-slate-300 text-lg mb-10 w-full max-w-sm bg-black/20 p-6 rounded-3xl border border-white/5">
                                <p className="flex justify-between items-center"><span className="text-slate-400">Total Solved:</span> <span className="font-bold text-white text-xl">{data.totalSolved}</span></p>
                                <div className="h-px w-full bg-white/5"></div>
                                <p className="flex justify-between items-center"><span className="text-slate-400">Global Ranking:</span> <span className="font-bold text-sky-400 text-xl">{data.ranking}</span></p>
                            </div>

                            {/* Acceptance Circle */}
                            <div className="flex justify-center md:justify-start w-full">
                                <div
                                    className="relative w-48 h-48 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(234,179,8,0.15)] transition-all duration-1000"
                                    style={{
                                        background: `conic-gradient(
                                            rgba(234,179,8,0.8) ${data.acceptanceRate * 3.6}deg,
                                            rgba(255,255,255,0.05) ${data.acceptanceRate * 3.6}deg
                                        )`
                                    }}
                                >
                                    {/* Inner Circle */}
                                    <div className="absolute w-42 h-42 bg-slate-900 rounded-full flex flex-col items-center justify-center border border-white/5">
                                        <span className="text-4xl font-bold text-yellow-500 mb-1">
                                            {data.acceptanceRate}%
                                        </span>
                                        <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                                            Acceptance
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT SIDE */}
                        <div className="flex flex-col gap-6 w-full max-w-sm mx-auto">
                            <div className="glass rounded-2xl p-6 text-center shadow-lg transition-transform duration-300 hover:-translate-y-2 hover:bg-white/10 border border-green-500/20 group">
                                <h4 className="text-green-400 font-extrabold text-3xl mb-2 group-hover:scale-110 transition-transform">
                                    {data.easySolved}
                                </h4>
                                <p className="text-sm text-slate-400 uppercase tracking-wider font-semibold group-hover:text-slate-200 transition-colors">Easy</p>
                            </div>

                            <div className="glass rounded-2xl p-6 text-center shadow-lg transition-transform duration-300 hover:-translate-y-2 hover:bg-white/10 border border-yellow-500/20 group">
                                <h4 className="text-yellow-400 font-extrabold text-3xl mb-2 group-hover:scale-110 transition-transform">
                                    {data.mediumSolved}
                                </h4>
                                <p className="text-sm text-slate-400 uppercase tracking-wider font-semibold group-hover:text-slate-200 transition-colors">Medium</p>
                            </div>

                            <div className="glass rounded-2xl p-6 text-center shadow-lg transition-transform duration-300 hover:-translate-y-2 hover:bg-white/10 border border-red-500/20 group">
                                <h4 className="text-red-400 font-extrabold text-3xl mb-2 group-hover:scale-110 transition-transform">
                                    {data.hardSolved}
                                </h4>
                                <p className="text-sm text-slate-400 uppercase tracking-wider font-semibold group-hover:text-slate-200 transition-colors">Hard</p>
                            </div>
                        </div>

                    </motion.div>
                )}

                {/* Submissions Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="mt-16 w-full"
                >
                    <h3 className="text-3xl font-extrabold text-white mb-8 text-center flex items-center justify-center gap-3">
                        <span className="bg-linear-to-r from-sky-400 to-indigo-500 text-transparent bg-clip-text">Recent Submissions</span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {submissions.length === 0 ? (
                            <div className="col-span-full flex justify-center py-10">
                                <span className="text-slate-400 animate-pulse text-lg">Fetching recent code submissions...</span>
                            </div>
                        ) : (
                            submissions.map((sub, index) => (
                                <motion.a
                                    key={index}
                                    href={`https://leetcode.com/problems/${sub.titleSlug}/`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.5) }}
                                    className="glass-intense rounded-2xl p-5 border border-white/10 hover:border-sky-500/30 hover:bg-white/15 transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between h-full shadow-lg"
                                >
                                    <div>
                                        <div className="flex justify-between items-start mb-3 gap-2">
                                            <h4 className="text-lg font-bold text-slate-200 group-hover:text-sky-400 transition-colors line-clamp-1 flex-1">
                                                {sub.title}
                                            </h4>
                                            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md bg-green-500/10 text-green-400 border border-green-500/20 whitespace-nowrap shrink-0">
                                                {sub.statusDisplay}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    <div className="flex justify-between items-center mt-4">
                                        <span className="text-xs font-mono text-slate-300 bg-white/5 border border-white/10 px-2 py-1 rounded">
                                            {sub.lang}
                                        </span>
                                        <span className="text-xs tracking-wide text-slate-400 font-medium">
                                            {new Date(parseInt(sub.timestamp) * 1000).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </span>
                                    </div>
                                </motion.a>
                            ))
                        )}
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default LeetCode;
