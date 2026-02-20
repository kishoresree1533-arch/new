"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const DESTINATIONS = [
    {
        id: 1,
        title: "Sahara Dawn",
        price: "55",
        image: "https://images.unsplash.com/photo-1509059852496-f3822ae057bf?q=80&w=2000",
    },
    {
        id: 2,
        title: "Oasis Mirage",
        price: "55",
        image: "https://images.unsplash.com/photo-1544145945-f904253d0c7b?q=80&w=2000",
    },
    {
        id: 3,
        title: "Crimson Dunes",
        price: "60",
        image: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?q=80&w=2000",
    }
];

export default function DestinationsSection() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-[1600px] mx-auto px-6 lg:px-12">

                {/* ─── HEADER AREA ─── */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div className="max-w-2xl">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block px-4 py-1.5 rounded-full border border-black/10 text-[12px] font-bold text-black/50 uppercase tracking-widest mb-4"
                        >
                            Our Destination
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-black font-sans text-[40px] md:text-[56px] leading-[1.1] font-bold tracking-tight"
                        >
                            Your Journey to the Perfect <br /> Destination Begins Here
                        </motion.h2>
                    </div>

                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-2 group"
                    >
                        <div className="px-6 py-3 border border-black rounded-full text-black text-[14px] font-bold tracking-tight group-hover:bg-black group-hover:text-white transition-all">
                            See All Destination
                        </div>
                        <div className="w-12 h-12 bg-night rounded-full flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-500">
                            <ArrowUpRight size={20} />
                        </div>
                    </motion.button>
                </div>

                {/* ─── CARDS GRID ─── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    {DESTINATIONS.map((dest, idx) => (
                        <motion.div
                            key={dest.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * idx }}
                            className="relative aspect-[4/5] rounded-[40px] overflow-hidden group cursor-pointer"
                        >
                            <Image
                                src={dest.image}
                                alt={dest.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            {/* Arrow Top Right */}
                            <div className="absolute top-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center text-black opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-xl">
                                <ArrowUpRight size={20} />
                            </div>

                            {/* Bottom Content */}
                            <div className="absolute bottom-10 left-10">
                                <h3 className="text-white text-2xl font-bold mb-1 tracking-tight">
                                    {dest.title}
                                </h3>
                                <p className="text-white/70 text-sm font-medium">
                                    <span className="text-white font-bold">${dest.price}</span> / per person
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* ─── NAVIGATION ─── */}
                <div className="flex justify-center gap-4">
                    <button className="w-12 h-12 border border-black/10 rounded-full flex items-center justify-center text-black/40 hover:border-black hover:text-black transition-all">
                        <ChevronLeft size={20} />
                    </button>
                    <button className="w-12 h-12 border border-black/10 rounded-full flex items-center justify-center text-black/40 hover:border-black hover:text-black transition-all">
                        <ChevronRight size={20} />
                    </button>
                </div>

                {/* Shimmer/Decorative element if needed */}
            </div>
        </section>
    );
}
