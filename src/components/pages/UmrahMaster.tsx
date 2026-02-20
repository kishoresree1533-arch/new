"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
    ArrowRight,
    ShieldCheck,
    Zap,
    Compass,
    ChevronLeft,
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
    { title: "Umrah in Ramadan", image: "/assets/UMRAH/Umrah in Ramadan.jpg" },
    { title: "Makkah Spiritual Stay", image: "/assets/UMRAH/Makkah Spiritual Stay.jpg" },
    { title: "Holy Cities Journey", image: "/assets/UMRAH/Holy Cities Journey.jpg" },
    { title: "Ramadan Madinah Special", image: "/assets/UMRAH/Ramadan Madinah Special.jpg" },
    { title: "Premium Makkah Experience", image: "/assets/UMRAH/Premium Makkah Experience.jpg" },
    { title: "Miqat Madinah Route", image: "/assets/UMRAH/Miqat Madinah Route.jpg" },
    { title: "Umrah Pilgrimage Experience", image: "/assets/UMRAH/Umrah Pilgrimage Experience.jpg" },
    { title: "Miqat Special Journey", image: "/assets/UMRAH/Miqat Special Journey.jpg" },
    { title: "Legacy Route Pilgrimage", image: "/assets/UMRAH/Legacy Route Pilgrimage.jpg" },
    { title: "Umrah Plus Dubai", image: "/assets/UMRAH/Umrah Plus Dubai.jpg" },
    { title: "Luxury Makkah & Madinah", image: "/assets/UMRAH/Luxury Makkah & Madinah.jpg" },
    { title: "Hilton Stay Experience", image: "/assets/UMRAH/Hilton Stay Experience.jpg" },
    { title: "Palatial Umrah Luxury", image: "/assets/UMRAH/Palatial Umrah Luxury.jpg" }
];

