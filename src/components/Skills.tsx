"use client";

import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import ScrollIcon from "./ScrollIcon";

const skillCategories = [
    {
        title: "Frontend & Core",
        skills: [
            { icon: "logos:javascript", name: "JavaScript" },
            { icon: "logos:typescript-icon", name: "TypeScript" },
            { icon: "logos:react", name: "React" },
            { icon: "logos:nextjs-icon", name: "Next.js" },
            { icon: "logos:tailwindcss-icon", name: "Tailwind" },
        ],
    },
    {
        title: "Backend & DB",
        skills: [
            { icon: "logos:java", name: "Java" },
            { icon: "logos:nodejs-icon", name: "Node.js" },
            { icon: "skill-icons:expressjs-dark", name: "Express" },
            { icon: "logos:mongodb-icon", name: "MongoDB" },
            { icon: "logos:mysql-icon", name: "MySQL" },
        ],
    },
    {
        title: "Tools & Cloud",
        skills: [
            { icon: "logos:git-icon", name: "Git" },
            { icon: "logos:aws", name: "AWS" },
            { icon: "logos:vercel-icon", name: "Vercel" },
            { icon: "logos:postman-icon", name: "Postman" },
            { icon: "logos:visual-studio-code", name: "VS Code" },
        ],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col mb-12">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-blue-500 font-medium tracking-wide text-xs mb-3 block"
                    >
                        Skills
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold tracking-tight"
                    >
                        Technical <span className="gradient-text">Expertise.</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {skillCategories.map((cat, idx) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="premium-card p-6 flex flex-col"
                        >
                            <h3 className="text-base font-bold mb-6 text-blue-500 uppercase tracking-wider">{cat.title}</h3>
                            <div className="grid grid-cols-2 gap-5">
                                {cat.skills.map((skill) => (
                                    <div key={skill.name} className="flex flex-col items-center group">
                                        <div className="w-16 h-16 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center mb-3 transition-all duration-300 group-hover:shadow-md hover:border-slate-200 dark:hover:border-slate-600">
                                            <Icon icon={skill.icon} width="32" height="32" />
                                        </div>
                                        <span className="text-xs font-semibold text-slate-500 transition-colors text-center">
                                            {skill.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                <ScrollIcon href="#projects" label="Projects" />
            </div>
        </section>
    );
}
