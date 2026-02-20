"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const EMIRATES = [
    {
        name: "Abu Dhabi",
        label: "The Capital City",
        quote: "Explore modern marvels and deep-rooted traditions.",
        image: "https://images.unsplash.com/photo-1544085311-11a028465b03?auto=format&fit=crop&w=1000&q=80",
    },
    {
        name: "Dubai",
        label: "City of Gold",
        quote: "Iconic luxury and a futuristic skyline.",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80",
    },
    {
        name: "Sharjah",
        label: "Culture & Arts",
        quote: "The cultural soul and heritage heart of the UAE.",
        image: "https://images.unsplash.com/photo-1571988840298-3b5301d5109b?auto=format&fit=crop&w=1000&q=80",
    },
    {
        name: "Ras Al Khaimah",
        label: "Adventure Peak",
        quote: "Rugged mountains and pristine coastlines.",
        image: "https://images.unsplash.com/photo-1604608672516-f1b9f7e0a1d2?auto=format&fit=crop&w=1000&q=80",
    },
    {
        name: "Fujairah",
        label: "Ocean Paradise",
        quote: "Mountain views and clinical deep-sea diving.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80",
    },
    {
        name: "Ajman",
        label: "Coastal Charm",
        quote: "White sandy beaches and peaceful vibes.",
        image: "https://images.unsplash.com/photo-1622325988574-8d4847fd3945?auto=format&fit=crop&w=1000&q=80",
    },
    {
        name: "Umm Al Quwain",
        label: "Serene Lagoon",
        quote: "Lush mangroves and tranquil escapes.",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80", // Placeholder
    }
];

export default function EmiratesSection() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === "left" ? scrollLeft - 400 : scrollLeft + 400;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
        }
    };

    return (
        <section className="h-screen flex flex-col justify-center py-10 bg-night relative overflow-hidden">
            <div className="max-w-[1600px] mx-auto px-6 lg:px-12 relative z-10 w-full">

                <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-8">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-gold font-condensed tracking-[0.5em] text-[12px] uppercase font-bold block mb-4"
                        >
                            Discover the Magic
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-white font-sans text-[60px] md:text-[80px] font-black uppercase leading-none tracking-tighter"
                        >
                            The 7 Emirates
                        </motion.h2>
                    </div>

                    {/* Navigation Arrows */}
                    <div className="flex gap-4 mb-2">
                        <button
                            onClick={() => scroll("left")}
                            className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-gold hover:bg-gold/10 transition-all group"
                        >
                            <ChevronLeft size={24} className="group-active:scale-90 transition-transform" />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-gold hover:bg-gold/10 transition-all group"
                        >
                            <ChevronRight size={24} className="group-active:scale-90 transition-transform" />
                        </button>
                    </div>
                </div>

                <div
                    ref={scrollRef}
                    className="overflow-x-auto no-scrollbar scroll-smooth"
                >
                    <motion.div
                        className="flex gap-4 pb-12"
                        animate={{
                            x: [0, -14 * (400 + 16)], // Continuous marquee
                        }}
                        transition={{
                            duration: 120,
                            ease: "linear",
                            repeat: Infinity,
                        }}
                        style={{ width: "fit-content" }}
                    >
                        {[...EMIRATES, ...EMIRATES, ...EMIRATES].map((emirate, idx) => (
                            <div
                                key={`${emirate.name}-${idx}`}
                                className="relative min-w-[320px] md:min-w-[400px] h-[500px] rounded-[40px] overflow-hidden group flex-shrink-0 shadow-2xl"
                            >
                                <Image
                                    src={emirate.image}
                                    alt={emirate.name}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                                {/* Content */}
                                <div className="absolute inset-0 p-10 flex flex-col justify-end">
                                    <span className="text-gold font-condensed tracking-[0.3em] text-[11px] uppercase font-bold mb-2">
                                        {emirate.label}
                                    </span>
                                    <h3 className="text-white font-sans text-[48px] font-black leading-none mb-6">
                                        {emirate.name}
                                    </h3>
                                    <p className="text-white/60 text-[14px] leading-relaxed mb-8 italic">
                                        &quot;{emirate.quote}&quot;
                                    </p>

                                    <button className="flex items-center gap-3 text-white font-bold text-[12px] uppercase tracking-[0.2em] group/btn">
                                        <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover/btn:bg-gold group-hover/btn:text-night transition-all">
                                            <ArrowUpRight size={20} />
                                        </div>
                                        <span className="opacity-60 group-hover/btn:opacity-100 group-hover/btn:translate-x-2 transition-all">Explorer</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Background Texture */}
            <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
            </div>
        </section>
    );
}
