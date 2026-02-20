"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    MapPin,
    ChevronDown,
    Building2,
    GlassWater,
    Car,
    Plane,
    Sailboat,
    Calendar,
    Users,
    Search
} from "lucide-react";

interface SearchCardProps {
    type?: "hotels" | "tours" | "packages" | "fleet" | "visa" | "yachts";
}

export default function SearchCard({ type = "hotels" }: SearchCardProps) {
    const categories = [
        { id: 'hotels', label: "Hotels", Icon: Building2 },
        { id: 'tours', label: "Tours", Icon: GlassWater },
        { id: 'fleet', label: "Fleet", Icon: Car },
        { id: 'visa', label: "Visa", Icon: Plane },
        { id: 'yachts', label: "Yachts", Icon: Sailboat }
    ];

    const initialTab = categories.findIndex(cat => cat.id === type);
    const [activeTab, setActiveTab] = useState(initialTab === -1 ? 0 : initialTab);

    return (
        <motion.div
            className="relative flex items-stretch"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            {/* ─── SLIM COMPACT SIDEBAR ─── */}
            <div className="w-[54px] bg-black/60 backdrop-blur-2xl border-l border-t border-b border-white/10 rounded-l-[20px] flex flex-col items-center py-6 gap-6 z-20">
                {categories.map((cat, idx) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveTab(idx)}
                        className="relative flex items-center justify-center outline-none group"
                    >
                        <motion.div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${activeTab === idx
                                ? "bg-gold text-night shadow-[0_5px_15px_rgba(201,151,58,0.4)]"
                                : "text-white/30 hover:text-white/70"
                                }`}
                            whileHover={{ scale: 1.1 }}
                        >
                            <cat.Icon size={18} strokeWidth={1.5} />
                        </motion.div>

                        {/* Tooltip on hover */}
                        <div className="absolute left-[60px] px-3 py-1 bg-gold text-night text-[8px] font-bold uppercase tracking-widest rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                            {cat.label}
                        </div>
                    </button>
                ))}
            </div>

            {/* ─── COMPACT LUXURY CARD ─── */}
            <div className="w-[280px] xl:w-[310px] bg-night/80 backdrop-blur-[40px] border border-white/10 rounded-r-[20px] p-6 xl:p-8 shadow-2xl relative overflow-hidden flex flex-col">

                {/* Header Section */}
                <div className="mb-6 relative z-10">
                    <span className="text-gold font-condensed tracking-[0.4em] text-[9px] uppercase font-bold block mb-1 opacity-60">
                        Stay With Us
                    </span>
                    <h2 className="text-white font-serif text-[22px] leading-tight flex items-center gap-2">
                        {categories[activeTab].label} <span className="text-[12px] opacity-20 font-sans tracking-widest uppercase">Select</span>
                    </h2>
                </div>

                {/* FIELDS CONTAINER */}
                <div className="space-y-4 relative z-10 flex-1">

                    {/* Destination Field */}
                    <div className="space-y-1.5 focus-within:translate-x-1 transition-transform">
                        <label className="text-[8px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Location</label>
                        <div className="flex items-center gap-3 border-b border-white/10 pb-2 transition-all focus-within:border-gold/50">
                            <MapPin size={14} className="text-gold opacity-60" />
                            <input
                                type="text"
                                placeholder="Where to?"
                                className="bg-transparent border-none outline-none text-white text-[13px] w-full placeholder:text-white/10"
                            />
                        </div>
                    </div>

                    {/* Date Picker Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5 cursor-pointer group">
                            <label className="text-[8px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Check In</label>
                            <div className="flex items-center justify-between border-b border-white/10 pb-2 group-hover:border-gold/30 transition-colors">
                                <span className="text-white/40 text-[11px]">Add Date</span>
                                <Calendar size={12} className="text-white/20" />
                            </div>
                        </div>
                        <div className="space-y-1.5 cursor-pointer group">
                            <label className="text-[8px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Check Out</label>
                            <div className="flex items-center justify-between border-b border-white/10 pb-2 group-hover:border-gold/30 transition-colors">
                                <span className="text-white/40 text-[11px]">Add Date</span>
                                <Calendar size={12} className="text-white/20" />
                            </div>
                        </div>
                    </div>

                    {/* Guests */}
                    <div className="space-y-1.5 cursor-pointer group">
                        <label className="text-[8px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Travelers</label>
                        <div className="flex items-center justify-between border-b border-white/10 pb-2 group-hover:border-gold/30 transition-colors">
                            <div className="flex items-center gap-2">
                                <Users size={14} className="text-gold/60" />
                                <span className="text-white/80 text-[12px] font-medium tracking-wide">2 Adults</span>
                            </div>
                            <ChevronDown size={12} className="text-white/20" />
                        </div>
                    </div>

                    {/* Compact Price Visual */}
                    <div className="pt-2">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-[8px] uppercase tracking-[0.2em] text-white/30 font-bold">Budget</span>
                            <span className="text-[10px] font-bold text-white">$ 250 - $ 5000</span>
                        </div>
                        <div className="h-[2px] bg-white/5 relative rounded-full">
                            <div className="absolute top-0 left-[20%] right-[30%] h-full bg-gold/60" />
                            <div className="absolute top-1/2 left-[20%] -translate-y-1/2 w-2 h-2 bg-white rounded-full border border-gold" />
                            <div className="absolute top-1/2 right-[30%] -translate-y-1/2 w-2 h-2 bg-white rounded-full border border-gold" />
                        </div>
                    </div>
                </div>

                {/* SUBMIT BUTTON */}
                <div className="mt-8 relative z-10">
                    <motion.button
                        className="w-full bg-gold py-4 rounded-xl shadow-lg flex items-center justify-center gap-3 group/btn"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <span className="text-night font-bold uppercase tracking-[0.3em] text-[10px]">SEARCH NOW</span>
                        <Search size={14} className="text-night opacity-60" />
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
}
