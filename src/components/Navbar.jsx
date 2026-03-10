import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'

import Github from '../assets/Github.svg'
import Home from '../assets/Home.svg'
import Project from '../assets/Projects.svg'
import Leetcode from '../assets/Leetcode.svg'
import Resume from '../assets/Resume.svg'
import Skill from '../assets/Skill.svg'

const Navbar = () => {
    const [open, setOpen] = useState(false)
    const MotionLink = motion(NavLink);

    return (
        <>
            {/* ================= MOBILE NAVBAR ================= */}
            <nav className="md:hidden fixed top-0 left-0 w-full z-50">

                {/* Top Bar */}
                <div className="m-3 flex items-center justify-between px-5 py-4 bg-white/20 backdrop-blur-xl border-2 rounded-2xl border-[#964c0b]">
                    <h1 className="text-lg font-semibold bg-gradient-to-r from-black to-yellow-500 bg-clip-text text-transparent">Mohit Yadav</h1>

                    {/* Hamburger */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="flex flex-col gap-1.5"
                    >
                        <span
                            className={`w-6 h-0.5 bg-black transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""
                                }`}
                        />
                        <span
                            className={`w-6 h-0.5 bg-black transition-all duration-300 ${open ? "opacity-0" : ""
                                }`}
                        />
                        <span
                            className={`w-6 h-0.5 bg-black transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""
                                }`}
                        />
                    </button>
                </div>

                {/* Animated Dropdown */}
                <AnimatePresence>
                    {open && (
                        <motion.div
                            initial={{ y: -300, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -300, opacity: 0 }}
                            transition={{ duration: 0.6 }}
                            className="bg-white-300/20 border-2 border-yellow-500  backdrop-blur-xl px-6 py-6 space-y-6 m-3 rounded-2xl z-50"
                        >
                            {[
                                { to: "/", icon: Home },
                                { to: "/Github", icon: Github },
                                { to: "/projects", icon: Project },
                                { to: "/Leetcode", icon: Leetcode },
                                { to: "/Resume", icon: Resume },
                                { to: "/Skills", icon: Skill },
                            ].map((item) => (
                                <NavLink
                                    key={item.to}
                                    to={item.to}
                                    onClick={() => setOpen(false)}
                                    className={({ isActive }) =>
                                        `flex items-center gap-4 text-lg ${isActive
                                            ? "text-green-400"
                                            : "text-yellow-500"
                                        }`
                                    }
                                >
                                    <img src={item.icon} alt="" className="h-6 w-6" />
                                    {item.to.replace("/", "")}
                                </NavLink>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* ================= DESKTOP NAVBAR ================= */}
            <motion.nav
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="
                fixed bottom-0 left-1/2 -translate-x-1/2
                hidden md:flex items-center justify-center gap-6
                px-6 py-3
                bg-white-300/15 backdrop-blur-2xl
                shadow-2xl shadow-[0_0_30px_rgba(0,0,0,0.4)] border border-[#964c0b]
                rounded-2xl
                m-6
                z-50
                h-20
                "
            >
                <MotionLink
                    to="/"
                    className={({ isActive }) =>
                        `btn btn-ghost hover:-translate-y-4 duration-100 ease-in-out hover:scale-120 transition-all duration-300
                         ${isActive
                            ? "rounded-2xl bg-[#964c0b]/25 backdrop-blur-2xl hover:shadow-2xl hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]"
                            : ""
                        }`
                    }
                >
                    <img src={Home} alt="Home" className="h-15 w-15" />

                </MotionLink>

                <MotionLink
                    to="/Github"
                    className={({ isActive }) =>
                        `btn btn-ghost hover:-translate-y-4 duration-100 ease-in-out hover:scale-120 transition-all duration-300
                         ${isActive
                            ? "rounded-2xl bg-[#964c0b]/25 backdrop-blur-2xl hover:shadow-2xl hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]"
                            : ""
                        }`
                    }
                >
                    <img src={Github} alt="Github" className="h-15 w-15" />
                </MotionLink>

                <MotionLink
                    to="/projects"
                    className={({ isActive }) =>
                        `btn btn-ghost hover:-translate-y-4 duration-100 ease-in-out hover:scale-120 transition-all duration-300
                         ${isActive
                            ? "rounded-2xl bg-[#964c0b]/25 backdrop-blur-2xl hover:shadow-2xl hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]"
                            : ""
                        }`
                    }
                >
                    <img src={Project} alt="" className="h-15 w-15" />
                </MotionLink>

                <MotionLink
                    to="/Leetcode"
                    className={({ isActive }) =>
                        `btn btn-ghost hover:-translate-y-4 duration-100 ease-in-out hover:scale-120 transition-all duration-300
                         ${isActive
                            ? "rounded-2xl bg-[#964c0b]/25 backdrop-blur-2xl hover:shadow-2xl hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]"
                            : ""
                        }`
                    }
                >
                    <img src={Leetcode} alt="" className="h-15 w-15" />
                </MotionLink>

                <MotionLink
                    to="/Resume"
                    className={({ isActive }) =>
                        `btn btn-ghost hover:-translate-y-4 duration-100 ease-in-out hover:scale-120 transition-all duration-300
                         ${isActive
                            ? "rounded-2xl bg-[#964c0b]/25 backdrop-blur-2xl hover:shadow-2xl hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]"
                            : ""
                        }`
                    }
                >
                    <img src={Resume} alt="" className="h-15 w-15" />
                </MotionLink>

                <MotionLink
                    to="/Skills"
                    className={({ isActive }) =>
                        `btn btn-ghost hover:-translate-y-4 duration-100 ease-in-out hover:scale-120 transition-all duration-300
                         ${isActive
                            ? "rounded-2xl bg-[#964c0b]/25 backdrop-blur-2xl hover:shadow-2xl hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]"
                            : ""
                        }`
                    }
                >
                    <img src={Skill} alt="" className="h-15 w-15" />
                </MotionLink>
            </motion.nav>
        </>
    )
}

export default Navbar
