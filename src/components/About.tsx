"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";
import ScrollIcon from "./ScrollIcon";

export default function About() {
    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mb-12">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-blue-500 font-medium tracking-wide text-xs mb-3 block"
                    >
                        About Me
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold tracking-tight mb-6"
                    >
                        Turning logic into <span className="gradient-text">interfaces.</span>
                    </motion.h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 mb-10 max-w-xl leading-relaxed">
                            I'm a Software Developer with a passion for building high-performance, user-centric applications. Bridging the gap between complex logic and seamless UI.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-blue-500 rounded-xl">
                                    <GraduationCap className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold">Education</h3>
                            </div>

                            <div className="space-y-4">
                                {[
                                    {
                                        school: "Jansons Institute of Technology",
                                        period: "2022 - 2026",
                                        degree: "B.E. Computer Science and Engineering",
                                        status: "8.01 CGPA"
                                    }
                                ].map((edu, i) => (
                                    <div key={i} className="premium-card p-6 group hover:border-slate-200 dark:hover:border-slate-600">
                                        <div className="flex justify-between items-start mb-3">
                                            <h4 className="text-lg font-bold transition-colors">{edu.school}</h4>
                                            <span className="text-xs font-semibold text-blue-500 bg-blue-50 dark:bg-blue-500/10 px-3 py-1 rounded-full whitespace-nowrap ml-4">
                                                {edu.period}
                                            </span>
                                        </div>
                                        <p className="text-slate-500 dark:text-slate-400 text-base mb-2">{edu.degree}</p>
                                        <span className="text-sm font-medium text-slate-400 dark:text-slate-500">{edu.status}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <div className="space-y-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-sky-500 rounded-xl">
                                <Briefcase className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold">Experience</h3>
                        </div>

                        <div className="space-y-4">
                            {[
                                {
                                    company: "SUVID Solutions",
                                    role: "Full Stack Intern",
                                    duration: "Jun 2025 – Nov 2025",
                                    desc: "Developed and maintained full-stack internal tools with API integrations."
                                },
                                {
                                    company: "Smaaple Info Solutions",
                                    role: "Web Intern",
                                    duration: "Feb 2024",
                                    desc: "Learned core web technologies and modern development workflows."
                                }
                            ].map((exp, i) => (
                                <div key={i} className="premium-card p-6 group hover:border-slate-200 dark:hover:border-slate-600">
                                    <div className="flex justify-between items-start mb-3">
                                        <h4 className="text-lg font-bold transition-colors">{exp.company}</h4>
                                        <span className="text-xs font-semibold text-sky-500 bg-sky-50 dark:bg-sky-500/10 px-3 py-1 rounded-full whitespace-nowrap ml-4">
                                            {exp.duration}
                                        </span>
                                    </div>
                                    <p className="text-slate-500 dark:text-slate-400 text-base mb-2">{exp.role}</p>
                                    <p className="text-sm font-medium text-slate-400 leading-relaxed">{exp.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                <ScrollIcon href="#skills" label="Skills" />
            </div>
        </section>
    );
}
