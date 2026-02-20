"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
    ArrowRight,
    ShieldCheck,
    Zap,
    Compass,
    ChevronRight,
    CheckCircle2,
    Calendar,
    Users,
    Star,
    Globe,
    Moon,
    Clock,
    Lock,
    Headphones
} from "lucide-react";

{/* ─── DATA ─── */ }
const BEST_SELLING = [
    {
        id: "01",
        title: "Makkah & Madinah Pilgrimage",
        label: "3 Star Collective",
        subLabel: "All-inclusive",
        duration: "3 Nights 4 Days",
        price: "AED 3200",
        image: "/assets/UMRAH/Makkah & Madinah Pilgrimage.jpg"
    },
    {
        id: "02",
        title: "Umrah Pilgrimage Experience",
        label: "Popular Choice",
        subLabel: "Concludes in Madinah",
        duration: "2 Nights 3 Days",
        price: "AED 2800",
        image: "/assets/UMRAH/Umrah Pilgrimage Experience.jpg"
    },
    {
        id: "03",
        title: "Luxury Umrah Sanctuary",
        label: "Imperial Stay",
        subLabel: "The Signature Stay",
        duration: "3 Nights 4 Days",
        price: "AED 6500",
        image: "/assets/UMRAH/Luxury Umrah Sanctuary.jpg"
    },
    {
        id: "04",
        title: "The Hilton Executive Stay",
        label: "Vip Selection",
        subLabel: "Clock Tower Series",
        duration: "3 Nights 4 Days",
        price: "AED 8500",
        image: "/assets/UMRAH/The Hilton Executive Stay.jpg"
    }
];

const SACRED_PACKAGES = [
    "Umrah in Ramadan", "Makkah Spiritual Stay", "Holy Cities Journey",
    "Ramadan Madinah Special", "Premium Makkah Experience", "Miqat Madinah Route",
    "Umrah Pilgrimage Experience", "Miqat Special Journey", "Legacy Route Pilgrimage",
    "Umrah Plus Dubai", "Luxury Makkah & Madinah", "Hilton Stay Experience",
    "Palatial Umrah Luxury"
];

