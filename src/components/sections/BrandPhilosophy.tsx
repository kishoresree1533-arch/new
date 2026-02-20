"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Sparkles, Quote } from "lucide-react";

export default function BrandPhilosophy() {
    return (
        <section className="relative py-12 md:py-20 bg-white overflow-hidden">
            {/* Subtle background texture/elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/[0.02] -z-10" />

            <div className="max-w-[1600px] mx-auto px-6 lg:px-20 relative z-10 w-full">

                {/* ── MAIN CONTENT GRID ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-32 items-center">

                    {/* Left: Text Content (Span 7) - Elegant and Spacious */}
                    <motion.div
                        className="lg:col-span-7 space-y-12"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                    >
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <span className="text-gold font-condensed tracking-[0.6em] text-[10px] uppercase font-bold px-4 py-1.5 bg-gold/5 rounded-full">
                                    Our Core Essence
                                </span>
                                <div className="h-[1px] flex-1 bg-black/5" />
                            </div>
                            <h2 className="text-night font-serif italic text-[55px] md:text-[85px] xl:text-[105px] font-medium leading-[0.9] tracking-tight">
                                A Moment <br />
                                <span className="text-gold not-italic font-sans font-black uppercase tracking-tighter block mt-2">in time.</span>
                            </h2>
                        </div>

                        <div className="relative group pl-12 border-l-2 border-gold/20">
                            <Quote className="absolute -left-3 -top-2 text-gold/10 scale-[3] pointer-events-none" />
                            <blockquote className="text-black/70 text-2xl md:text-3xl font-light leading-relaxed max-w-xl italic font-serif">
                                &quot;The true essence of travel is not just the destination, but the luxury of peace.&quot;
                            </blockquote>
                        </div>

                        <div className="flex flex-wrap gap-20 pt-4">
                            <div className="group cursor-default">
                                <h4 className="text-gold font-sans font-black text-5xl mb-1 tracking-tighter hover:scale-105 transition-transform origin-left">Curated</h4>
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-[1px] bg-gold/30 group-hover:w-10 transition-all" />
                                    <p className="text-black/30 uppercase tracking-[0.3em] text-[9px] font-extrabold">Excellence</p>
                                </div>
                            </div>
                            <div className="group cursor-default">
                                <h4 className="text-night font-sans font-black text-5xl mb-1 tracking-tighter group-hover:text-gold transition-colors">Elite</h4>
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-[1px] bg-black/10 group-hover:bg-gold/30 group-hover:w-10 transition-all" />
                                    <p className="text-black/30 uppercase tracking-[0.3em] text-[9px] font-extrabold">Lifestyle</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Focused Image (Span 5) - Reduced size with premium frame */}
                    <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            className="relative w-full max-w-[440px]"
                        >
                            {/* Decorative Background Accents */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/5 rounded-full blur-3xl opacity-60" />
                            <div className="absolute -bottom-10 -left-10 w-48 h-48 border border-gold/10 rounded-full scale-0 transition-transform duration-1000 -z-10" />

                            {/* The Stylized Frame */}
                            <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-[40px_60px_100px_rgba(0,0,0,0.06)] border-[12px] border-white ring-1 ring-black/5">
                                <Image
                                    src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=90"
                                    alt="Luxury Experience"
                                    fill
                                    className="object-cover transition-transform duration-1000 hover:scale-110"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-40" />
                            </div>

                            {/* Floating Premium Badge */}
                            <motion.div
                                animate={{ y: [0, -12, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-black/5 flex items-center gap-5 z-20"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-gold flex items-center justify-center text-white shadow-lg shadow-gold/30">
                                    <Sparkles size={28} />
                                </div>
                                <div className="pr-4">
                                    <span className="block text-[10px] uppercase tracking-[0.2em] font-black text-gold mb-0.5">ESTABLISHED</span>
                                    <span className="block text-night font-bold text-[16px] tracking-tight whitespace-nowrap">Premier Hospitality</span>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>

                </div>

                {/* ── LOWER SECTION: Elegant Details ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-32 md:mt-48 pt-20 border-t border-black/5 items-start">

                    <motion.div
                        className="lg:col-span-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-black/10 font-sans tracking-[0.5em] text-[10px] uppercase font-bold block mb-4">
                            Beyond Dimensions
                        </span>
                        <h3 className="text-night font-sans text-[40px] font-black leading-[1] mb-8 uppercase tracking-tighter">
                            Beyond The <br />
                            <span className="text-gold italic font-serif lowercase tracking-normal font-medium">Ordinary.</span>
                        </h3>
                    </motion.div>

                    <motion.div
                        className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-16"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <p className="text-black/50 text-[19px] leading-relaxed font-light font-body">
                            <span className="text-gold font-black text-5xl float-left mr-3 -mt-2 leading-none">A</span>t Aerosafe, we believe every journey should be a signature moment. We bridge the gap between simple transportation and immersive storytelling, ensuring your presence is felt before you even arrive.
                        </p>

                        <div className="grid grid-cols-2 gap-8 pt-2">
                            <div className="space-y-3">
                                <h5 className="text-night font-bold text-[11px] uppercase tracking-[0.2em] border-b border-gold/20 pb-2 w-fit">Heritage</h5>
                                <p className="text-black/40 text-[12px] leading-relaxed font-medium">
                                    Rooted in the UAE, expanding to the world.
                                </p>
                            </div>
                            <div className="space-y-3">
                                <h5 className="text-night font-bold text-[11px] uppercase tracking-[0.2em] border-b border-gold/20 pb-2 w-fit">Modernity</h5>
                                <p className="text-black/40 text-[12px] leading-relaxed font-medium">
                                    Digital ease, human touch, elite fleet.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
