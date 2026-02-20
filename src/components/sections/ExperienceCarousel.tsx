"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

const EXPERIENCES = [
    {
        id: 1,
        title: "Our Package",
        location: "GLOBAL",
        subtitle: "Curated experiences for every traveler.",
        tag: "#EXCELLENCE",
        image: "/assets/Dubai Essential.jpg",
    },
    {
        id: 2,
        title: "International Tours",
        location: "WORLDWIDE",
        subtitle: "World-class escapes, curated for you.",
        tag: "#EXPLORE",
        image: "/assets/trip_greece.png",
    },
    {
        id: 3,
        title: "UAE Tours",
        location: "HERITAGE",
        subtitle: "Authentic journeys through heritage.",
        tag: "#TRADITION",
        image: "/assets/emirates.jpg",
    },
    {
        id: 4,
        title: "Desert Safari",
        location: "DUBAI",
        subtitle: "The golden silence of the dunes.",
        tag: "#ADVENTURE",
        image: "/assets/desert-safari-card.jpg",
    },
    {
        id: 5,
        title: "Luxury Fleet",
        location: "COMFORT",
        subtitle: "Travel in style and comfort.",
        tag: "#PREMIUM",
        image: "/assets/fleet.jpg",
    },
    {
        id: 6,
        title: "Visa Service",
        location: "ACCESS",
        subtitle: "Seamless documentation, global access.",
        tag: "#SERVICE",
        image: "/assets/visa.jpg",
    }
];

