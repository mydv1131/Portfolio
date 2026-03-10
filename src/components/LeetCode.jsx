import React, { useEffect, useState } from "react";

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
        <section className="w-full bg-transparent py-20 px-5 sm:px-8 lg:px-16 min-h-screen">
            <div className="max-w-6xl mx-auto">

                {/* Title */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-[#50380ecd]">
                        LeetCode Stats
                    </h2>
                    <p className="text-[#626558]/90 mt-2">
                        My problem solving journey
                    </p>
                </div>

                {!data && (
                    <div className="text-center text-[#626558]">
                        Loading stats...
                    </div>
                )}

                {data && (
                    <div className="bg-[#a3751e8b]/20 rounded-3xl shadow-xl p-8 grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* LEFT SIDE */}
                        <div>
                            <h3 className="text-2xl font-semibold text-[#626558] mb-4">
                                @{username}
                            </h3>

                            <div className="space-y-4 text-[#626558]">
                                <p><strong>Total Solved:</strong> {data.totalSolved}</p>
                                <p><strong>Ranking:</strong> {data.ranking}</p>
                            </div>

                            {/* Acceptance Circle */}
                            <div className="mt-8 flex justify-center md:justify-start">
                                <div
                                    className="relative w-44 h-44 rounded-full flex items-center justify-center shadow-lg transition-all duration-1000"
                                    style={{
                                        background: `conic-gradient(
                                            #a3751e8b ${data.acceptanceRate * 3.6}deg,
                                            #e5e7ea ${data.acceptanceRate * 3.6}deg
                                        )`
                                    }}
                                >
                                    {/* Inner Circle */}
                                    <div className="absolute w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center shadow-inner">
                                        <span className="text-3xl font-bold text-[#16a34a]">
                                            {data.acceptanceRate}%
                                        </span>
                                        <span className="text-sm text-gray-500">
                                            Acceptance
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT SIDE */}
                        <div className="grid grid-cols-3 gap-4">

                            <div className="bg-[#0000006c]/40 rounded-2xl p-6 text-center shadow-md transition-all duration-500 cursor-pointer hover:-translate-y-3">
                                <h4 className="text-green-600 font-bold text-xl">
                                    {data.easySolved}
                                </h4>
                                <p className="text-sm text-gray-600">Easy</p>
                            </div>

                            <div className="bg-[#0000006c]/40 rounded-2xl p-6 text-center shadow-md transition-all duration-500 cursor-pointer hover:-translate-y-3">
                                <h4 className="text-yellow-600 font-bold text-xl">
                                    {data.mediumSolved}
                                </h4>
                                <p className="text-sm text-gray-600">Medium</p>
                            </div>

                            <div className="bg-[#0000006c]/40 rounded-2xl p-6 text-center shadow-md transition-all duration-500 cursor-pointer hover:-translate-y-3">
                                <h4 className="text-red-600 font-bold text-xl">
                                    {data.hardSolved}
                                </h4>
                                <p className="text-sm text-gray-600">Hard</p>
                            </div>

                        </div>

                    </div>
                )}
            </div>
        </section>
    );
};

export default LeetCode;