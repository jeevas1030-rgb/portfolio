"use client";

import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import ScrollIcon from "./ScrollIcon";
import Image from "next/image";

const projects = [
    {
        title: "Hack@JIT 1.0",
        desc: "A full-stack hackathon management platform built for a real 24-hour college event featuring team registration, UPI payments, and automated notifications.",
        tech: ["React", "Node.js", "Firebase"],
        github: "https://github.com/hackjit01-hue/hackathon-hack-jit",
        live: "https://hackathon-hack-jit-1-0.vercel.app/",
        image: "/projects/hackjit.png",
    },
    {
        title: "WebCraft",
        desc: "A high-performance luxury agency landing page with a GPU-accelerated animation pipeline and 3D interactive galleries.",
        tech: ["Next.js", "Tailwind", "Framer Motion"],
        github: "https://github.com/Jeeva1121/Requirement-Page",
        live: "https://requirement-page.vercel.app/",
        image: "/projects/webcraft.png",
    },
    {
        title: "Lumina AI",
        desc: "A stateless RAG system using JIT context injection — documents are parsed on-the-fly and streamed to Groq's Llama 3 via SSE.",
        tech: ["Next.js", "React 19", "Groq"],
        github: "https://github.com/Jeeva1121/Portfolio",
        live: "https://rag-app-mu.vercel.app/",
        image: "/projects/lumina-ai.png",
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col mb-12">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-blue-500 font-medium tracking-wide text-xs mb-3 block"
                    >
                        Projects
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold tracking-tight"
                    >
                        Selected <span className="gradient-text">Works.</span>
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="premium-card group overflow-hidden flex flex-col h-full"
                        >
                            <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                                    <a href={project.github} target="_blank" className="p-2.5 bg-white/20 backdrop-blur-md rounded-xl text-white hover:bg-white hover:text-slate-800 transition-all">
                                        <Github className="w-4 h-4" />
                                    </a>
                                    <a href={project.live} target="_blank" className="p-2.5 bg-white/20 backdrop-blur-md rounded-xl text-white hover:bg-white hover:text-slate-800 transition-all">
                                        <ArrowUpRight className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>

                            <div className="p-8 flex flex-col grow">
                                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                                <p className="text-slate-500 dark:text-slate-400 mb-8 line-clamp-2 text-base leading-relaxed">
                                    {project.desc}
                                </p>

                                <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-700 flex flex-wrap gap-2">
                                    {project.tech.map((t) => (
                                        <span key={t} className="px-3 py-1 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 rounded-full">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                <ScrollIcon href="#certifications" label="Certificates" />
            </div>
        </section>
    );
}
