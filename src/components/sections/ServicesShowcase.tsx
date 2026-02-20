"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
    Building2,
    Crown,
    Compass,
    Ticket,
    ArrowUpRight,
    Map,
    ChevronRight,
    Sparkles
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const BLUEPRINT_FEATURES = [
    {
        title: "Global Reach",
        desc: "Access to over 2000+ private terminals and exclusive resorts worldwide.",
        icon: <Building2 className="text-gold" size={24} />
    },
    {
        title: "Curated Journeys",
        desc: "Bespoke itineraries designed around your specific passions and timeline.",
        icon: <Compass className="text-gold" size={24} />
    }
];

const SOVEREIGN_SERVICES = [
    {
        id: "01",
        title: "Royal Concierge",
        label: "PERSONALIZED EXCELLENCE",
        desc: "Beyond reservations. We handle everything from elite event curation to personal lifestyle management with utmost discretion.",
        icon: <Crown size={24} />,
        image: "/assets/Jumeirah.jpg",
    },
    {
        id: "02",
        title: "Private Discoveries",
        label: "UNCHARTED EXPEDITIONS",
        desc: "Uncharted luxury. Experience the Emirates hidden treasures in absolute privacy with expert local curators.",
        icon: <Map size={24} />,
        image: "/assets/heritage_villlage.jpg",
    },
    {
        id: "03",
        title: "Exclusive Events",
        label: "RED CARPET ACCESS",
        desc: "Red-carpet orchestration for the most high-profile gatherings. We turn visions into legendary reality.",
        icon: <Ticket size={24} />,
        image: "/assets/Museum of the Future.jpg",
    }
];

