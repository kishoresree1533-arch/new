"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Clock, Users, ArrowRight, Tag } from "lucide-react";

export default function PackageContent() {
    const packages = [
        { title: "Dubai Luxury Weekend", days: "3 Days", type: "Luxury", price: "AED 2,499", img: "https://images.unsplash.com/photo-1546412414-8035e1776c9a?auto=format&fit=crop&w=800&q=80" },
        { title: "UAE Explorer", days: "7 Days", type: "Family", price: "AED 5,999", img: "https://images.unsplash.com/photo-1570161405063-4467389140f0?auto=format&fit=crop&w=800&q=80" },
        { title: "Desert & City Escape", days: "5 Days", type: "Adventure", price: "AED 3,799", img: "https://images.unsplash.com/photo-1451187530230-b230eb73918a?auto=format&fit=crop&w=800&q=80" }
    ];

    return (
        <section className="py-24 bg-night">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                        <h2 className="section-title">CHOOSE YOUR <span className="text-gold">PACKAGE</span></h2>
                        <div className="divider-gold mt-4" />
                    </motion.div>
                    <div className="flex gap-4">
                        {["All", "Luxury", "Budget", "Family"].map(f => (
                            <button key={f} className="font-condensed text-[11px] tracking-widest uppercase text-white/40 hover:text-gold transition-colors">{f}</button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {packages.map((pkg, i) => (
                        <motion.div
                            key={pkg.title}
                            className="group relative h-[450px] rounded-2xl overflow-hidden cursor-pointer"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10 }}
                        >
                            <Image src={pkg.img} alt={pkg.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" />
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gold/10" />

                            <div className="absolute bottom-0 left-0 right-0 p-8 z-10">
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="bg-gold text-night font-bold text-[9px] px-2 py-1 rounded uppercase tracking-tighter">{pkg.type}</span>
                                    <span className="text-white/60 text-[10px] uppercase tracking-widest flex items-center gap-1"><Clock size={12} /> {pkg.days}</span>
                                </div>
                                <h3 className="text-3xl font-display text-white mb-6 leading-none">{pkg.title}</h3>
                                <div className="flex items-center justify-between pt-6 border-t border-white/10">
                                    <div className="flex flex-col">
                                        <span className="text-white/40 text-[9px] uppercase tracking-widest">Starting from</span>
                                        <span className="text-gold font-display text-2xl tracking-wide">{pkg.price}</span>
                                    </div>
                                    <motion.div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-night" whileHover={{ scale: 1.1 }}>
                                        <ArrowRight size={20} />
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
