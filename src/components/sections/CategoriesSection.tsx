"use client";
import { motion } from "framer-motion";
import { Package, Globe, Map, Tent, Car, FileText, ArrowRight } from "lucide-react";
import Link from "next/link";

const CATEGORIES = [
    {
        id: 1,
        title: "Our Package",
        subtitle: "Curated experiences for every traveler.",
        icon: <Package size={24} />,
        href: "/package",
        color: "from-gold/20 to-transparent"
    },
    {
        id: 2,
        title: "International Tours",
        subtitle: "World-class escapes, curated for you.",
        icon: <Globe size={24} />,
        href: "/international",
        color: "from-blue-500/10 to-transparent"
    },
    {
        id: 3,
        title: "UAE Tours",
        subtitle: "Authentic journeys through heritage.",
        icon: <Map size={24} />,
        href: "/uae/tours",
        color: "from-orange-500/10 to-transparent"
    },
    {
        id: 4,
        title: "Desert Safari",
        subtitle: "The golden silence of the dunes.",
        icon: <Tent size={24} />,
        href: "/uae/safari",
        color: "from-amber-600/10 to-transparent"
    },
    {
        id: 5,
        title: "Luxury Fleet",
        subtitle: "Travel in style and comfort.",
        icon: <Car size={24} />,
        href: "/uae/fleet",
        color: "from-gray-500/10 to-transparent"
    },
    {
        id: 6,
        title: "Visa Service",
        subtitle: "Seamless documentation, global access.",
        icon: <FileText size={24} />,
        href: "/uae/visa",
        color: "from-emerald-500/10 to-transparent"
    }
];

export default function CategoriesSection() {
    return (
        <section className="py-24 bg-[#FCFCFD]">
            <div className="max-w-[1600px] mx-auto px-6 lg:px-12">

                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gold font-condensed tracking-[0.4em] text-[11px] uppercase font-bold block mb-4"
                    >
                        Wonderful Place For You
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-night font-sans text-4xl md:text-5xl font-black uppercase tracking-tight"
                    >
                        Explore by Category
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {CATEGORIES.map((cat, idx) => (
                        <motion.div
                            key={cat.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <Link href={cat.href} className="group block h-full">
                                <div className={`relative h-full bg-white border border-black/5 rounded-[32px] p-10 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:-translate-y-2 overflow-hidden`}>
                                    {/* Abstract background glow */}
                                    <div className={`absolute -right-10 -bottom-10 w-40 h-40 bg-gradient-to-br ${cat.color} blur-3xl opacity-50 group-hover:opacity-100 transition-opacity`} />

                                    <div className="relative z-10">
                                        <div className="w-14 h-14 bg-night rounded-2xl flex items-center justify-center text-gold mb-8 group-hover:scale-110 transition-transform duration-500">
                                            {cat.icon}
                                        </div>

                                        <h3 className="text-night font-sans text-2xl font-bold mb-3 group-hover:text-gold transition-colors">
                                            {cat.title}
                                        </h3>
                                        <p className="text-black/40 text-[15px] leading-relaxed mb-8">
                                            {cat.subtitle}
                                        </p>

                                        <div className="flex items-center gap-2 text-night font-bold text-[12px] uppercase tracking-widest group-hover:gap-4 transition-all">
                                            Discover More <ArrowRight size={14} className="text-gold" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