export default function ServicesShowcase() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
        layoutEffect: false
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

    return (
        <div ref={containerRef} className="bg-[#050505]">
            {/* ─── THE BLUEPRINT SECTION ─── */}
            <section className="snap-start flex items-center py-10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                    <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-gold/5 blur-[150px] rounded-full" />
                </div>

                <div className="max-w-[1600px] mx-auto px-6 lg:px-12 relative z-10 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-[1px] bg-gold/50" />
                                <span className="text-gold font-condensed tracking-[0.6em] text-[10px] uppercase font-bold">
                                    THE AEROSAFE BLUEPRINT
                                </span>
                            </div>

                            <h2 className="text-white font-sans text-5xl md:text-7xl font-black leading-[0.9] uppercase mb-10 tracking-tighter">
                                Redefining the <br />
                                Experience of <span className="text-gold italic font-serif font-medium tracking-normal lowercase">Flight.</span>
                            </h2>

                            <div className="space-y-10 max-w-xl">
                                <div className="space-y-4">
                                    <p className="text-white/40 text-lg leading-relaxed font-light">
                                        We are more than an agency. We are curators of time. Every itinerary is a masterpiece of logistics and luxury, tailored to your exact specifications.
                                    </p>
                                    <p className="text-gold italic font-serif text-xl border-l-2 border-gold/30 pl-4 py-1">
                                        Luxury Resort &quot;Where strategy meets serendipity.&quot;
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {BLUEPRINT_FEATURES.map((feat) => (
                                        <div key={feat.title} className="group cursor-default">
                                            <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-gold/10 group-hover:border-gold/30 transition-all duration-500">
                                                {feat.icon}
                                            </div>
                                            <h4 className="text-white font-bold text-base mb-2 tracking-wide">{feat.title}</h4>
                                            <p className="text-white/30 text-[13px] leading-relaxed">{feat.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <Link href="/uae/fleet">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="mt-12 px-10 py-4 bg-white text-night font-bold uppercase text-[10px] tracking-[0.4em] rounded-full hover:bg-gold transition-colors flex items-center gap-3 group"
                                >
                                    Discover More Aero Flight <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </motion.button>
                            </Link>
                        </motion.div>

                        <div className="relative h-[600px] hidden lg:block">
                            <motion.div
                                style={{ y }}
                                className="absolute top-0 right-0 w-[85%] h-[90%] rounded-[50px] overflow-hidden border border-white/10 shadow-2xl"
                            >
                                <Image
                                    src="/assets/grand.jpg"
                                    alt="Luxury Resort"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                                <div className="absolute bottom-10 left-10">
                                    <span className="text-gold font-bold text-[9px] tracking-widest uppercase mb-1 block">SIGNATURE STAYS</span>
                                    <h3 className="text-white font-black text-2xl uppercase tracking-tight">&quot;Where strategy meets serendipity.&quot;</h3>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5, duration: 1 }}
                                className="absolute bottom-10 left-0 w-[50%] h-[35%] rounded-[30px] overflow-hidden border border-white/20 shadow-2xl z-20 backdrop-blur-md"
                            >
                                <Image
                                    src="/assets/flight.png"
                                    alt="Private Flight"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-black/40" />
                                <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                                    <p className="text-white font-serif italic text-base leading-relaxed">
                                        Precision in <br /> every single mile.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── THE SOVEREIGN COLLECTION SECTION ─── */}
            <section className="snap-start flex items-center py-10 relative overflow-hidden border-t border-white/5">
                <div className="absolute bottom-0 right-0 w-full h-full pointer-events-none">
                    <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-gold/5 blur-[150px] rounded-full" />
                </div>

                <div className="max-w-[1600px] mx-auto px-6 lg:px-12 relative z-10 w-full">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                        <div className="max-w-xl">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-4 mb-6"
                            >
                                <Sparkles size={16} className="text-gold" />
                                <span className="text-gold font-condensed tracking-[0.5em] text-[10px] uppercase font-bold">
                                    THE SOVEREIGN COLLECTION
                                </span>
                            </motion.div>

                            <motion.h2
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-white font-sans text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85]"
                            >
                                BESPOKE <br />
                                <span className="text-gold italic font-serif font-medium lowercase tracking-normal -mt-4 block">privilege.</span>
                            </motion.h2>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="max-w-xs md:pb-4"
                        >
                            <p className="text-white/30 text-base leading-relaxed font-light italic text-right border-r border-gold/50 pr-6">
                                &quot;Luxury is not a price point. It is a level of service where the imagination is the only boundary.&quot;
                            </p>
                        </motion.div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {SOVEREIGN_SERVICES.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.8 }}
                                className="group relative h-[480px] rounded-[30px] overflow-hidden flex flex-col justify-end p-8 transition-all duration-700"
                            >
                                <div className="absolute inset-0 bg-night-900 overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover opacity-20 grayscale group-hover:grayscale-0 group-hover:scale-110 group-hover:opacity-50 transition-all duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F] via-[#080A0F]/50 to-transparent" />
                                </div>

                                <div className="absolute inset-0 border border-white/5 rounded-[30px] group-hover:border-gold/30 transition-colors duration-500" />

                                <div className="relative z-10">
                                    <motion.div
                                        className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-night mb-6 shadow-[0_10px_30px_rgba(201,151,58,0.4)] group-hover:scale-110 transition-all duration-500"
                                    >
                                        {item.icon}
                                    </motion.div>

                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <span className="text-gold font-bold text-[8px] tracking-[0.4em] uppercase">
                                                {item.label}
                                            </span>
                                            <span className="text-white/10 font-black text-4xl leading-none group-hover:text-gold/10 transition-colors duration-700">
                                                {item.id}
                                            </span>
                                        </div>

                                        <h3 className="text-white font-sans text-xl md:text-2xl font-black uppercase leading-none tracking-tighter mb-2">
                                            {item.title.split(' ')[0]} <br />
                                            <span className="text-white/40">{item.title.split(' ')[1]}</span>
                                        </h3>

                                        <div className="h-0 group-hover:h-16 overflow-hidden transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-100">
                                            <p className="text-white/50 text-[12px] leading-relaxed max-w-[220px]">
                                                {item.desc}
                                            </p>
                                        </div>

                                        <div className="pt-4">
                                            <Link href="/contact" className="flex items-center gap-3 text-white font-bold text-[9px] uppercase tracking-[0.4em] group/btn">
                                                <span className="group-hover:text-gold transition-colors">INQUIRE PRIVATELY</span>
                                                <div className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center group-hover/btn:border-gold group-hover/btn:bg-gold group-hover/btn:text-night transition-all duration-500">
                                                    <ArrowUpRight size={12} />
                                                </div>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[3px] bg-gold group-hover:w-full transition-all duration-700" />
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-20 text-center">
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-4 px-6 py-2 bg-white/[0.03] border border-white/10 rounded-full backdrop-blur-md"
                        >
                            <div className="w-1 h-1 rounded-full bg-gold animate-pulse" />
                            <span className="text-white/20 font-condensed tracking-[0.5em] text-[9px] uppercase font-bold">
                                RESERVED ACCESS ONLY
                            </span>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}
