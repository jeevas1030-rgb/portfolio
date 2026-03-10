"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import ScrollIcon from "./ScrollIcon";
import { useState, useEffect } from "react";

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const roles = ["Software Developer", "Fullstack Developer", "Java Developer"];
    const typingSpeed = isDeleting ? 50 : 100;

    useEffect(() => {
        const currentRole = roles[roleIndex];
        const timer = setTimeout(() => {
            if (!isDeleting) {
                setDisplayText(currentRole.substring(0, displayText.length + 1));
                if (displayText.length === currentRole.length) {
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                setDisplayText(currentRole.substring(0, displayText.length - 1));
                if (displayText.length === 0) {
                    setIsDeleting(false);
                    setRoleIndex((roleIndex + 1) % roles.length);
                }
            }
        }, typingSpeed);

        return () => clearTimeout(timer);
    }, [displayText, isDeleting, roleIndex]);

    return (
        <section id="home" className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden">
            <div className="mesh-bg">
                <div className="mesh-blob bg-blue-400/20 top-[-10%] left-[-10%]" />
                <div className="mesh-blob bg-sky-300/15 bottom-[-10%] right-[-10%]" />
                <div className="mesh-blob bg-blue-200/10 top-[20%] right-[10%] [animation-delay:2s]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full premium-glass mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            <span className="text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">Available for Hiring</span>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
                            <span className="text-slate-500 block text-lg md:text-xl mb-3 font-medium tracking-wide">Hello, I'm</span>
                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                                className="block font-bold text-slate-800 dark:text-white"
                            >
                                Jeevanantham S
                            </motion.span>
                        </h1>

                        <div className="h-10 mb-8">
                            <p className="text-2xl md:text-4xl font-bold text-blue-500 flex items-center gap-3">
                                {displayText}
                                <span className="inline-block w-[3px] h-[24px] md:h-[32px] bg-blue-500 animate-pulse" />
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4 items-center">
                            <a href="#projects" className="btn-premium flex items-center gap-2 text-sm">
                                View Portfolio <ArrowRight className="w-4 h-4" />
                            </a>

                            <div className="flex items-center gap-4">
                                <a href="https://github.com/Jeeva1121" target="_blank" className="text-slate-400 hover:text-blue-500 transition-colors">
                                    <Github className="w-6 h-6" />
                                </a>
                                <a href="https://www.linkedin.com/in/jeevanantham5b2a19324" target="_blank" className="text-slate-400 hover:text-blue-500 transition-colors">
                                    <Linkedin className="w-6 h-6" />
                                </a>
                                <a href="mailto:jeevanantham1035@gmail.com" className="text-slate-400 hover:text-blue-500 transition-colors">
                                    <Mail className="w-6 h-6" />
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative z-10 rounded-3xl overflow-hidden group">
                            <div className="absolute inset-0 bg-linear-to-tr from-blue-500/10 to-transparent z-10 pointer-events-none group-hover:opacity-0 transition-opacity" />
                            <Image
                                src="/image.png"
                                alt="Jeevanantham S"
                                width={800}
                                height={800}
                                priority
                                className="w-full h-auto object-contain drop-shadow-[0_20px_40px_rgba(37,99,235,0.15)] transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                <ScrollIcon href="#about" label="About" />
            </div>
        </section>
    );
}
