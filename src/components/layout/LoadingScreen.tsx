'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TextType from '../animations/TextType';

import Image from 'next/image';
import logo from '@/att.png';

export default function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulating a load time - you can adjust this or tie it to actual loading logic
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 3000); // Slightly increased to allow the logo and text to feel more cinematic

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence mode="wait">
            {isLoading && (
                <motion.div
                    key="loader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
                    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505] overflow-hidden"
                >
                    {/* Ambient Background Accents */}
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gold/5 blur-[120px] rounded-full animate-pulse" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-white/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />

                    {/* Logo/Brand Icon */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20, filter: "blur(10px)" }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: [0, -10, 0], // Floating effect
                            filter: "blur(0px)"
                        }}
                        transition={{
                            duration: 1.5,
                            ease: "easeOut",
                            y: {
                                repeat: Infinity,
                                duration: 3,
                                ease: "easeInOut"
                            }
                        }}
                        className="mb-10 relative"
                    >
                        <Image
                            src={logo}
                            alt="ATT Aerosafe Logo"
                            width={220}
                            height={80}
                            className="brightness-0 invert object-contain"
                            priority
                        />
                        {/* Radiant Glow behind logo */}
                        <div className="absolute inset-0 bg-gold/10 blur-3xl rounded-full opacity-50 -z-10" />
                    </motion.div>

                    {/* Main Loading Text */}
                    <div className="text-center relative z-20">
                        <TextType
                            text={["AeroSafe Tours & Travels"]}
                            typingSpeed={80}
                            showCursor={true}
                            cursorCharacter="_"
                            cursorClassName="text-gold"
                            className="text-white text-3xl md:text-6xl font-black uppercase tracking-tighter drop-shadow-2xl"
                        />

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.2, duration: 1 }}
                            className="mt-6 flex flex-col items-center gap-4"
                        >
                            <span className="text-gold/60 font-condensed tracking-[0.8em] text-[10px] md:text-[12px] uppercase font-bold pl-2">
                                Architecting Your Journey
                            </span>

                            <div className="w-56 h-[1.5px] bg-white/5 relative mt-2 overflow-hidden rounded-full">
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-gold to-transparent"
                                    initial={{ x: "-100%" }}
                                    animate={{ x: "100%" }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                />
                            </div>
                        </motion.div>
                    </div>

                    {/* Bottom Status text */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.3 }}
                        transition={{ delay: 1.5 }}
                        className="absolute bottom-12 text-white text-[9px] font-bold tracking-[0.4em] uppercase"
                    >
                        Initializing Premium Experience
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