export default function UmrahMaster() {
    const [hoveredCollection, setHoveredCollection] = useState<string>("Makkah");
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const yParallax = useTransform(scrollYProgress, [0, 1], [0, -150]);

    return (
        <div ref={containerRef} className="bg-[#FAF8F5] overflow-hidden selection:bg-gold/20">

            {/* ─── 1. THE MANIFESTO (Pure Devotion) ─── */}
            <section className="py-16 md:py-24 relative bg-white overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] select-none pointer-events-none flex items-center justify-center">
                    <h2 className="text-[500px] font-black uppercase tracking-[-0.05em] rotate-12">Pure</h2>
                </div>

                <div className="max-w-[1700px] mx-auto px-6 lg:px-24 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                        <div className="lg:col-span-6 space-y-12">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <span className="text-gold font-condensed tracking-[0.5em] text-[11px] uppercase font-bold block mb-6">The Sovereign Collection</span>
                                <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-[0.85] text-night mb-12">
                                    PURE <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold/50 to-night italic font-serif font-medium tracking-normal lowercase">devotion.</span>
                                </h2>
                                <p className="text-night/50 text-xl md:text-2xl font-light leading-relaxed max-w-xl italic border-l-4 border-gold pl-10">
                                    &quot;Spiritual journey is not a package. It is a level of service where the soul&apos;s peace is the only priority.&quot;
                                </p>
                            </motion.div>
                        </div>

                        <div className="lg:col-span-6 relative h-[400px] md:h-[500px]">
                            <motion.div
                                style={{ y: yParallax }}
                                className="absolute inset-0 rounded-[60px] md:rounded-[100px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)]"
                            >
                                <Image
                                    src="/assets/umrah_hero.jpg"
                                    alt="Pilgrimage"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gold/10 mix-blend-multiply opacity-30" />
                            </motion.div>
                            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-gold/10 rounded-full blur-[100px]" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── 2. THE CITIES (Spotlight Hub) ─── */}
            <section className="py-16 md:py-20 bg-[#0A0A0A] text-white relative overflow-hidden">
                <div className="max-w-[1700px] mx-auto px-6 lg:px-24">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 md:gap-40 items-center">

                        <div className="space-y-12 order-2 lg:order-1">
                            {[
                                {
                                    id: "Makkah",
                                    title: "Makkah",
                                    label: "The Mother of Cities",
                                    desc: "Experience the spiritual epicenter of the world with bespoke stays overlooking the Holy Kaaba.",
                                    btn: "Makkah Collection"
                                },
                                {
                                    id: "Madinah",
                                    title: "Madinah",
                                    label: "The City of Light",
                                    desc: "Find peace and tranquility in the city of the Prophet, with premium hospitality and proximity.",
                                    btn: "Madinah Series"
                                }
                            ].map((city) => (
                                <motion.div
                                    key={city.id}
                                    onMouseEnter={() => setHoveredCollection(city.id)}
                                    className={`group cursor-pointer p-10 rounded-[40px] transition-all duration-700 border ${hoveredCollection === city.id
                                        ? "bg-white/5 border-gold/30 shadow-2xl"
                                        : "bg-transparent border-white/5 opacity-40 grayscale"
                                        }`}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="space-y-4">
                                            <span className="text-gold font-bold text-[10px] tracking-[0.4em] uppercase block">{city.label}</span>
                                            <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">{city.title}</h3>
                                            <p className={`text-white/40 text-sm leading-relaxed max-w-sm transition-opacity duration-500 ${hoveredCollection === city.id ? 'opacity-100' : 'opacity-0'}`}>
                                                {city.desc}
                                            </p>
                                            <button className="flex items-center gap-3 text-gold font-black uppercase text-[10px] tracking-widest mt-6 group-hover:translate-x-2 transition-transform">
                                                {city.btn} <ArrowRight size={14} />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="relative aspect-square lg:aspect-[4/5] rounded-[80px] overflow-hidden order-1 lg:order-2">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={hoveredCollection}
                                    initial={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
                                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                    exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
                                    transition={{ duration: 1 }}
                                    className="absolute inset-0"
                                >
                                    <Image
                                        src={hoveredCollection === "Makkah"
                                            ? "/assets/UMRAH/Premium Makkah Experience.jpg"
                                            : "/assets/UMRAH/Ramadan Madinah Special.jpg"
                                        }
                                        alt={hoveredCollection}
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                                </motion.div>
                            </AnimatePresence>
                        </div>

                    </div>
                </div>
            </section>

            {/* ─── 3. BEST SELLERS (Grid Mode) ─── */}
            <section className="py-16 md:py-24 bg-white">
                <div className="max-w-[1700px] mx-auto px-6 lg:px-24">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8 pb-12 border-b border-black/5">
                        <div className="max-w-xl">
                            <span className="text-gold font-bold text-[11px] tracking-[0.5em] uppercase block mb-6">The Choice of Elite</span>
                            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none text-night">
                                BEST SELLING <br />
                                <span className="text-gold">collections.</span>
                            </h2>
                        </div>
                        <div className="text-right flex flex-col items-end gap-6 pb-2">
                            <p className="text-night/30 text-xs font-medium uppercase tracking-[0.4em] leading-relaxed italic max-w-xs">
                                &quot;Curated selection of our most revered itineraries, favored for their perfect balance of luxury and devotion.&quot;
                            </p>
                            <button className="flex items-center gap-3 bg-night text-white px-8 py-4 rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-gold hover:text-night transition-colors">
                                Explore All <ChevronRight size={14} />
                            </button>
                        </div>
                    </div>

                    <div className="overflow-hidden no-scrollbar pb-12 -mx-6 lg:-mx-24">
                        <motion.div
                            className="flex gap-8 px-6 lg:px-24"
                            animate={{
                                x: [0, -(BEST_SELLING.length * (400 + 32))],
                            }}
                            transition={{
                                duration: 40,
                                ease: "linear",
                                repeat: Infinity
                            }}
                            style={{ width: "fit-content" }}
                        >
                            {[...BEST_SELLING, ...BEST_SELLING].map((item, idx) => (
                                <div
                                    key={`${item.id}-${idx}`}
                                    className="w-[400px] group cursor-pointer flex-shrink-0"
                                >
                                    <div className="relative aspect-[3/4] rounded-[50px] overflow-hidden mb-8 shadow-2xl">
                                        <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                        <div className="absolute top-8 right-8">
                                            <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                                                <span className="text-white font-black text-[9px] uppercase tracking-widest">0{item.id}</span>
                                            </div>
                                        </div>
                                        <div className="absolute bottom-10 left-10">
                                            <span className="text-gold font-bold text-[10px] tracking-widest uppercase mb-1 block">{item.label}</span>
                                            <h4 className="text-white font-black text-xl uppercase tracking-widest">{item.price}</h4>
                                        </div>
                                    </div>
                                    <div className="space-y-2 px-4">
                                        <h3 className="text-[#1A1A1A] font-black text-xl uppercase tracking-tighter leading-tight group-hover:text-gold transition-colors">{item.title}</h3>
                                        <div className="flex items-center justify-between">
                                            <span className="text-[#1A1A1A]/40 font-bold text-[10px] uppercase tracking-widest">{item.duration}</span>
                                            <span className="text-gold font-black text-[10px] uppercase tracking-[0.3em]">View Package</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ─── 4. SACRED PACKAGES (The Catalog) ─── */}
            <section className="py-16 md:py-20 bg-[#0A0A0A] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold/5 blur-[150px] rounded-full opacity-30 pointer-events-none" />

                <div className="max-w-[1700px] mx-auto px-6 lg:px-24 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                        <div>
                            <span className="text-gold font-bold text-[11px] tracking-[0.6em] uppercase block mb-6">Bespoke Itineraries</span>
                            <h2 className="text-5xl md:text-[100px] font-black uppercase tracking-tighter leading-[0.85] text-white">
                                SACRED <br />
                                <span className="text-white/20 uppercase">Packages.</span>
                            </h2>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {SACRED_PACKAGES.map((pkg, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.05 }}
                                className="group p-8 bg-white/[0.03] border border-white/5 rounded-[32px] hover:bg-gold/10 hover:border-gold/30 transition-all duration-500 cursor-pointer flex items-center justify-between"
                            >
                                <div className="space-y-2">
                                    <h4 className="text-white font-black text-lg uppercase tracking-tight group-hover:text-gold transition-colors">{pkg}</h4>
                                    <span className="text-white/20 font-bold text-[10px] tracking-widest uppercase block group-hover:text-gold/50 transition-colors">View Journey</span>
                                </div>
                                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-gold group-hover:text-night transition-all">
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── 5. THE PROMISE (Values) ─── */}
            <section className="py-16 md:py-24 bg-white text-night relative">
                <div className="max-w-[1700px] mx-auto px-6 lg:px-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
                        <div className="lg:col-span-5 space-y-12">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <span className="text-gold font-condensed tracking-[0.5em] text-[11px] uppercase font-bold block mb-6">Unwavering Commitment</span>
                                <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-12">
                                    THE <br />
                                    <span className="text-gold italic font-serif font-medium tracking-normal lowercase">promise.</span>
                                </h2>
                                <p className="text-night/50 text-xl font-light leading-relaxed italic border-l-4 border-gold pl-10 mb-8">
                                    &quot;Every step of your pilgrimage is guarded by our commitment to transparency, speed, and spiritual ease.&quot;
                                </p>
                                <div className="flex items-center gap-4 text-gold/60 font-black uppercase text-[10px] tracking-[0.4em]">
                                    <div className="w-12 h-[1px] bg-gold/30" />
                                    Scroll for Excellence
                                </div>
                            </motion.div>
                        </div>

                        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                {
                                    icon: <Zap size={28} />,
                                    title: "Instant Confirmation",
                                    desc: "Direct Maqam-integrated systems ensuring your visa and stay are secured in real-time."
                                },
                                {
                                    icon: <ShieldCheck size={28} />,
                                    title: "Ministry Approved",
                                    desc: "Fully certified by the Ministry of Hajj & Umrah for absolute peace of mind."
                                },
                                {
                                    icon: <Lock size={28} />,
                                    title: "Zero Hidden Costs",
                                    desc: "What you see is what you pay. Complete transparency throughout your journey."
                                },
                                {
                                    icon: <Headphones size={28} />,
                                    title: "On-Ground Concierge",
                                    desc: "Our exclusive team resides in the Holy Cities, ready to assist your every need 24/7."
                                }
                            ].map((value, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-10 bg-[#FAF8F5] rounded-[40px] border border-black/5 hover:border-gold/30 hover:bg-white transition-all duration-500 group"
                                >
                                    <div className="w-16 h-16 rounded-2xl bg-night text-gold flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-xl">
                                        {value.icon}
                                    </div>
                                    <h4 className="text-[#1A1A1A] font-black text-xl uppercase tracking-tighter mb-4">{value.title}</h4>
                                    <p className="text-[#1A1A1A]/40 text-sm leading-relaxed">{value.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── 6. FOOTER STATS ─── */}
            <section className="py-20 bg-night border-t border-white/5">
                <div className="max-w-[1700px] mx-auto px-6 lg:px-24 flex flex-col md:flex-row justify-between items-center gap-8">
                    <span className="text-white/20 font-black text-[10px] tracking-[0.5em] uppercase">Experience superior bespoke travel</span>
                    <div className="flex items-center gap-12">
                        <div className="text-right">
                            <div className="text-gold font-black text-2xl tracking-tighter line-through opacity-20">EST 2024</div>
                            <div className="text-white font-black text-xs uppercase tracking-widest mt-1">Authentic Legacy</div>
                        </div>
                        <div className="w-px h-12 bg-white/10" />
                        <div className="text-right">
                            <div className="text-gold font-black text-2xl tracking-tighter">GLOBAL</div>
                            <div className="text-white font-black text-xs uppercase tracking-widest mt-1">Spiritual Outreach</div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
