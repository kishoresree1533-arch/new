"use client";
import { useState, ChangeEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    MapPin,
    Building2,
    GlassWater,
    Car,
    Plane,
    Sailboat,
    Calendar,
    Users,
    Search,
    SlidersHorizontal,
    Plus,
    Minus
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
    const [isFocused, setIsFocused] = useState<string | null>(null);

    // Form States
    const [location, setLocation] = useState("");
    const [travelers, setTravelers] = useState(2);
    const [budget, setBudget] = useState(2500);
    const [date, setDate] = useState("");

    const handleBudgetChange = (e: ChangeEvent<HTMLInputElement>) => {
        setBudget(parseInt(e.target.value));
    };

    const incrementTravelers = () => setTravelers(prev => Math.min(prev + 1, 20));
    const decrementTravelers = () => setTravelers(prev => Math.max(prev - 1, 1));

    return (
        <motion.div
            className="relative flex flex-col w-full max-w-[480px]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            {/* ─── FLOATING CATEGORY TABS ─── */}
            <div className="flex items-center gap-1 mb-4 overflow-x-auto pb-2 scrollbar-none px-1">
                {categories.map((cat, idx) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveTab(idx)}
                        className={`relative px-5 py-2.5 rounded-full flex items-center gap-2 transition-all duration-300 whitespace-nowrap group ${activeTab === idx
                                ? "text-night"
                                : "text-white/40 hover:text-white/70 bg-white/5 backdrop-blur-md"
                            }`}
                    >
                        {activeTab === idx && (
                            <motion.div
                                layoutId="activeTabBg"
                                className="absolute inset-0 bg-gold rounded-full shadow-[0_4px_15px_rgba(201,151,58,0.4)]"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                        <cat.Icon size={16} className="relative z-10" strokeWidth={2} />
                        <span className="relative z-10 font-condensed tracking-wider text-[11px] uppercase font-bold">
                            {cat.label}
                        </span>
                    </button>
                ))}
            </div>

            {/* ─── MAIN CONSOLE CARD ─── */}
            <div className="relative group/card">
                <div className="absolute -inset-[1px] bg-gradient-to-br from-gold/30 via-transparent to-white/10 rounded-[28px] blur-[1px] opacity-10 group-hover/card:opacity-30 transition-opacity" />

                <div className="relative bg-night/85 backdrop-blur-[50px] border border-white/5 rounded-[28px] p-7 xl:p-9 shadow-[0_40px_100px_rgba(0,0,0,0.6)] overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-[60px] rounded-full pointer-events-none" />

                    <div className="space-y-6 relative z-10">
                        {/* 1. Destination Section */}
                        <div className={`group/field transition-all duration-300 ${isFocused === 'loc' ? 'scale-[1.02]' : ''}`}>
                            <label className="text-[9px] uppercase tracking-[0.3em] text-gold font-bold mb-3 block">Location</label>
                            <label className={`relative flex items-center gap-4 bg-white/5 rounded-[18px] p-4 border transition-all duration-300 cursor-text ${isFocused === 'loc' ? 'border-gold/50 bg-white/[0.08] shadow-[0_0_25px_rgba(201,151,58,0.15)]' : 'border-white/5'
                                }`}>
                                <div className={`p-2 rounded-xl transition-colors duration-300 ${isFocused === 'loc' ? 'bg-gold text-night' : 'bg-white/5 text-gold/60'}`}>
                                    <MapPin size={18} strokeWidth={1.5} />
                                </div>
                                <div className="flex-1">
                                    <input
                                        type="text"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        placeholder="Enter Destination"
                                        onFocus={() => setIsFocused('loc')}
                                        onBlur={() => setIsFocused(null)}
                                        className="bg-transparent border-none outline-none text-white text-[15px] w-full font-medium placeholder:text-white/20"
                                    />
                                    <span className="text-[10px] text-white/30 font-medium block mt-0.5">Where are you heading?</span>
                                </div>
                            </label>
                        </div>

                        {/* 2. Grid for Time and Options */}
                        <div className="grid grid-cols-2 gap-5">
                            {/* Dates Section */}
                            <div className="space-y-3">
                                <label className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-bold ml-1">Schedule</label>
                                <div className="relative group/input">
                                    <input
                                        type="date"
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        className="absolute inset-0 opacity-0 cursor-pointer z-20"
                                        id="date-input"
                                    />
                                    <div className="bg-white/5 border border-white/5 rounded-[22px] p-4 group-hover/input:bg-white/[0.08] group-hover/input:border-white/10 transition-all flex items-center justify-between relative z-10 pointer-events-none">
                                        <div className="flex flex-col">
                                            <span className={`text-[14px] font-semibold block ${date ? 'text-white' : 'text-white/40'}`}>
                                                {date ? new Date(date).toLocaleDateString() : "Pick Dates"}
                                            </span>
                                            <span className="text-[10px] text-white/20 font-medium tracking-tight">Check-in / Out</span>
                                        </div>
                                        <Calendar size={18} className="text-white/20 group-hover/input:text-gold/50 transition-colors" />
                                    </div>
                                </div>
                            </div>

                            {/* Guests Section */}
                            <div className="space-y-3">
                                <label className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-bold ml-1">Travelers</label>
                                <div className="bg-white/5 border border-white/5 rounded-[22px] p-4 flex items-center justify-between group/guests">
                                    <div className="flex flex-col">
                                        <div className="flex items-center gap-1">
                                            <span className="text-white text-[14px] font-semibold w-6 text-center">{travelers.toString().padStart(2, '0')}</span>
                                            <span className="text-white text-[14px] font-semibold">Pax</span>
                                        </div>
                                        <span className="text-[10px] text-white/20 font-medium tracking-tight">Adults, Kids</span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <button
                                            onClick={incrementTravelers}
                                            className="p-1 rounded-md bg-white/5 hover:bg-gold hover:text-night transition-all"
                                        >
                                            <Plus size={10} />
                                        </button>
                                        <button
                                            onClick={decrementTravelers}
                                            className="p-1 rounded-md bg-white/5 hover:bg-gold hover:text-night transition-all"
                                        >
                                            <Minus size={10} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 3. Budget Section */}
                        <div className="pt-2">
                            <div className="flex justify-between items-center mb-5">
                                <div className="flex items-center gap-2">
                                    <SlidersHorizontal size={14} className="text-gold opacity-60" />
                                    <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-bold">Planned Budget</span>
                                </div>
                                <span className="font-display text-[16px] text-gold tracking-widest">${budget.toLocaleString()} <span className="text-[10px] text-white/20 font-sans tracking-normal opacity-50 italic">avg.</span></span>
                            </div>
                            <div className="px-1 relative group/slider">
                                <input
                                    type="range"
                                    min="250"
                                    max="5000"
                                    step="50"
                                    value={budget}
                                    onChange={handleBudgetChange}
                                    className="w-full absolute inset-0 opacity-0 cursor-pointer z-20"
                                />
                                <div className="h-[4px] bg-white/5 relative rounded-full overflow-hidden z-10">
                                    <motion.div
                                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-gold/40 to-gold"
                                        animate={{ width: `${((budget - 250) / 4750) * 100}%` }}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                </div>
                                <div className="flex justify-between mt-2">
                                    <span className="text-[8px] text-white/20 font-bold tracking-widest">$250</span>
                                    <span className="text-[8px] text-white/20 font-bold tracking-widest">$5000</span>
                                </div>
                            </div>
                        </div>

                        {/* 4. CTA Button */}
                        <div className="relative pt-2">
                            <motion.button
                                className="w-full bg-gold py-5 rounded-[20px] shadow-[0_20px_40px_rgba(201,151,58,0.2)] flex items-center justify-center gap-3 group/btn relative overflow-hidden"
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                                <span className="text-night font-bold uppercase tracking-[0.4em] text-[11px] relative z-10">SEARCH EXPERIENCE</span>
                                <div className="w-8 h-8 rounded-full bg-night/10 flex items-center justify-center relative z-10 group-hover/btn:bg-night/20 transition-colors">
                                    <Search size={16} className="text-night" strokeWidth={2.5} />
                                </div>
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
