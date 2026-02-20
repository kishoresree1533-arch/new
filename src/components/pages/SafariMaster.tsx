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
    Flame,
    Utensils,
    Music,
    Globe,
    Sparkles,
    Wind,
    Sun,
    Moon
} from "lucide-react";

{/* ─── DATA ─── */ }
const ANATOMY_STEPS = [
    {
        id: "01",
        title: "4x4 Pickup",
        desc: "Doorstep service in premium off-road vehicles. Fully Licensed Professionals.",
        image: "/assets/coach2.jpeg",
        label: "THE COMMENCEMENT"
    },
    {
        id: "02",
        title: "Dune Bashing",
        desc: "High-speed thrill through the red dunes of Lahbab. Precision meets adrenaline.",
        image: "/assets/desert-safari-card.jpg",
        label: "THE ADRENALINE"
    },
    {
        id: "03",
        title: "Sandboarding",
        desc: "Surf the sand waves on a professional board. The ultimate desert glide.",
        image: "/assets/im6.jpg",
        label: "THE FLOW"
    },
    {
        id: "04",
        title: "Camel Ride",
        desc: "Traditional desert transit. A slow-paced journey into Bedouin history.",
        image: "/assets/im10.jpg",
        label: "THE TRADITION"
    }
];

const SAFARI_SERIES = [
    {
        id: "01",
        title: "Evening Safari",
        desc: "The classic experience under the sunset. BBQ and live shows.",
        price: "AED 350",
        label: "Authentic",
        image: "/assets/luxury_desert_camp_night.png"
    },
    {
        id: "02",
        title: "Morning Safari",
        desc: "Beat the heat. Dune bashing and falcon displays at sunrise.",
        price: "AED 250",
        label: "Traditional",
        image: "/assets/Hatta Mountain Safari.jpg"
    },
    {
        id: "03",
        title: "Private Safari",
        desc: "Exclusive vehicle and personalized campsite arrangements.",
        price: "AED 1,200",
        label: "Bespoke",
        image: "/assets/luxury_desert_dining.png"
    },
    {
        id: "04",
        title: "THE ELITE VIP Safari",
        desc: "Premium lounge seating, silver table service, and the highest desert camp.",
        price: "AED 550",
        label: "Sultan's Choice",
        image: "/assets/Desert Romance.jpg"
    }
];

