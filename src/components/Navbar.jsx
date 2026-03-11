import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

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

            <nav className="md:hidden fixed top-0 left-0 w-full z-50">

                {/* Top Bar */}
                <div
                    className="
          m-3 flex items-center justify-between
          px-5 py-4
          bg-white/20 backdrop-blur-xl
          border border-[#964c0b]
          rounded-2xl
        "
                >
                    {/* <h1
                        className="
            text-lg font-semibold
            bg-gradient-to-r from-black to-yellow-500
            bg-clip-text text-transparent
          "
                    >
                        Mohit Yadav
                    </h1> */}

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

                {/* Mobile Dropdown */}
                <AnimatePresence>
                    {open && (
                        <motion.div
                            initial={{ y: -200, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -200, opacity: 0 }}
                            transition={{ duration: 0.35 }}
                            className="
              mx-3 px-6 py-6
              space-y-5
              rounded-2xl
              bg-white/20 backdrop-blur-xl
              border border-[#964c0b]
            "
                        >
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setOpen(false)}
                                    className={({ isActive }) =>
                                        `
                    block text-lg font-medium transition
                    ${isActive
                                            ? "text-green-500"
                                            : "text-[#964c0b] hover:text-yellow-600"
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
                transition={{ duration: 0.8 }}
                className="
        fixed top-6 left-1/2 -translate-x-1/2
        hidden md:flex items-center gap-8
        px-8 py-4
        bg-white/20 backdrop-blur-xl
        border border-[#964c0b]
        rounded-2xl
        shadow-lg
        z-50
        "
            >
                {navItems.map((link) => (
                    <MotionLink
                        key={link.path}
                        to={link.path}
                        whileHover={{ y: -4, scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className={({ isActive }) =>
                            `
              px-4 py-2
              rounded-lg
              font-medium
              transition-all duration-300
              ${isActive
                                ? "bg-black text-[#ffffff]"
                                : "text-black hover:bg-black/20"
                            }
              `
                        }
                    >
                        {link.name}
                    </MotionLink>
                ))}
            </motion.nav>
        </>
    );
};

export default Navbar;