export default function UmrahMaster() {
    const [hoveredCollection, setHoveredCollection] = useState<string>("Makkah");
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const yParallax = useTransform(scrollYProgress, [0, 1], [0, -150]);

    // ── Slider Logic for Best Selling ──
    const [sliderIndex, setSliderIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const totalBestSelling = BEST_SELLING.length;
    // We use a triple set for seamless infinite scrolling
    const BEST_SELLING_EXTENDED = [...BEST_SELLING, ...BEST_SELLING, ...BEST_SELLING];

    useEffect(() => {
        const timer = setInterval(() => {
            handleNext();
        }, 4000);
        return () => clearInterval(timer);
    }, [sliderIndex]);

    const handleNext = () => {
        setIsTransitioning(true);
        setSliderIndex((prev) => prev + 1);
    };

    const handlePrev = () => {
        setIsTransitioning(true);
        setSliderIndex((prev) => prev - 1);
    };

    // Seamless loop reset
    useEffect(() => {
        if (sliderIndex >= totalBestSelling * 2) {
            setTimeout(() => {
                setIsTransitioning(false);
                setSliderIndex(totalBestSelling);
            }, 600);
        }
        if (sliderIndex <= totalBestSelling - 1) {
            setTimeout(() => {
                setIsTransitioning(false);
                setSliderIndex(totalBestSelling + (totalBestSelling - 1));
            }, 600);
        }
    }, [sliderIndex, totalBestSelling]);

    // Initial positioning in the middle set
    useEffect(() => {
        setSliderIndex(totalBestSelling);
    }, [totalBestSelling]);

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
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8 pb-12 border-b border-black/5">
                        <div className="max-w-xl">
                            <span className="text-gold font-bold text-[11px] tracking-[0.5em] uppercase block mb-6">The Choice of Elite</span>
                            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none text-night">
                                BEST SELLING <br />
                                <span className="text-gold">collections.</span>
                            </h2>
                        </div>
                        <div className="flex flex-col items-end gap-10">
                            <div className="flex gap-4">
                                <button
                                    onClick={handlePrev}
                                    className="w-16 h-16 rounded-full border border-night/20 flex items-center justify-center text-night hover:bg-gold hover:border-gold transition-all group shadow-sm hover:shadow-xl"
                                >
                                    <ChevronLeft size={24} />
                                </button>
                                <button
                                    onClick={handleNext}
                                    className="w-16 h-16 rounded-full border border-night/20 flex items-center justify-center text-night hover:bg-gold hover:border-gold transition-all group shadow-sm hover:shadow-xl"
                                >
                                    <ChevronRight size={24} />
                                </button>
                            </div>
                            <div className="text-right flex flex-col items-end gap-6">
                                <p className="text-night/30 text-[10px] font-medium uppercase tracking-[0.4em] leading-relaxed italic max-w-xs">
                                    &quot;Curated selection of our most revered itineraries, favored for their perfect balance of luxury and devotion.&quot;
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-hidden pb-12 -mx-6 lg:-mx-24 relative px-6 lg:px-24">
                        <motion.div
                            className="flex gap-8"
                            animate={{
                                x: `calc(-${sliderIndex * (300 + 32)}px)`
                            }}
                            transition={{
                                duration: isTransitioning ? 0.6 : 0,
                                ease: "easeInOut"
                            }}
                            style={{ width: "fit-content" }}
                        >
                            {BEST_SELLING_EXTENDED.map((item, idx) => (
                                <div
                                    key={`${item.id}-${idx}`}
                                    className="w-[300px] group cursor-pointer flex-shrink-0"
                                >
                                    <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden mb-6 shadow-xl">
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

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                        {SACRED_PACKAGES.map((pkg, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.05, duration: 0.8 }}
                                className="group relative h-[220px] md:h-[280px] rounded-[24px] overflow-hidden cursor-pointer shadow-lg"
                            >
                                {/* Background Image */}
                                <Image
                                    src={pkg.image}
                                    alt={pkg.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                                />

                                {/* Overlays */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/5 to-transparent opacity-80" />
                                <div className="absolute inset-0 bg-gold/10 mix-blend-multiply opacity-0 group-hover:opacity-30 transition-opacity duration-500" />

                                {/* Content */}
                                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                    <div className="space-y-2">
                                        <div className="w-8 h-[1px] bg-gold opacity-60 group-hover:w-12 transition-all duration-500" />
                                        <h4 className="text-white font-black text-lg md:text-xl uppercase tracking-tighter leading-none group-hover:text-gold transition-colors">{pkg.title}</h4>
                                        <div className="flex items-center justify-between pt-1">
                                            <span className="text-white/60 font-bold text-[10px] tracking-widest uppercase block group-hover:text-gold transition-colors">View Journey</span>
                                            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-gold group-hover:text-night transition-all overflow-hidden relative">
                                                <ArrowRight size={18} className="group-hover:translate-x-12 transition-all duration-300 absolute" />
                                                <ArrowRight size={18} className="-translate-x-12 group-hover:translate-x-0 transition-all duration-300 absolute text-night" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── 5. THE PROMISE (Image-Inspired Redesign) ─── */}
            <section className="py-24 md:py-40 bg-white text-night relative overflow-hidden">
                <div className="max-w-[1500px] mx-auto px-6 lg:px-12 relative z-10 font-sans">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

                        {/* LEFT COLUMN: Main Title & Trust */}
                        <div className="lg:col-span-4 space-y-12">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <span className="text-night/40 font-bold text-[11px] uppercase tracking-[0.3em] block mb-4">Revered Tourism</span>
                                <h2 className="text-5xl md:text-[64px] font-serif leading-[1.1] text-[#1A1A1A] mb-12 italic">
                                    The perfect sacred place for you & <br />
                                    your family
                                </h2>

                                {/* Trust Elements */}
                                <div className="space-y-6">
                                    <div className="flex -space-x-3">
                                        {[1, 2, 3, 4].map((i) => (
                                            <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gold/20 overflow-hidden relative shadow-sm">
                                                <Image src={`https://i.pravatar.cc/150?u=aerosafe${i}`} alt="user" fill className="object-cover" />
                                            </div>
                                        ))}
                                        <div className="w-10 h-10 rounded-full border-2 border-white bg-night flex items-center justify-center text-white text-[10px] font-bold shadow-sm">
                                            50+
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-xl font-bold text-night">500k+ Happy pilgrims</span>
                                        <div className="w-40 h-[2px] bg-black/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: "80%" }}
                                                className="h-full bg-gold"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* MIDDLE COLUMN: Arch Image & Rotating Badge */}
                        <div className="lg:col-span-4 flex justify-center py-10 lg:py-0">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1 }}
                                className="relative w-full max-w-[400px] aspect-[4/5]"
                            >
                                {/* The Arch Image */}
                                <div className="absolute inset-0 rounded-t-full rounded-b-[40px] overflow-hidden border-[12px] border-[#FAF8F5] shadow-2xl">
                                    <Image
                                        src="/assets/UMRAH/Makkah Spiritual Stay.jpg"
                                        alt="Sacred Architecture"
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                {/* Floating Circle Badge */}
                                <motion.div
                                    className="absolute -bottom-6 -left-10 w-44 h-44 bg-night rounded-full p-4 flex items-center justify-center shadow-2xl border-8 border-white group"
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                >
                                    <div className="relative w-full h-full flex items-center justify-center">
                                        {/* Circular Text */}
                                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                                            <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                                            <text className="text-[11px] fill-gold font-bold uppercase tracking-[0.2em]">
                                                <textPath xlinkHref="#circlePath">
                                                    Best Umrah Experience • AeroSafe •
                                                </textPath>
                                            </text>
                                        </svg>
                                        {/* Center Icon */}
                                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-night transform -rotate-[360deg]">
                                            <Compass size={32} />
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>

                        {/* RIGHT COLUMN: Manifesto & Grid */}
                        <div className="lg:col-span-4 space-y-10 pl-0 lg:pl-10">
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="space-y-8"
                            >
                                <div className="space-y-4">
                                    <h3 className="text-3xl md:text-5xl font-serif text-[#1A1A1A] leading-tight">
                                        Waiting for journey? <br />
                                        Don&apos;t miss them
                                    </h3>
                                    <p className="text-night/50 text-base leading-relaxed">
                                        Experience the spiritual ease you deserve with our meticulously crafted Umrah packages, designed for ultimate devotion and comfort.
                                    </p>
                                </div>

                                {/* Experience Bar */}
                                <div className="bg-[#FAF8F5] p-6 rounded-[20px] flex items-center gap-6 shadow-sm border border-black/5 group hover:border-gold/30 transition-all">
                                    <div className="w-14 h-14 rounded-full bg-night flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
                                        <ShieldCheck size={28} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-lg font-bold text-night">Certified Excellence</span>
                                        <span className="text-night/40 text-xs uppercase tracking-widest font-bold">10+ Years of Dedication</span>
                                    </div>
                                </div>

                                {/* Bullet Grid */}
                                <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                                    {[
                                        "Instant Confirmation",
                                        "Ministry Approved",
                                        "Zero Hidden Costs",
                                        "On-Ground Concierge",
                                        "Spiritual Ease",
                                        "Luxury Transport"
                                    ].map((text, idx) => (
                                        <div key={idx} className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-night" />
                                            <span className="text-sm font-bold text-night/70">{text}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>

                    </div>
                </div>
            </section>



        </div>
    );
}