export default function SafariMaster() {
    const [hoveredStep, setHoveredStep] = useState<string>("01");
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

    return (
        <div className="bg-[#080808] text-white selection:bg-gold/30">

            {/* ─── 1. THE MANIFESTO (Vanguard Style) ─── */}
            <section className="py-16 md:py-24 relative overflow-hidden bg-white text-night">
                {/* Decorative Text background */}
                <div className="absolute top-0 right-0 opacity-[0.03] select-none pointer-events-none translate-x-1/4 -translate-y-1/4">
                    <h2 className="text-[400px] font-black leading-none uppercase tracking-[-0.05em]">Sands</h2>
                </div>

                <div className="max-w-[1700px] mx-auto px-6 lg:px-24 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
                        <div className="lg:col-span-6 space-y-12">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                                whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                viewport={{ once: true }}
                                transition={{ duration: 1 }}
                            >
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-16 h-[1px] bg-gold" />
                                    <span className="text-gold font-condensed tracking-[0.6em] text-[11px] uppercase font-bold">The Manifest</span>
                                </div>
                                <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-[0.85] mb-12">
                                    DUNE <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold/50 to-night italic font-serif font-medium tracking-normal lowercase">vanguard.</span>
                                </h2>
                                <p className="text-night/50 text-xl font-light leading-relaxed max-w-xl italic border-l-4 border-gold pl-10">
                                    &quot;We don't just bash dunes. We architect adrenaline. Every drift is a calculated masterpiece of off-road artistry, delivering a desert experience that is as safe as it is extreme.&quot;
                                </p>
                            </motion.div>

                            <div className="flex flex-wrap gap-12 pt-12">
                                <div className="space-y-2">
                                    <span className="text-6xl font-black text-gold/10 block leading-none">100%</span>
                                    <span className="text-night font-bold text-[10px] tracking-widest uppercase ml-1">Authentic Journey</span>
                                </div>
                                <div className="space-y-2">
                                    <span className="text-6xl font-black text-gold/10 block leading-none">0%</span>
                                    <span className="text-night font-bold text-[10px] tracking-widest uppercase ml-1">Compromise on Safety</span>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-6 relative h-[700px]">
                            <motion.div
                                style={{ y: y1 }}
                                className="absolute top-0 right-0 w-[80%] h-[70%] rounded-[100px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] z-10"
                            >
                                <Image src="/assets/desert-safari-card.jpg" alt="Action" fill className="object-cover" />
                            </motion.div>
                            <motion.div
                                style={{ y: y2 }}
                                className="absolute bottom-0 left-0 w-[60%] h-[50%] rounded-[80px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] z-20 border-8 border-white"
                            >
                                <Image src="/assets/Desert Romance.jpg" alt="Serenity" fill className="object-cover" />
                                <div className="absolute inset-0 bg-gold/10 backdrop-blur-[2px]" />
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── 2. THE ANATOMY (Cyber-Blueprint Mode) ─── */}
            <section className="py-16 md:py-20 bg-[#050505] relative border-t border-white/5">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[1700px] opacity-10 pointer-events-none">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                        <path d="M 0 50 L 100 50" stroke="var(--gold)" strokeWidth="0.05" fill="none" />
                        <path d="M 50 0 L 50 100" stroke="var(--gold)" strokeWidth="0.05" fill="none" />
                    </svg>
                </div>

                <div className="max-w-[1700px] mx-auto px-6 lg:px-24 relative z-10">
                    <div className="text-center mb-32 max-w-2xl mx-auto">
                        <span className="text-gold font-bold text-[10px] tracking-[0.8em] uppercase block mb-6">The Architecture</span>
                        <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-8">Adventure <br /> Anatomy</h2>
                        <div className="flex items-center justify-center gap-6">
                            <div className="w-16 h-[1px] bg-white/20" />
                            <Sparkles className="text-gold" size={16} />
                            <div className="w-16 h-[1px] bg-white/20" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {ANATOMY_STEPS.map((step, idx) => (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="group relative"
                            >
                                <div className="mb-8 relative aspect-[4/5] rounded-[40px] overflow-hidden">
                                    <Image src={step.image} alt={step.title} fill className="object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                                    <div className="absolute top-8 left-8">
                                        <span className="text-gold font-black text-5xl opacity-40 leading-none">{step.id}</span>
                                    </div>
                                </div>
                                <div className="px-4">
                                    <h4 className="text-gold font-condensed tracking-[0.4em] text-[10px] uppercase font-bold mb-4">{step.label}</h4>
                                    <h3 className="text-white font-black text-2xl uppercase tracking-tighter mb-4 group-hover:text-gold transition-colors">{step.title}</h3>
                                    <p className="text-white/30 text-xs leading-relaxed italic group-hover:text-white/60 transition-colors">
                                        &quot;{step.desc}&quot;
                                    </p>
                                </div>
                                <div className="absolute -right-4 top-1/2 -translate-y-1/2 hidden lg:block opacity-10">
                                    <ArrowRight size={40} className="text-white" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── 3. THE SANCTUARY (Panoramic Spotlight Mode) ─── */}
            <section className="relative min-h-[80vh] bg-night overflow-hidden flex flex-col justify-center py-20">
                {/* Dynamic Cinematic Background */}
                <div className="absolute inset-0 z-0">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={hoveredStep}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 0.4, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            className="absolute inset-0"
                        >
                            <Image
                                src={
                                    hoveredStep === "01" ? "https://images.unsplash.com/photo-1548438294-1ad5d5f4f063?q=80&w=2400" :
                                        hoveredStep === "02" ? "https://images.unsplash.com/photo-1621600411688-4be93cd68504?q=80&w=2400" :
                                            hoveredStep === "03" ? "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=2400" :
                                                "https://images.unsplash.com/photo-1549463951-89736569f64c?q=80&w=2400"
                                }
                                alt="Camp Background"
                                fill
                                className="object-cover"
                            />
                        </motion.div>
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-b from-night via-transparent to-night" />
                    <div className="absolute inset-0 bg-night/40 backdrop-blur-[2px]" />
                </div>

                <div className="max-w-[1700px] mx-auto px-6 lg:px-24 relative z-10 w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-24"
                    >
                        <span className="text-gold font-black text-[10px] tracking-[1em] uppercase block mb-6">Discovery Series</span>
                        <h2 className="text-6xl md:text-[120px] font-black uppercase tracking-tighter leading-[0.8] text-white">
                            THE <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-white/20">SANCTUARY.</span>
                        </h2>
                    </motion.div>

                    <div className="flex flex-col gap-4">
                        {[
                            {
                                id: "01",
                                icon: <Utensils size={24} />,
                                title: "Gourmet Dining",
                                subtitle: "Culinaria",
                                desc: "Five-star Arabic & International fusion under the stars.",
                            },
                            {
                                id: "02",
                                icon: <Flame size={24} />,
                                title: "Live Artistry",
                                subtitle: "Performance",
                                desc: "Fire dancers & Tanoura masterclasses bringing the night to life.",
                            },
                            {
                                id: "03",
                                icon: <Moon size={24} />,
                                title: "Majlis Lounge",
                                subtitle: "Relaxation",
                                desc: "Premium Bedouin-style starlit relaxation in traditional luxury.",
                            },
                            {
                                id: "04",
                                icon: <Zap size={24} />,
                                title: "THE ELITE VIP",
                                subtitle: "Sultan's Choice",
                                desc: "Premium lounge seating, silver table service, and the highest desert camp.",
                            }
                        ].map((item) => (
                            <motion.div
                                key={item.id}
                                onMouseEnter={() => setHoveredStep(item.id)}
                                className={`group relative py-10 md:py-14 border-b border-white/10 cursor-pointer flex flex-col md:flex-row md:items-center gap-8 transition-all duration-500 ${hoveredStep === item.id ? 'opacity-100 pl-8' : 'opacity-40 hover:opacity-100'}`}
                            >
                                {/* Active Indicator Bar */}
                                {hoveredStep === item.id && (
                                    <motion.div
                                        layoutId="activeBar"
                                        className="absolute left-0 top-0 bottom-0 w-1 bg-gold shadow-[0_0_20px_rgba(201,151,58,0.5)]"
                                    />
                                )}

                                <div className="flex items-center gap-12 flex-1">
                                    <span className="text-white/20 font-black text-4xl font-display leading-none">{item.id}</span>

                                    <div className="flex-1">
                                        <div className="flex items-center gap-4 mb-2">
                                            <span className="text-gold font-bold text-[9px] tracking-[0.4em] uppercase">{item.subtitle}</span>
                                            {hoveredStep === item.id && (
                                                <motion.div initial={{ width: 0 }} animate={{ width: 40 }} className="h-[1px] bg-gold/50" />
                                            )}
                                        </div>
                                        <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white group-hover:text-gold transition-colors">{item.title}</h3>
                                    </div>
                                </div>

                                <div className="md:w-1/3">
                                    <p className={`text-white/40 text-[13px] md:text-[15px] font-light leading-relaxed transition-all duration-500 ${hoveredStep === item.id ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
                                        {item.desc}
                                    </p>
                                </div>

                                <div className="hidden md:flex flex-shrink-0 w-24 justify-end">
                                    <div className={`w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all duration-500 ${hoveredStep === item.id ? 'bg-gold border-gold text-night rotate-45 scale-110' : 'group-hover:border-gold/50'}`}>
                                        <ArrowRight size={20} className={hoveredStep === item.id ? "text-night" : "text-gold/50"} />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="mt-20 flex justify-between items-center"
                    >
                        <div className="flex gap-4">
                            <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                            <span className="text-white/20 font-black text-[9px] tracking-[0.4em] uppercase">Interactive Spotlight Active</span>
                        </div>
                        <button className="text-gold font-black uppercase text-[10px] tracking-[0.5em] border-b border-gold/30 pb-1 hover:border-gold transition-all">
                            Explore Detailed Camp Map
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* ─── 4. THE SERIES (Asymmetric Grid Mode) ─── */}
            <section className="py-16 md:py-24 bg-white text-night overflow-hidden">
                <div className="max-w-[1700px] mx-auto px-6 lg:px-24">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8 border-b border-black/5 pb-12">
                        <div className="max-w-xl">
                            <span className="text-gold font-bold text-[11px] tracking-[0.5em] uppercase block mb-6">Discovery Series</span>
                            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-8 text-night">
                                THE <br />
                                <span className="text-gold">SELECTION.</span>
                            </h2>
                        </div>
                        <div className="text-right flex flex-col items-end gap-6 pb-2">
                            <p className="text-night/30 text-xs font-medium uppercase tracking-[0.4em] leading-relaxed italic max-w-xs">
                                &quot;Curated paths for the adventurous soul. Each package is a unique prism of the Arabian desert.&quot;
                            </p>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-500 cursor-pointer group">
                                    <ArrowRight className="rotate-180 group-hover:-translate-x-1 transition-transform" size={18} />
                                </div>
                                <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-500 cursor-pointer group">
                                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
                        {SAFARI_SERIES.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className={`group relative h-[600px] rounded-[60px] overflow-hidden ${idx === 0 ? "lg:col-span-7" :
                                    idx === 1 ? "lg:col-span-5" :
                                        idx === 2 ? "lg:col-span-5" : "lg:col-span-7"
                                    }`}
                            >
                                <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                                <div className="absolute top-10 left-10">
                                    <span className="text-white/20 font-black text-6xl leading-none">{item.id}</span>
                                </div>

                                <div className="absolute bottom-12 left-12 right-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-2">
                                            <span className="text-gold font-bold text-[8px] tracking-[0.3em] uppercase">{item.label}</span>
                                            <div className="w-8 h-[1px] bg-gold/30" />
                                        </div>
                                        <h3 className="text-white font-black text-4xl md:text-5xl uppercase tracking-tighter leading-none">{item.title}</h3>
                                        <p className="text-white/50 text-xs leading-relaxed max-w-xs">{item.desc}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-6">
                                        <span className="text-gold font-black text-2xl tracking-widest">{item.price}</span>
                                        <button className="px-10 py-5 bg-gold text-night font-black uppercase text-[10px] tracking-[0.4em] rounded-full hover:bg-white transition-colors flex items-center gap-3">
                                            BOOK <ChevronRight size={14} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}
