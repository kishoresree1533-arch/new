"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CTASection() {
    const categories = [
        "UAE TOURS",
        "DESERT SAFARI",
        "UMRAH PACKAGES",
        "LUXURY FLEET",
        "VISA SERVICES"
    ];

    return (
        <section className="relative py-20 bg-night px-6 lg:px-12">
            <div className="max-w-[1500px] mx-auto relative min-h-[600px] md:min-h-[550px] rounded-[50px] overflow-hidden group shadow-2xl flex flex-col">

                {/* ── Background Image ── */}
                <Image
                    src="https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?q=80&w=2000&auto=format&fit=crop"
                    alt="Luxury Travel Background"
                    fill
                    className="object-cover opacity-40 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60" />

                <div className="relative h-full flex flex-col justify-between p-10 md:p-16 lg:p-20">

                    {/* ── Top Section ── */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="max-w-xl"
                        >
                            <h2 className="text-white font-sans text-[48px] md:text-[64px] lg:text-[72px] font-black uppercase leading-[0.9] tracking-tighter mb-8 shadow-sm">
                                Want a <br />
                                <span className="text-gold italic font-serif lowercase tracking-normal font-medium">Custom</span> <br />
                                Itinerary?
                            </h2>
                            <p className="text-white/50 text-lg md:text-xl font-light leading-relaxed max-w-md italic">
                                Our travel experts handle every detail so you can focus on the journey ahead.
                            </p>

                            {/* New features list */}
                            <div className="flex flex-wrap justify-between items-center py-10 border-t border-white/5 gap-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                                        <CheckCircle2 size={16} />
                                    </div>
                                    <span className="text-white/60 text-xs font-bold uppercase tracking-widest">Experience superior bespoke travel</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                                        <CheckCircle2 size={16} />
                                    </div>
                                    <span className="text-white/60 text-xs font-bold uppercase tracking-widest">150+ exclusive destinations per season</span>
                                </div>
                                <Link href="/contact" className="flex items-center gap-3 bg-white text-night px-8 py-4 rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-gold transition-colors">
                                    Get started <ArrowUpRight size={14} />
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex flex-col items-start lg:items-end justify-center"
                        >
                            <ul className="space-y-4 text-right">
                                {/* Updated sub-points */}
                                <li className="group/item overflow-hidden">
                                    <Link
                                        href="/contact"
                                        className="text-white/40 hover:text-gold font-condensed tracking-[0.3em] text-[15px] md:text-[18px] uppercase font-bold cursor-pointer transition-all duration-300 flex items-center justify-end gap-3"
                                    >
                                        <div className="w-0 h-[1px] bg-gold group-hover/item:w-8 transition-all duration-300" />
                                        Contact Expert
                                    </Link>
                                </li>
                                <li className="group/item overflow-hidden">
                                    <Link
                                        href="https://wa.me/971553550933"
                                        target="_blank"
                                        className="text-white/40 hover:text-gold font-condensed tracking-[0.3em] text-[15px] md:text-[18px] uppercase font-bold cursor-pointer transition-all duration-300 flex items-center justify-end gap-3"
                                    >
                                        <div className="w-0 h-[1px] bg-gold group-hover/item:w-8 transition-all duration-300" />
                                        WhatsApp Now
                                    </Link>
                                </li>
                            </ul>
                        </motion.div>
                    </div>

                    {/* ── Bottom Bar (The Signature Element) ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gold w-full py-6 md:py-8 px-8 md:px-14 rounded-[30px] flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl mt-16 md:mt-24"
                    >
                        <div className="text-night font-sans font-black text-xl md:text-2xl uppercase tracking-tighter text-center md:text-left">
                            Got a destination in need <br className="hidden md:block" />
                            of an expert?
                        </div>

                        <Link href="/contact">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-night text-gold px-10 py-5 rounded-2xl font-black uppercase text-[12px] tracking-[0.3em] flex items-center gap-4 group transition-colors hover:shadow-xl"
                            >
                                Schedule a Call
                                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
