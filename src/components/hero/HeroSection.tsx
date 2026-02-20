"use client";
import Link from "next/link";
import Image, { StaticImageData } from "next/image";
import { motion } from "framer-motion";
import WeatherWidget from "./WeatherWidget";

interface HeroSectionProps {
    titleSmall: React.ReactNode;
    titleLarge: string;
    subtitle?: string;
    buttonText?: string;
    backgroundImage: string | StaticImageData;
    searchType?: string;
    city?: string;
    weatherTemp?: number;
    weatherCondition?: string;
}

export default function HeroSection({
    titleSmall = "DISCOVER",
    titleLarge = "DUBAI",
    subtitle,
    buttonText = "BOOK NOW",
    backgroundImage,
    searchType,
    city = "DUBAI",
    weatherTemp = 27,
    weatherCondition = "Clear",
}: HeroSectionProps) {
    return (
        <section className="relative h-[60vh] lg:h-[100vh] w-full overflow-hidden bg-night flex items-center pt-20 lg:pt-0">
            {/* ... cinematic background ... */}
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

            {/* Overlays */}
            <div className="absolute inset-0 z-1 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] opacity-60" />
            <div className="absolute inset-0 z-1 bg-gradient-to-r from-night via-night/40 to-transparent opacity-90" />
            <div className="absolute inset-0 z-1 bg-gradient-to-b from-night/60 via-transparent to-night/80 opacity-70" />
            <div className="absolute inset-0 z-1 mix-blend-overlay opacity-20 pointer-events-none noise-bg" />

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-[1700px] mx-auto px-6 lg:px-12 xl:px-24 h-full flex items-center justify-end py-8 lg:py-0">

                {/* 1. TOP ELEMENTS (Weather) */}
                <div className="absolute top-8 lg:top-32 right-6 lg:right-24 h-auto scale-75 lg:scale-100">
                    <WeatherWidget city={city} temp={weatherTemp} condition={weatherCondition} />
                </div>

                {/* 3. UPPER SECTION (Text) */}
                <div className="w-full lg:flex-[1.5] flex flex-col items-end text-right mt-12 lg:mt-32 select-none px-6 lg:px-0 order-2 lg:order-none">
                    <motion.div
                        className="flex flex-col items-end w-full max-w-full"
                        initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
                    >
                        {/* Label */}
                        <span className="text-gold text-[10px] md:text-[14px] lg:text-[20px] font-condensed tracking-[0.6em] uppercase leading-none mb-4 block drop-shadow-md whitespace-nowrap">
                            {titleSmall}
                        </span>

                        {/* Title */}
                        <h1
                            className="text-white text-[32px] md:text-[60px] lg:text-[100px] xl:text-[140px] font-black uppercase leading-[0.9] tracking-[-0.05em] relative"
                            style={{
                                textShadow: "0 20px 80px rgba(0,0,0,0.8), 0 0 40px rgba(201,151,58,0.2)",
                                WebkitTextStroke: "1px rgba(255,255,255,0.05)",
                                wordBreak: 'keep-all',
                                overflowWrap: 'break-word'
                            }}
                        >
                            {titleLarge}
                        </h1>

                        <div className="w-16 lg:w-24 h-[1px] lg:h-[2px] bg-gold mt-6 lg:mt-8 opacity-60 mb-6" />

                        {subtitle && (
                            <p className="max-w-[500px] text-white/70 font-condensed tracking-widest text-[12px] md:text-[14px] leading-relaxed mb-10 uppercase">
                                {subtitle}
                            </p>
                        )}

                        <Link href="/package">
                            <motion.button
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1, duration: 0.8 }}
                                className="bg-gold text-night px-10 py-5 rounded-full font-black uppercase text-[10px] md:text-[12px] tracking-[0.4em] hover:bg-white transition-all transform hover:scale-110 active:scale-95 shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
                            >
                                {buttonText}
                            </motion.button>
                        </Link>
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