export default function ExperienceCarousel() {
    const [activeIndex, setActiveIndex] = useState(2); // Start with Machu Picchu

    const next = () => {
        setActiveIndex((prev) => (prev + 1) % EXPERIENCES.length);
    };

    const prev = () => {
        setActiveIndex((prev) => (prev - 1 + EXPERIENCES.length) % EXPERIENCES.length);
    };

    // ─── AUTO PLAY LOGIC ───
    useEffect(() => {
        const interval = setInterval(() => {
            next();
        }, 2000); // 2 seconds

        return () => clearInterval(interval);
    }, [activeIndex]); // Reset interval whenever index changes (manual or auto)

    // Calculate position and style based on index relative to activeIndex
    const getCardStyle = (index: number) => {
        let diff = index - activeIndex;

        // Handle circular wrap-around to find the shortest distance
        if (diff > EXPERIENCES.length / 2) diff -= EXPERIENCES.length;
        if (diff < -EXPERIENCES.length / 2) diff += EXPERIENCES.length;

        const absDiff = Math.abs(diff);

        // Center Card (Active)
        if (diff === 0) {
            return {
                x: 0,
                scale: 1,
                zIndex: 50,
                opacity: 1,
                rotateY: 0,
                filter: "brightness(1) blur(0px)",
            };
        }

        // Side Cards
        const xOffset = diff * 280; // Spread them out more
        const rotateY = diff * -25; // More pronounced rotation
        const scale = 1 - absDiff * 0.15;
        const opacity = 1 - absDiff * 0.3;
        const brightness = 1 - absDiff * 0.4;

        return {
            x: xOffset,
            scale: scale,
            zIndex: 50 - absDiff * 10,
            opacity: opacity,
            rotateY: rotateY,
            filter: `brightness(${brightness}) blur(${absDiff * 1}px)`,
        };
    };

    return (
        <section className="min-h-[80vh] bg-[#050505] overflow-hidden relative flex flex-col items-center justify-center px-6 py-20">
            {/* Header */}
            <div className="text-center mb-16 relative z-10">
                <span className="text-gold font-bold text-[10px] tracking-[0.5em] uppercase block mb-4">Wonderful Place For You</span>
                <h2 className="text-white text-4xl md:text-6xl font-black uppercase tracking-tighter">
                    Explore <span className="text-gold">By Category.</span>
                </h2>
            </div>

            {/* ─── DYNAMIC BLURRED BACKGROUND ─── */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={`bg-${EXPERIENCES[activeIndex].id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2 }}
                    className="absolute inset-0 z-0 select-none pointer-events-none"
                >
                    <Image
                        src={EXPERIENCES[activeIndex].image}
                        alt=""
                        fill
                        className="object-cover blur-[120px] scale-110"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </motion.div>
            </AnimatePresence>

            {/* ─── CAROUSEL ─── */}
            <div className="relative w-full max-w-[1600px] h-[550px] flex items-center justify-center perspective-[2500px] preserve-3d">

                {EXPERIENCES.map((exp, idx) => {
                    const style = getCardStyle(idx);
                    const isActive = activeIndex === idx;

                    return (
                        <motion.div
                            key={exp.id}
                            className="absolute w-[320px] h-[480px] rounded-[40px] overflow-hidden cursor-pointer shadow-[0_30px_60px_rgba(0,0,0,0.5)] border border-white/5"
                            initial={false}
                            animate={style}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 25,
                                mass: 1
                            }}
                            onClick={() => setActiveIndex(idx)}
                        >
                            <Image
                                src={exp.image}
                                alt={exp.title}
                                fill
                                className="object-cover select-none"
                                draggable={false}
                                priority={isActive}
                            />

                            {/* Overlay Gradient */}
                            <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-700 ${isActive ? 'opacity-100' : 'opacity-60'}`} />

                            {/* Active Card Content (Only visible when active) */}
                            <AnimatePresence>
                                {isActive && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0 flex flex-col p-12 pointer-events-none"
                                    >
                                        {/* Main Content Bottom */}
                                        <div className="mt-auto">
                                            <motion.div
                                                initial={{ opacity: 0, y: 30 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.3, duration: 0.8 }}
                                            >
                                                <div className="flex flex-col gap-6">
                                                    <h2 className="text-white font-black text-4xl leading-[1.1] tracking-tight uppercase">
                                                        {exp.title}
                                                    </h2>
                                                    <Link href={
                                                        exp.title === "Our Package" ? "/package" :
                                                            exp.title === "International Tours" ? "/international" :
                                                                exp.title === "UAE Tours" ? "/uae/tours" :
                                                                    exp.title === "Desert Safari" ? "/uae/safari" :
                                                                        exp.title === "Luxury Fleet" ? "/uae/fleet" :
                                                                            exp.title === "Visa Service" ? "/uae/visa" : "/contact"
                                                    }>
                                                        <motion.button
                                                            whileHover={{ scale: 1.05 }}
                                                            whileTap={{ scale: 0.95 }}
                                                            className="w-fit bg-gold text-night px-6 py-3 rounded-xl font-black text-[10px] tracking-widest uppercase flex items-center gap-2 pointer-events-auto"
                                                        >
                                                            Discover <ArrowUpRight size={14} />
                                                        </motion.button>
                                                    </Link>
                                                </div>
                                            </motion.div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    );
                })}

                {/* ─── NAVIGATION ─── */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-8 z-[100] pointer-events-none">
                    <button
                        onClick={(e) => { e.stopPropagation(); prev(); }}
                        className="w-14 h-14 rounded-full flex items-center justify-center text-white/40 hover:text-white transition-all pointer-events-auto group"
                    >
                        <ChevronLeft size={48} strokeWidth={1} className="group-hover:-translate-x-2 transition-transform" />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); next(); }}
                        className="w-14 h-14 rounded-full flex items-center justify-center text-white/40 hover:text-white transition-all pointer-events-auto group"
                    >
                        <ChevronRight size={48} strokeWidth={1} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                </div>

                {/* ─── PAGINATION ─── */}
                <div className="absolute bottom-[-80px] flex gap-4">
                    {EXPERIENCES.map((_, i) => (
                        <motion.div
                            key={i}
                            className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${activeIndex === i ? 'w-4 bg-white' : 'w-2 bg-white/20'}`}
                            whileHover={{ scale: 1.2 }}
                            onClick={() => setActiveIndex(i)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
