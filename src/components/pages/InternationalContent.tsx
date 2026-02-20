"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Globe, Plane, Star, ArrowUpRight } from "lucide-react";

export default function InternationalContent() {
    const regions = [
        { title: "Europe", countries: ["Switzerland", "France", "Italy", "UK"], count: "42 Packages", img: "https://images.unsplash.com/photo-1491557345352-5929e343d421?auto=format&fit=crop&w=800&q=80" },
        { title: "Asia", countries: ["Japan", "Thailand", "Bali", "Vietnam"], count: "38 Packages", img: "https://images.unsplash.com/photo-1540959733332-e94e270b280c?auto=format&fit=crop&w=800&q=80" },
        { title: "Americas", countries: ["USA", "Canada", "Brazil"], count: "25 Packages", img: "https://images.unsplash.com/photo-1534050359320-02900022631d?auto=format&fit=crop&w=800&q=80" },
        { title: "Africa", countries: ["Kenya", "Egypt", "Morocco"], count: "14 Packages", img: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80" }
    ];

    return (
        <section className="py-24 bg-night">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24 items-center">
                    <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                        <h2 className="section-title">GLOBAL <span className="text-gold">ADVENTURES</span></h2>
                        <p className="text-white/70 text-lg leading-relaxed mt-6 mb-8">
                            While we take pride in our UAE roots, our passion for travel knows no borders. Our international division offers bespoke travel experiences to the world's most desired destinations, meticulously planned from Dubai.
                        </p>
                        <div className="flex gap-10">
                            <div>
                                <p className="text-gold font-display text-4xl leading-none">50+</p>
                                <p className="text-white/40 text-[10px] uppercase tracking-widest mt-2">Countries</p>
                            </div>
                            <div>
                                <p className="text-gold font-display text-4xl leading-none">200+</p>
                                <p className="text-white/40 text-[10px] uppercase tracking-widest mt-2">Destinations</p>
                            </div>
                        </div>
                    </motion.div>
                    <div className="relative h-[400px] rounded-3xl overflow-hidden border border-gold/10">
                        <Image src="https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1200&q=80" alt="World map" fill className="object-cover" />
                        <div className="absolute inset-0 bg-gold/10" />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {regions.map((region, i) => (
                        <motion.div
                            key={region.title}
                            className="group relative h-96 rounded-xl overflow-hidden cursor-pointer"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Image src={region.img} alt={region.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-night to-transparent opacity-80" />
                            <div className="absolute top-4 right-4 bg-night/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-gold/20 text-gold text-[9px] uppercase tracking-widest">
                                {region.count}
                            </div>
                            <div className="absolute inset-x-0 bottom-0 p-6">
                                <h3 className="text-2xl font-display text-white mb-2 uppercase tracking-widest">{region.title}</h3>
                                <div className="flex flex-wrap gap-x-3 gap-y-1">
                                    {region.countries.map(c => <span key={c} className="text-white/40 text-[10px] uppercase tracking-widest">{c}</span>)}
                                </div>
                                <motion.div className="mt-4 flex items-center gap-2 text-gold text-[10px] uppercase tracking-[0.2em] font-bold opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                                    View Region <ArrowUpRight size={14} />
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
