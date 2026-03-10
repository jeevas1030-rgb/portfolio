"use client";

import { motion } from "framer-motion";
import { Mail, Send, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("sending");

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch("https://formspree.io/f/mqakoene", {
                method: "POST",
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setStatus("sent");
                form.reset();
                setTimeout(() => setStatus("idle"), 5000);
            } else {
                setStatus("error");
                setTimeout(() => setStatus("idle"), 3000);
            }
        } catch {
            setStatus("error");
            setTimeout(() => setStatus("idle"), 3000);
        }
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col mb-12">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-blue-500 font-medium tracking-wide text-xs mb-3 block"
                    >
                        Contact
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold tracking-tight"
                    >
                        Let's <span className="gradient-text">Connect.</span>
                    </motion.h2>
                </div>

                <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-bold mb-6">
                            Ready whenever <span className="text-blue-500">you are.</span>
                        </h3>
                        <p className="text-lg text-slate-500 dark:text-slate-400 mb-12 leading-relaxed">
                            Have a project in mind? Let's connect and make it happen. My inbox is always open.
                        </p>

                        <div className="space-y-6">
                            {[
                                { icon: <Mail className="w-5 h-5" />, label: "Email", value: "jeevanantham1035@gmail.com", color: "text-blue-500" },
                                { icon: <MapPin className="w-5 h-5" />, label: "Location", value: "Tamil Nadu, India", color: "text-sky-500" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-6">
                                    <div className={`w-14 h-14 bg-white dark:bg-slate-800 shadow-sm rounded-xl flex items-center justify-center ${item.color} border border-slate-100 dark:border-slate-700 transition-transform hover:scale-105 duration-300`}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <div className="text-xs font-semibold text-slate-400 mb-1">{item.label}</div>
                                        <div className="text-base font-bold text-slate-700 dark:text-slate-200">{item.value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="premium-card p-8 md:p-10"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-slate-500 ml-1">Full Name</label>
                                    <input
                                        required
                                        name="name"
                                        className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-3 rounded-xl outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-500/20 transition-all text-sm font-normal"
                                        placeholder="Your name..."
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-slate-500 ml-1">Email Address</label>
                                    <input
                                        required
                                        name="email"
                                        type="email"
                                        className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-3 rounded-xl outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-500/20 transition-all text-sm font-normal"
                                        placeholder="you@email.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-medium text-slate-500 ml-1">Message</label>
                                <textarea
                                    required
                                    name="message"
                                    rows={5}
                                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-3 rounded-xl outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-500/20 transition-all text-sm font-normal resize-none"
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === "sending" || status === "sent"}
                                className={`w-full py-3.5 text-sm font-medium flex items-center justify-center gap-3 rounded-xl transition-all duration-500 ${status === "sent"
                                    ? "bg-emerald-500 text-white"
                                    : status === "error"
                                        ? "bg-red-500 text-white"
                                        : "bg-blue-500 text-white hover:bg-blue-600 shadow-sm hover:shadow-md"
                                    }`}
                            >
                                {status === "idle" && (
                                    <>
                                        <span>Send Message</span>
                                        <Send className="w-4 h-4" />
                                    </>
                                )}
                                {status === "sending" && "Sending..."}
                                {status === "sent" && "✓ Message Sent!"}
                                {status === "error" && "Failed — Try Again"}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
