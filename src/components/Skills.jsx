import React from 'react'
import { motion } from 'motion/react'
const Skills = () => {

    const skills = ["Java", "JavaScript", "SQL", "HTML/CSS", "Php"]



    return (
        <div className="h-screen overflow-y-auto px-6 py-30 bg-transparent flex flex-col items-center justify-center text-center">

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
                <motion.div className="flex flex-row flex-wrap items-center justify-between w-full">
                    {skills.map((skill) => {
                        return (
                            <span

                                className="bg-[#964c0b] rounded-lg p-2 text-white justify-between m-2"
                            >
                                {skill}
                            </span>
                        )
                    })}
                </motion.div>
            </div>

        </div >
    )
}

export default Skills