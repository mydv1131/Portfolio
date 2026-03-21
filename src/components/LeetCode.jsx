import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

const LeetCode = () => {
    const [data, setData] = useState(null);
    const username = "mohityadav1131";

    useEffect(() => {
        fetch("https://leetcode-stats.tashif.codes/" + username)
            .then((res) => res.json())
            .then((res) => setData(res))
            .catch((err) => console.error(err));
    }, []);

    return (
        <section className="min-h-screen relative z-10 pt-32 pb-20 px-6 w-full flex flex-col items-center">
            <div className="max-w-5xl w-full">

                {/* Title */}
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-linear-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text">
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
                        className="glass-intense rounded-[2.5rem] p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center border border-white/10"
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
            </div>
        </section>
    );
};

export default LeetCode;