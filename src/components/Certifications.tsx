"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Icon } from "@iconify/react";
import ScrollIcon from "./ScrollIcon";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";

const certs = [
    {
        name: "Frontend Web Developer",
        issuer: "Udemy",
        logo: "logos:udemy-icon",
        pdfUrl: "https://drive.google.com/file/d/1gyNR0LGL2TZK0lkLkopBg9WaId51SfEs/view"
    },
    {
        name: "OCI AI Foundations",
        issuer: "Oracle University",
        customLogo: (
            <svg viewBox="0 0 24 24" className="w-8 h-8" xmlns="http://www.w3.org/2000/svg">
                <path fill="#ea1b22" d="M10.4 12.46h1.55l-.82-1.32-1.5 2.39h-.69l1.83-2.87c.08-.12.21-.19.36-.19s.28.07.35.18l1.84 2.81h-.69l-.32-.53h-1.57l-.34-.53Zm7.12.53v-2.49h-.58v2.73c0 .08.03.15.08.21.06.05.13.08.22.08h2.65l.34-.53h-2.71ZM7.89 12.55c.57 0 1.02-.46 1.02-1.02s-.46-1.02-1.02-1.02H5.34v3h.58v-2.49h1.93c.27 0 .49.22.49.49s-.22.49-.49.49l-1.64 0 1.74 1.51h.85l-1.17-.98h.27Zm-6.13.98c-.83 0-1.51-.68-1.51-1.51s.68-1.51 1.51-1.51h1.76c.83 0 1.51.68 1.51 1.51s-.68 1.51-1.51 1.51H1.76Zm1.72-.53c.54 0 .98-.44.98-.98s-.44-.98-.98-.98H1.8c-.54 0-.98.44-.98.98s.44.98.98.98h1.68ZM14.53 13.53c-.83 0-1.51-.68-1.51-1.51s.68-1.51 1.51-1.51h2.09l-.34.53h-1.71c-.54 0-.98.44-.98.98s.44.98.98.98h2.1l-.34.53h-1.79Zm7.12-.53c-.45 0-.83-.3-.94-.71h2.49l.34-.53h-2.83c.12-.41.5-.71.94-.71h1.71l.35-.53h-2.06c-.84 0-1.51.68-1.51 1.51s.68 1.51 1.51 1.51h1.79l.34-.53h-2.1Z" />
            </svg>
        ),
        pdfUrl: "https://drive.google.com/file/d/1PgP82LdPdiNFr3V8UF0ns2KnGRRMa5Zz/view"
    },
    {
        name: "Java Programming",
        issuer: "Infosys",
        imagePath: "/certifications/infosys-logo.png",
        pdfUrl: "https://drive.google.com/file/d/1oQTJBOxSu6jdFxMmsdVQLiyLfK6dlbs_/view"
    },
    {
        name: "Software Engineering",
        issuer: "Accenture",
        customLogo: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
                <path d="m0.66 16.95 13.242-4.926L0.66 6.852V0l22.68 9.132v5.682L0.66 24Z" fill="#a100ff" />
            </svg>
        ),
        pdfUrl: "https://drive.google.com/file/d/1LE1fwcNyFXeC6E4RsSw_8jtiBRMS2rG0/view"
    },
    {
        name: "Java Full Stack",
        issuer: "Wipro",
        imagePath: "/certifications/wipro-brand.png",
        pdfUrl: "https://drive.google.com/file/d/1i10fIVx8Gn90hzNTY00IqIXx0Z60RgVB/view"
    },
    {
        name: "AI Agents Intensive",
        issuer: "Google & Kaggle",
        logo: "logos:google-icon",
        pdfUrl: "https://drive.google.com/file/d/1CsUkx3g3xD_gJAl0Unsd_OUfGnguo80n/view"
    },
];

export default function Certifications() {
    const [emblaRef] = useEmblaCarousel({
        align: "start",
        dragFree: true,
        containScroll: "trimSnaps"
    });

    return (
        <section id="certifications" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col mb-12">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-blue-500 font-medium tracking-wide text-xs mb-3 block"
                    >
                        Certifications
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold tracking-tight"
                    >
                        Professional <span className="gradient-text">Credentials.</span>
                    </motion.h2>
                </div>

                <div className="overflow-hidden -mx-6 px-6" ref={emblaRef}>
                    <div className="flex gap-5 pb-6" style={{ touchAction: 'pan-y' }}>
                        {certs.map((cert, idx) => (
                            <motion.div
                                key={cert.name}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.08 }}
                                viewport={{ once: true }}
                                className="flex-[0_0_280px] md:flex-[0_0_340px] min-w-0"
                            >
                                <div className="premium-card p-6 h-full flex flex-col group hover:border-slate-200 dark:hover:border-slate-600">
                                    <div className="mb-6">
                                        <div className="flex items-start justify-between mb-5">
                                            <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 transition-shadow group-hover:shadow-md">
                                                {cert.imagePath ? (
                                                    <div className="relative w-8 h-8">
                                                        <Image src={cert.imagePath} alt={cert.issuer} fill className="object-contain" />
                                                    </div>
                                                ) : cert.customLogo ? (
                                                    cert.customLogo
                                                ) : (
                                                    <Icon icon={cert.logo!} width="32" height="32" className="transition-colors" />
                                                )}
                                            </div>
                                            <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-100 dark:border-slate-700">
                                                Verified
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-bold mb-2 transition-colors leading-snug">
                                            {cert.name}
                                        </h3>
                                        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                                            {cert.issuer}
                                        </span>
                                    </div>

                                    <div className="mt-auto">
                                        <a
                                            href={cert.pdfUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-500 hover:text-blue-600 transition-colors"
                                        >
                                            View Certificate <ArrowUpRight className="w-3.5 h-3.5" />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                <ScrollIcon href="#contact" label="Contact" />
            </div>
        </section>
    );
}
