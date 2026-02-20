"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function BrandPhilosophy() {
    return (
        <section className="min-h-screen flex items-center py-20 bg-white relative overflow-hidden">
            <div className="max-w-[1600px] mx-auto px-6 lg:px-12 w-full">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <span className="text-gold font-condensed tracking-[0.4em] text-[11px] uppercase font-bold block mb-4">
                            Luxury Experience
                        </span>
                        <h2 className="text-night font-serif italic text-6xl md:text-8xl leading-tight mb-8">
                            A Moment <br /> in Time
                        </h2>
                        <blockquote className="text-black/60 text-2xl md:text-3xl font-body leading-relaxed border-l-4 border-gold pl-10 py-4 mb-8">
                            &quot;The true essence of travel is not just the destination, but the luxury of peace.&quot;
                        </blockquote>
                        <div className="flex gap-12">
                            <div>
                                <h4 className="text-gold font-sans font-black text-4xl mb-1">Curated</h4>
                                <p className="text-black/30 uppercase tracking-widest text-[10px] font-bold">Excellence</p>
                            </div>
                            <div>
                                <h4 className="text-night font-sans font-black text-4xl mb-1">Elite</h4>
                                <p className="text-black/30 uppercase tracking-widest text-[10px] font-bold">Lifestyle</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative aspect-square rounded-[60px] overflow-hidden"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80"
                            alt="Luxury Experience"
                            fill
                            className="object-cover transition-transform duration-1000 hover:scale-110"
                        />
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 pt-24 border-t border-black/5">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-black/20 font-condensed tracking-[0.3em] text-[10px] uppercase font-bold block mb-4">
                            Brand Philosophy
                        </span>
                        <h3 className="text-night font-sans text-[48px] font-black leading-[0.9] mb-8 uppercase italic">
                            Beyond The <br />
                            <span className="text-gold not-italic">Ordinary.</span>
                        </h3>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="md:col-span-2 flex flex-col md:flex-row gap-12 md:items-end"
                    >
                        <p className="text-black/60 text-lg leading-relaxed max-w-xl">
                            At Aerosafe, we believe every journey should be a signature moment. We bridge the gap between simple transportation and immersive storytelling.
                        </p>

                        <div className="grid grid-cols-2 gap-10">
                            <div>
                                <h5 className="text-night font-bold text-[13px] uppercase tracking-widest mb-3">Heritage</h5>
                                <p className="text-black/40 text-[13px] leading-relaxed">Rooted in the UAE, expanding to the world.</p>
                            </div>
                            <div>
                                <h5 className="text-night font-bold text-[13px] uppercase tracking-widest mb-3">Modernity</h5>
                                <p className="text-black/40 text-[13px] leading-relaxed">Digital ease, human touch, elite fleet.</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
