"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navItems = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}>
            <div className="container mx-auto px-6">
                <div className={`mx-auto max-w-5xl rounded-2xl px-6 py-3 transition-all duration-500 flex items-center justify-between ${scrolled ? "premium-glass shadow-md" : "bg-transparent"}`}>
                    <a href="#" className="font-bold text-2xl tracking-tight text-slate-800 dark:text-white">
                        Portfolio<span className="text-blue-500">.</span>
                    </a>

                    <div className="hidden md:flex items-center gap-6">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className="font-medium text-sm text-slate-500 hover:text-blue-500 transition-colors"
                            >
                                {item.name}
                            </a>
                        ))}
                        <div className="h-5 w-px bg-slate-200 dark:bg-slate-700" />
                        <ThemeToggle />
                        <a href="#contact" className="px-5 py-2 bg-blue-500 text-white text-xs font-medium rounded-xl hover:bg-blue-600 transition-all shadow-sm">
                            Hire Me
                        </a>
                    </div>

                    <div className="md:hidden flex items-center gap-3">
                        <ThemeToggle />
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 text-slate-700 dark:text-white"
                        >
                            {mobileMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="fixed inset-0 top-[72px] z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl md:hidden"
                    >
                        <div className="flex flex-col items-center justify-center h-full gap-8">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="font-medium text-2xl text-slate-700 dark:text-white hover:text-blue-500 transition-colors"
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
