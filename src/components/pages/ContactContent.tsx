"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    MessageSquare,
    Send,
    Globe,
    ArrowUpRight,
    Shield,
    CheckCircle2
} from "lucide-react";

export default function ContactContent() {
    const [activeLocation, setActiveLocation] = useState(0);

    const locations = [
        {
            city: "Dubai",
            country: "UAE",
            label: "Global HQ",
            address: "Auto Center Building, Office A102, 22A St, Port Saeed, Dubai – UAE",
            hours: "Sun - Thu: 9:00 AM - 6:00 PM",
            map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.318850684128!2d55.33306937516601!3d25.25990267767098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5da322e70601%3A0xe67ca0871165bc6a!2sAuto%20Center!5e0!3m2!1sen!2sae!4v1710500000000!5m2!1sen!2sae",
            phone: "+971 55 355 0933",
            method: "WhatsApp"
        },
        {
            city: "Chennai",
            country: "India",
            label: "Regional Hub",
            address: "Strategic Operations Center, Chennai, Tamil Nadu, India",
            hours: "Mon - Sat: 9:30 AM - 7:00 PM",
            map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124409.6322312676!2d80.1536868!3d13.097197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d333f%3A0x6d3e707106521bc7!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
            phone: "+91 77362 34692",
            method: "Direct Line"
        },
        {
            city: "Trivandrum",
            country: "India",
            label: "Service Desk",
            address: "Technical Support Unit, Trivandrum, Kerala, India",
            hours: "Mon - Sat: 9:30 AM - 7:00 PM",
            map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126251.6322312676!2d76.8536868!3d8.597197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bbb805bbcd47%3A0x15439fab5c5c81cb!2sThiruvananthapuram%2C%20Kerala!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
            phone: "+91 77362 34692",
            method: "Support Line"
        }
    ];

    return (
        <div className="bg-[#050505] text-white selection:bg-gold/30">

            {/* ─── SECTION 1: CINEMATIC HERO ─── */}
            <section className="relative h-[70vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1449156001935-d28605224675?auto=format&fit=crop&w=1920&q=80"
                        alt="Global Network"
                        className="w-full h-full object-cover opacity-30 grayscale saturate-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
                </div>

                <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 w-full transition-all">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="flex items-center gap-4 text-gold font-bold text-[10px] tracking-[1em] uppercase mb-8">
                            <Globe size={14} className="animate-spin-slow" /> Global Collective
                        </span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-8">
                            Connected <br />
                            <span className="italic font-serif font-light text-gold lowercase tracking-normal">across</span> <br />
                            Borders.
                        </h1>
                        <p className="text-white/70 text-lg md:text-xl font-light max-w-2xl leading-relaxed">
                            Elite travel solutions curated through our global network of experts.
                            Your luxury journey begins with a single point of contact.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ─── SECTION 2: THE GLOBAL NETWORK (3 MAPS TABS) ─── */}
            <section className="py-24 relative">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                    <div className="flex flex-col lg:flex-row gap-16">

                        {/* Location Selectors */}
                        <div className="lg:w-1/3 flex flex-col gap-4">
                            <h2 className="text-3xl font-black uppercase tracking-tight mb-10">Regional <br /> <span className="text-gold">Command Centers</span></h2>
                            {locations.map((loc, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveLocation(idx)}
                                    className={`group flex items-center justify-between p-8 rounded-[32px] border transition-all duration-500 overflow-hidden relative ${activeLocation === idx
                                        ? "bg-gold text-night border-gold"
                                        : "bg-white/5 border-white/5 hover:border-white/20"
                                        }`}
                                >
                                    <div className="relative z-10">
                                        <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${activeLocation === idx ? "text-night/40" : "text-gold"}`}>{loc.country}</p>
                                        <p className="text-2xl font-black uppercase tracking-tighter">{loc.city}</p>
                                        <p className={`text-xs mt-2 ${activeLocation === idx ? "text-night/60" : "text-white/30"}`}>{loc.label}</p>
                                    </div>
                                    <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${activeLocation === idx ? "border-night/20 text-night" : "border-white/10 text-white/20 group-hover:border-white/40 group-hover:text-gold"
                                        }`}>
                                        <ArrowUpRight size={20} />
                                    </div>
                                </button>
                            ))}
                        </div>

                        {/* Map & Data Area */}
                        <div className="lg:w-2/3">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeLocation}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="bg-[#111] border border-white/5 rounded-[48px] overflow-hidden flex flex-col h-full"
                                >
                                    {/* Map Container */}
                                    <div className="h-[450px] w-full relative">
                                        <iframe
                                            src={locations[activeLocation].map}
                                            width="100%"
                                            height="100%"
                                            style={{ border: 0 }}
                                            allowFullScreen
                                            loading="lazy"
                                            className="grayscale invert opacity-70 contrast-125 saturate-50 hover:grayscale-0 hover:invert-0 hover:opacity-100 transition-all duration-1000"
                                        />
                                        <div className="absolute top-10 left-10 bg-night/80 backdrop-blur-2xl px-6 py-3 rounded-full border border-gold/20 flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-gold animate-ping" />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-gold">{locations[activeLocation].city} Operational HQ</span>
                                        </div>
                                    </div>

                                    {/* Info Bar */}
                                    <div className="p-10 lg:p-14 grid grid-cols-1 md:grid-cols-2 gap-12">
                                        <div className="space-y-6">
                                            <div className="flex gap-4">
                                                <MapPin className="text-gold shrink-0" size={20} />
                                                <p className="text-white/50 leading-relaxed font-light">{locations[activeLocation].address}</p>
                                            </div>
                                            <div className="flex gap-4">
                                                <Clock className="text-gold shrink-0" size={20} />
                                                <p className="text-white/50 leading-relaxed font-light">{locations[activeLocation].hours}</p>
                                            </div>
                                        </div>
                                        <div className="flex flex-col justify-center">
                                            <div className="p-8 bg-white/5 rounded-3xl border border-white/5 group hover:bg-gold/5 hover:border-gold/20 transition-all cursor-pointer">
                                                <p className="text-[9px] uppercase tracking-[0.3em] text-white/20 mb-2">{locations[activeLocation].method}</p>
                                                <p className="text-2xl font-black text-white">{locations[activeLocation].phone}</p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── SECTION 3: INQUIRY CORE (FORM) ─── */}
            <section className="py-24 bg-white text-night rounded-t-[64px] lg:rounded-t-[100px] overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

                        <div className="space-y-12">
                            <h2 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85]">
                                Architect <br /> Your <br /> <span className="text-gold italic font-serif lowercase tracking-normal">Experience.</span>
                            </h2>
                            <p className="text-night/40 text-xl font-light leading-relaxed max-w-sm">
                                Submit your inquiry and our elite concierge team will initiate the planning of your next global endeavor.
                            </p>
                            <div className="flex gap-10">
                                <div className="space-y-1 text-center">
                                    <p className="text-4xl font-black text-night">24H</p>
                                    <p className="text-[9px] uppercase tracking-widest text-night/30">Support</p>
                                </div>
                                <div className="w-[1px] h-12 bg-night/10" />
                                <div className="space-y-1 text-center">
                                    <p className="text-4xl font-black text-gold">100%</p>
                                    <p className="text-[9px] uppercase tracking-widest text-night/30">Privacy</p>
                                </div>
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="bg-white border border-black/10 p-12 lg:p-16 rounded-[48px] shadow-3xl shadow-black/5"
                        >
                            <form className="space-y-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2 border-b-2 border-night/20 pb-4 focus-within:border-gold transition-colors">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-night/80">Full Name</label>
                                        <input type="text" className="w-full bg-transparent outline-none text-xl font-bold text-night placeholder:text-night/40 transition-all" placeholder="Enter your identity" />
                                    </div>
                                    <div className="space-y-2 border-b-2 border-night/20 pb-4 focus-within:border-gold transition-colors">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-night/80">Email Address</label>
                                        <input type="email" className="w-full bg-transparent outline-none text-xl font-bold text-night placeholder:text-night/40 transition-all" placeholder="name@example.com" />
                                    </div>
                                </div>
                                <div className="space-y-2 border-b-2 border-night/20 pb-4 focus-within:border-gold transition-colors">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-night/80">Travel Inquiry / Message</label>
                                    <textarea rows={4} className="w-full bg-transparent outline-none text-xl font-bold text-night placeholder:text-night/40 transition-all resize-none" placeholder="How can we assist with your journey?" />
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full py-6 bg-night text-white rounded-2xl font-black text-[12px] uppercase tracking-[0.6em] flex items-center justify-center gap-4 hover:bg-gold transition-colors shadow-2xl shadow-gold/10"
                                >
                                    Transmit Inquiry <Send size={20} />
                                </motion.button>
                            </form>
                        </motion.div>

                    </div>
                </div>
            </section>

        </div>
    );
}
