"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import SearchCard from "./SearchCard";
import WeatherWidget from "./WeatherWidget";

interface HeroSectionProps {
    titleSmall: string;
    titleLarge: string;
    subtitle?: string;
    backgroundImage: string;
    searchType?: "hotels" | "tours" | "packages";
    city?: string;
    weatherTemp?: number;
    weatherCondition?: string;
}

export default function HeroSection({
    titleSmall = "DISCOVER",
    titleLarge = "DUBAI",
    backgroundImage,
    searchType = "hotels"
}: HeroSectionProps) {
    return (
        <section className="relative h-[100vh] w-full overflow-hidden bg-night flex items-center">

            {/* ── Cinematic Background ── */}
            <motion.div
                className="absolute inset-0 z-0"
                initial={{ scale: 1.15, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 3, ease: "easeOut" }}
            >
                <Image
                    src={backgroundImage}
                    alt="Dubai Cinematic Background"
                    fill
                    className="object-cover"
                    priority
                    quality={100}
                />
            </motion.div>

            {/* ── Overlays (Dual Gradients + Noise) ── */}
            {/* Deep Dark Overlay from left */}
            <div className="absolute inset-0 z-1 bg-gradient-to-r from-night via-night/40 to-transparent opacity-80" />

            {/* Top-down fading overlay (exact like image) */}
            <div className="absolute inset-0 z-1 bg-gradient-to-b from-night/60 via-transparent to-night/80 opacity-70" />

            {/* Slight noise texture for premium feel */}
            <div className="absolute inset-0 z-1 mix-blend-overlay opacity-20 pointer-events-none noise-bg" />

            {/* ── Content Container ── */}
            <div className="relative z-10 w-full max-w-[1600px] mx-auto px-12 xl:px-20 h-full flex items-center">

                {/* 1. TOP RIGHT ELEMENTS (Weather) */}
                <div className="absolute top-24 right-12 xl:right-20">
                    <WeatherWidget />
                </div>

                {/* 2. LEFT SECTION (Search Widget) */}
                <div className="flex-1">
                    <SearchCard type={searchType} />
                </div>

                {/* 3. RIGHT SECTION (Massive Text exactly like image) */}
                <div className="flex-[1.5] flex flex-col items-end text-right mt-24">
                    <motion.div
                        className="flex flex-col items-end"
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                    >
                        {/* "DISCOVER" - Thin uppercase, wide letter spacing */}
                        <span className="text-white text-[28px] md:text-[40px] xl:text-[50px] font-extralight tracking-[0.4em] uppercase leading-none opacity-90 drop-shadow-lg mb-2">
                            {titleSmall}
                        </span>

                        {/* "DUBAI" - Extra Bold, Massive size, 3D Drop shadow */}
                        <h1
                            className="text-white text-[60px] md:text-[110px] xl:text-[160px] font-black uppercase leading-[0.9] tracking-[-0.04em] relative pr-4 whitespace-nowrap"
                            style={{
                                textShadow: "10px 10px 30px rgba(0,0,0,0.6), -5px -5px 15px rgba(255,255,255,0.05)",
                                WebkitTextFillColor: "white",
                                WebkitTextStroke: "1px rgba(255,255,255,0.1)"
                            }}
                        >
                            {titleLarge}
                        </h1>
                    </motion.div>
                </div>

            </div>

            {/* ── SCROLL INDICATOR ── */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
                <div className="w-[1px] h-[60px] bg-gradient-to-b from-transparent via-gold to-transparent opacity-60" />
                <span className="font-condensed text-[9px] text-white/40 tracking-[0.4em] uppercase">Scroll</span>
            </motion.div>

        </section>
    );
}
