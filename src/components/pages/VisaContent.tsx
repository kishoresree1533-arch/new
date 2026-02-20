"use client";
import { motion } from "framer-motion";
import { FileText, Clock, CheckCircle, HelpCircle } from "lucide-react";

export default function VisaContent() {
    const visaTypes = [
        { title: "Tourist Visa", duration: "30 or 60 Days", docs: "Passport, Photo", timeline: "48-72 Hours" },
        { title: "Transit Visa", duration: "48 or 96 Hours", docs: "Passport, Ticket", timeline: "24 Hours" },
        { title: "Express Visa", duration: "As per requirement", docs: "Passport, Photo", timeline: "Under 12 Hours" },
        { title: "Long Term", duration: "2-year Residency", docs: "Business/Family related", timeline: "2-3 Weeks" }
    ];

    return (
        <section className="py-24 bg-night">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="section-title mb-6">UAE VISA <span className="text-gold">SOLUTIONS</span></h2>
                        <p className="text-white/70 text-lg leading-relaxed mb-6">
                            Navigating visa requirements shouldn't be a challenge. We provide comprehensive assistance for all types of UAE visas, ensuring a smooth and successful application process for solo travelers, families, and business professionals.
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-white/50 text-sm font-condensed tracking-widest uppercase">
                                <CheckCircle size={16} className="text-gold" /> Government Approved Agency
                            </div>
                            <div className="flex items-center gap-3 text-white/50 text-sm font-condensed tracking-widest uppercase">
                                <CheckCircle size={16} className="text-gold" /> High Success Rate
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        className="glass-card p-10 bg-gold/5 border-gold/20"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-gold font-display text-xl mb-6 uppercase tracking-widest">Document Requirements</p>
                        <ul className="space-y-4 mb-8">
                            {[
                                "Valid Passport (6 months validity)",
                                "Recent Passport-size Photograph",
                                "Round Trip Flight Ticket",
                                "Hotel Confirmation / Host Address"
                            ].map(doc => (
                                <li key={doc} className="flex gap-3 text-white/70 text-sm">
                                    <div className="min-w-[6px] h-[6px] rounded-full bg-gold mt-2" /> {doc}
                                </li>
                            ))}
                        </ul>
                        <button className="btn-gold w-full flex items-center justify-center gap-2">
                            <FileText size={16} /> Apply for Visa Now
                        </button>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {visaTypes.map((v, i) => (
                        <motion.div
                            key={v.title}
                            className="glass-card p-8 border-white/5 hover:border-gold/30 transition-colors"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <h3 className="text-2xl font-display text-white mb-4 uppercase tracking-tighter">{v.title}</h3>
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-[11px] tracking-widest uppercase">
                                    <span className="text-white/30">Duration</span>
                                    <span className="text-gold">{v.duration}</span>
                                </div>
                                <div className="flex justify-between text-[11px] tracking-widest uppercase">
                                    <span className="text-white/30">Timeline</span>
                                    <span className="text-gold">{v.timeline}</span>
                                </div>
                            </div>
                            <p className="text-white/40 text-xs font-body mb-6">Docs: {v.docs}</p>
                            <button className="text-[11px] text-white/80 border-b border-gold/40 pb-1 hover:text-gold transition-colors font-condensed tracking-widest uppercase">Learn More</button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
