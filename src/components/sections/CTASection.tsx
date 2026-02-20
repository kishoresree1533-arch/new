"use client";
import { motion } from "framer-motion";
import { MessageSquare, ArrowRight, CheckCircle2 } from "lucide-react";

export default function CTASection() {
    return (
        <section className="min-h-screen flex items-center py-20 bg-night relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(201,151,58,0.1),transparent_50%)]" />

            <div className="max-w-[1600px] mx-auto px-6 lg:px-12 relative z-10 w-full">
                <div className="bg-[#0A0D14] border border-white/5 rounded-[60px] p-12 md:p-16 overflow-hidden relative shadow-2xl">

                    {/* Decorative Blur */}
                    <div className="absolute -top-40 -left-40 w-96 h-96 bg-gold/10 blur-[120px] rounded-full" />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="text-gold font-condensed tracking-[0.4em] text-[11px] uppercase font-bold block mb-6"
                            >
                                Tailor-Made Holidays
                            </motion.span>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-white font-sans text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-8"
                            >
                                Want a <br />
                                <span className="text-gold italic font-serif font-medium lowercase tracking-normal">Custom</span> <br />
                                Itinerary?
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-white/40 text-lg leading-relaxed mb-12 max-w-md font-body"
                            >
                                Whether it's a private yacht party, a desert adventure, or a luxury shopping tour, we can build it exactly how you want it.
                            </motion.p>

                            <div className="space-y-4 mb-12">
                                <div className="flex items-center gap-3 text-white/60">
                                    <CheckCircle2 size={18} className="text-gold" />
                                    <span className="text-sm font-bold uppercase tracking-widest leading-none">Experience superior bespoke travel</span>
                                </div>
                                <div className="flex items-center gap-3 text-white/40">
                                    <div className="w-1.5 h-1.5 rounded-full bg-gold/50" />
                                    <span className="text-[12px] uppercase tracking-wider">150+ exclusive destinations per season.</span>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="bg-white/[0.02] border border-white/10 p-12 rounded-[40px] backdrop-blur-3xl text-center"
                            >
                                <div className="w-20 h-20 bg-green-500/20 rounded-3xl flex items-center justify-center text-green-500 mx-auto mb-8 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                                    <MessageSquare size={40} />
                                </div>
                                <h3 className="text-white font-sans text-3xl font-black mb-4 uppercase tracking-tight">Contact Expert</h3>
                                <p className="text-white/30 text-sm mb-10 uppercase tracking-widest font-bold">Get started within minutes</p>

                                <div className="space-y-4">
                                    <button className="w-full py-6 bg-white text-night font-black uppercase text-[12px] tracking-[0.4em] rounded-full hover:bg-gold transition-colors flex items-center justify-center gap-4 group">
                                        WhatsApp Now <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                                    </button>
                                    <button className="w-full py-6 border border-white/10 text-white font-bold uppercase text-[11px] tracking-[0.3em] rounded-full hover:bg-white/5 transition-colors">
                                        View All Packages
                                    </button>
                                </div>
                            </motion.div>

                            {/* Decorative Floating Label */}
                            <div className="absolute -top-6 -right-6 bg-gold text-night px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-widest shadow-2xl rotate-12">
                                Global Network
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
