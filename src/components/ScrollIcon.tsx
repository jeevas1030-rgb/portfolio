"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface ScrollIconProps {
    href: string;
    label: string;
}

export default function ScrollIcon({ href, label }: ScrollIconProps) {
    return (
        <div className="hidden md:flex flex-col items-center gap-2">
            <a
                href={href}
                className="group relative flex flex-col items-center"
                aria-label={label}
            >
                <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center bg-white dark:bg-slate-800 text-blue-500 border border-slate-100 dark:border-slate-700 transition-all duration-300 group-hover:bg-blue-500 group-hover:text-white group-hover:scale-110 shadow-sm mb-1.5"
                >
                    <ChevronDown className="w-5 h-5 stroke-[2.5px]" />
                </motion.div>
            </a>
        </div>
    );
}
