import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
const MotionLink = motion(NavLink);

const navItems = [
    { name: "Home", path: "/" },
    { name: "Project", path: "/Github" },
    { name: "LeetCode", path: "/Leetcode" },
    { name: "Resume", path: "/Resume" },
];

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* ================= MOBILE NAVBAR ================= */}

            <nav className="md:hidden fixed top-0 left-0 w-full z-50 p-4 pointer-events-none">

                {/* Top Bar */}
                <div
                    className="
          flex items-center justify-between pointer-events-auto
          px-5 py-3
          glass
          rounded-2xl
        "
                >
                    {/* Hamburger */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="flex flex-col gap-1.5 p-2 rounded-lg hover:bg-white/10 transition-colors"
                        aria-label="Toggle menu"
                    >
                        <span
                            className={`w-6 h-0.5  transition-all duration-300 ${open ? "rotate-45 bg-red-600 translate-y-2" : "bg-white"
                                }`}
                        />
                        <span
                            className={`w-6 h-0.5 bg-slate-100 transition-all duration-300 ${open ? "opacity-0" : ""
                                }`}
                        />
                        <span
                            className={`w-6 h-0.5  transition-all duration-300 ${open ? "-rotate-45 -translate-y-2 bg-red-600" : "bg-white"
                                }`}
                        />
                    </button>


                    <motion.div
                        className="flex flex-row gap-4 px-2"
                    >
                        <MotionLink to="https://github.com/mydv1131?tab=repositories"
                            target="_main"
                        >
                            <FaGithub className="text-xl text-slate-300 cursor-pointer hover:text-white hover:scale-110 transition" />
                        </MotionLink>
                        <FaLinkedin className="text-xl text-slate-300 cursor-pointer hover:text-blue-500 hover:scale-110 transition" />
                    </motion.div>
                </div>

                {/* Mobile Dropdown */}
                <AnimatePresence>
                    {open && (
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 20, opacity: 0 }}
                            transition={{ duration: 0.35, ease: "easeInOut" }}
                            className="
              mt-4 px-6 py-6 pointer-events-auto
              space-y-4
              rounded-2xl
              bg-black/50
              backdrop-blur-xl
            "
                        >
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setOpen(false)}
                                    className={({ isActive }) =>
                                        `
                    block text-lg font-medium transition-all duration-300 px-4 py-2 rounded-xl
                    ${isActive
                                            ? "bg-white/10 text-white shadow-inner"
                                            : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
                                        }
                    `
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* ================= DESKTOP NAVBAR ================= */}

            <motion.nav
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="
        fixed top-6 left-1/2 -translate-x-1/2
        hidden md:flex items-center gap-2
        p-2
        glass-intense
        rounded-full
        z-50
        "
            >
                {navItems.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) =>
                            `
              relative px-6 py-2.5
              rounded-full
              font-medium text-sm tracking-wide
              transition-all duration-500 ease-out
              ${isActive
                                ? "text-white glow-text"
                                : "text-slate-400 hover:text-slate-200"
                            }
              `
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <span className="relative z-10">{link.name}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="desktop-nav-active"
                                        className="absolute inset-0 bg-white/15 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                                        initial={false}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </motion.nav>
        </>
    );
};

export default Navbar;