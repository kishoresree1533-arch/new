"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
    CheckCircle2,
    ArrowRight,
    Globe2,
    ShieldCheck,
    Zap,
    Search,
    FileCheck,
    Send,
    BadgeCheck,
    MapPin,
    Clock,
    Plus,
    Calendar,
    Users,
    ChevronDown,
    Heart,
    Star,
    ArrowLeft,
    Tag,
    Trophy,
    Compass
} from "lucide-react";

const PACKAGES = [
    {
        id: "14-days",
        title: "14 Days Tourist",
        duration: "14 Days",
        subtitle: "14 Days Tourist",
        desc: "Ideal for short business trips or transit visits through the UAE.",
        image: "/assets/14_days_tourist.jpg",
        categories: ["Tourist", "Express"]
    },
    {
        id: "30-days",
        title: "30 Days Tourist",
        duration: "30 Days",
        subtitle: "30 Days Tourist",
        desc: "The standard choice for tourists exploring Dubai and other emirates.",
        image: "/assets/30_days_tourist.jpg",
        categories: ["Tourist"]
    },
    {
        id: "60-days",
        title: "60 Days Tourist",
        duration: "60 Days",
        subtitle: "60 Days Tourist",
        desc: "Extended stay for those who want to experience the complete UAE lifestyle.",
        image: "/assets/60_days_tourist.jpg",
        categories: ["Tourist", "Business"]
    },
    {
        id: "extension",
        title: "Visa Extension",
        duration: "Flexible",
        subtitle: "Visa Extension",
        desc: "Extend your stay without the need to exit the country. Hassle-free renewal.",
        image: "/assets/visa_extension.jpg",
        categories: ["Extension"]
    }
];

const INTERNATIONAL_VISAS = [
    { country: "Schengen Visa", region: "Europe", icon: "🇪🇺" },
    { country: "UK Visa", region: "United Kingdom", icon: "🇬🇧" },
    { country: "Singapore Visa", region: "Southeast Asia", icon: "🇸🇬" },
    { country: "Thailand Visa", region: "Southeast Asia", icon: "🇹🇭" },
    { country: "Malaysia Visa", region: "Southeast Asia", icon: "🇲🇾" },
    { country: "Turkey Visa", region: "Europe/Asia", icon: "🇹🇷" }
];

const PROTOCOL_STEPS = [
    {
        phase: "PHASE 01",
        title: "Digital Consultation",
        desc: "Our journey begins with a deep-dive digital assessment. We decode complex consulate requirements into a personalized roadmap tailored to your profile.",
        icon: Search
    },
    {
        phase: "PHASE 02",
        title: "Precision Curation",
        desc: "Every document is a crucial piece of the narrative. Our experts curate your bespoke application folder with surgical precision and 100% compliance.",
        icon: FileCheck
    },
    {
        phase: "PHASE 03",
        title: "Consular Submission",
        desc: "Real-time logistical management of your file. We bridge the gap between your aspirations and the embassy's rigorous standards with total transparency.",
        icon: Send
    },
    {
        phase: "PHASE 04",
        title: "Secure Finalization",
        desc: "The destination reached. Secure, encrypted delivery of your travel credentials directly to your global residence, wherever you are.",
        icon: BadgeCheck
    }
];

export default function VisaContent() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredPackages = activeCategory === "All"
        ? PACKAGES
        : PACKAGES.filter(pkg => pkg.categories.includes(activeCategory));

    return (
        <div className="bg-white text-[#1A1A1A] font-sans">

            {/* ─── NEW SECTION: BEAUTIFUL PLACES GALLERY ─── */}
            <section className="py-20 md:py-32 overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
                    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                        {/* Left Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:w-1/3 space-y-8"
                        >
                            <div className="space-y-6 text-center lg:text-left">
                                <span className="flex items-center gap-3 text-[#FF6B2C] font-bold text-xs uppercase tracking-[0.4em] justify-center lg:justify-start">
                                    <MapPin size={14} /> Start your journey
                                </span>
                                <h2 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]">
                                    Explore the <br /> Beautiful Places <br /> Around World
                                </h2>
                                <p className="text-gray-400 text-lg leading-relaxed max-w-sm mx-auto lg:mx-0">
                                    Precision, luxury, and speed are at the heart of our worldwide visa management solutions.
                                </p>
                                <button className="px-10 py-5 bg-[#FF6B2C] text-white rounded-full font-bold text-[10px] tracking-widest uppercase hover:bg-black transition-all shadow-xl shadow-[#FF6B2C]/20">
                                    Discover Now
                                </button>
                            </div>
                        </motion.div>

                        {/* Right Pill Cards */}
                        <div className="lg:w-2/3 flex gap-6 overflow-x-auto pb-10 no-scrollbar snap-x">
                            {[
                                { name: "Egypt", tag: "12 Tours", img: "/assets/trip_egypt.png", bg: "bg-orange-100" },
                                { name: "Greece", tag: "8 Tours", img: "/assets/trip_greece.png", bg: "bg-blue-600" },
                                { name: "Scotland", tag: "15 Tours", img: "/assets/trip_scotland.png", bg: "bg-teal-500" },
                                { name: "Georgia", tag: "10 Tours", img: "/assets/georgia_new.png", bg: "bg-amber-100" }
                            ].map((place, i) => (
                                <motion.div
                                    key={place.name}
                                    initial={{ opacity: 0, scale: 0.9, y: 30 }}
                                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="relative flex-shrink-0 w-[240px] md:w-[280px] snap-center group select-none"
                                >
                                    <div className="relative aspect-[10/16] rounded-[150px] overflow-hidden shadow-2xl transition-transform duration-700 group-hover:-translate-y-4">
                                        <Image src={place.img} alt={place.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />

                                        <div className="absolute bottom-10 inset-x-0 text-center text-white space-y-2">
                                            <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest w-fit mx-auto mb-4 border border-white/20">
                                                {place.tag}
                                            </div>
                                            <h4 className="text-3xl font-bold tracking-tight">{place.name}</h4>
                                        </div>

                                        {/* Bottom Colored Shape Overlay */}
                                        <div className={`absolute -bottom-10 inset-x-0 h-24 ${place.bg} opacity-20 blur-2xl group-hover:opacity-40 transition-opacity`} />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── NEW SECTION: COMPANY EXPERIENCE ─── */}
            <section className="py-20 md:py-32 bg-[#FBFBFB]">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

                        {/* Left Overlapping Images */}
                        <div className="relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="relative w-[85%] aspect-[1/1.1] rounded-[40px] overflow-hidden shadow-2xl border-[12px] border-white"
                            >
                                <Image src="/assets/im6.jpg" alt="Travel Company" fill className="object-cover" />
                                {/* Discount Badge */}
                                <div className="absolute top-10 right-10 w-24 h-24 rounded-full bg-white/95 backdrop-blur-md flex flex-col items-center justify-center text-black border border-gray-100 shadow-xl z-20">
                                    <div className="text-xl font-black">15%</div>
                                    <div className="text-[8px] font-bold uppercase tracking-widest">Discount</div>
                                </div>
                            </motion.div>

                            {/* Secondary Smaller Image */}
                            <motion.div
                                initial={{ opacity: 0, x: 50, y: 50 }}
                                whileInView={{ opacity: 1, x: 0, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="absolute -bottom-12 right-0 w-[55%] aspect-video rounded-[30px] overflow-hidden border-[10px] border-white shadow-2xl z-10"
                            >
                                <Image src="/assets/im7.jpg" alt="Secondary" fill className="object-cover" />
                            </motion.div>

                            {/* Decorative Icon */}
                            <div className="absolute -top-10 -left-10 text-[#FF6B2C] opacity-20 hidden md:block">
                                <Compass size={120} strokeWidth={1} />
                            </div>
                        </div>

                        {/* Right Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-10"
                        >
                            <div className="space-y-6">
                                <span className="flex items-center gap-3 text-[#FF6B2C] font-bold text-xs uppercase tracking-[0.4em]">
                                    <Globe2 size={14} /> Get to know us
                                </span>
                                <h3 className="text-5xl md:text-6xl font-bold tracking-tight text-[#1A1A1A] leading-[1.1]">
                                    Experience the World <br /> with Our Company
                                </h3>
                                <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
                                    We provide high-end, multi-tier visa compliance and travel management. Navigating international travel documentation has never been this seamless.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="flex gap-6 items-start group">
                                    <div className="w-16 h-16 rounded-2xl bg-[#FF6B2C]/10 flex items-center justify-center text-[#FF6B2C] shrink-0 group-hover:bg-[#FF6B2C] group-hover:text-white transition-all">
                                        <Users size={28} />
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="text-xl font-bold text-[#1A1A1A]">Friendly Guide</h4>
                                        <p className="text-gray-400 text-sm leading-relaxed">Expert guidance throughout your documentation process.</p>
                                    </div>
                                </div>
                                <div className="flex gap-6 items-start group">
                                    <div className="w-16 h-16 rounded-2xl bg-[#1B4E6B]/10 flex items-center justify-center text-[#1B4E6B] shrink-0 group-hover:bg-[#1B4E6B] group-hover:text-white transition-all">
                                        <ShieldCheck size={28} />
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="text-xl font-bold text-[#1A1A1A]">Safety Travel</h4>
                                        <p className="text-gray-400 text-sm leading-relaxed">100% security guarantee for all your legal credentials.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Award Box & Lists */}
                            <div className="flex flex-col md:flex-row gap-10 items-center">
                                <div className="p-8 bg-white rounded-[35px] shadow-sm border border-gray-100 flex flex-col items-center gap-4 w-fit min-w-[200px]">
                                    <div className="w-14 h-14 rounded-full bg-[#FF6B2C] flex items-center justify-center text-white shadow-lg">
                                        <Trophy size={24} />
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-black text-[#1A1A1A]">Award</div>
                                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Winning Agency</div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        "Professional and Secure Documentation",
                                        "Global Support in 180+ Countries",
                                        "Expert Priority Filing Protocol"
                                    ].map(item => (
                                        <div key={item} className="flex items-center gap-3 text-sm font-bold text-[#1A1A1A]">
                                            <CheckCircle2 size={16} className="text-[#FF6B2C]" /> {item}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button className="px-12 py-6 bg-[#FF6B2C] text-white rounded-full font-bold text-xs tracking-[0.2em] uppercase hover:bg-black transition-all shadow-2xl shadow-[#FF6B2C]/20">
                                Discover Now
                            </button>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ─── SECTION 1: THE MANIFESTO ─── */}
            <section className="py-24 text-center">
                <div className="max-w-[1400px] mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        <div className="flex items-center justify-center gap-4 mb-4">
                            <div className="flex -space-x-3">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                                        <Image src={`/assets/im${i + 4}.jpg`} alt="User" width={32} height={32} className="object-cover" />
                                    </div>
                                ))}
                            </div>
                            <span className="text-gray-400 text-[10px] font-bold tracking-widest uppercase">Verified Experts • 5k+ Clients</span>
                        </div>
                        <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-[#1A1A1A] leading-[1]">
                            Visa Travels means <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B4E6B] to-gray-400">Going Places</span>
                        </h2>
                        <div className="w-24 h-24 mx-auto mt-8 relative">
                            <div className="absolute inset-0 border-[1px] border-dashed border-[#1B4E6B] rounded-full animate-spin duration-[10s]" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Globe2 size={32} className="text-[#1B4E6B]" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ─── SECTION 2: NOT YOUR BORING AGENT ─── */}
            <section className="py-24 bg-[#FBFBFB]">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-10">
                            <div className="space-y-6">
                                <span className="text-[#1B4E6B] font-bold text-xs uppercase tracking-[0.4em] px-4 py-2 bg-white rounded-full shadow-sm w-fit block">
                                    It's For You
                                </span>
                                <h3 className="text-6xl font-bold tracking-tighter text-[#1A1A1A] leading-[1.1]">
                                    Not Your Boring <br /> Travel Agent
                                </h3>
                                <p className="text-gray-500 text-xl leading-relaxed max-w-lg">
                                    We plan chic, curated trips with good vibes and better people. Your journey should be as unique as your destination.
                                </p>
                            </div>
                            <button className="px-10 py-5 bg-black text-white rounded-2xl font-bold text-sm tracking-widest uppercase hover:bg-[#1B4E6B] transition-all shadow-xl group">
                                Book a Session <ArrowRight size={18} className="inline ml-3 group-hover:translate-x-2 transition-transform" />
                            </button>
                        </div>

                        {/* Staggered Gallery */}
                        <div className="grid grid-cols-3 gap-6 items-end">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="relative aspect-[4/6] rounded-[35px] overflow-hidden translate-y-12 shadow-2xl"
                            >
                                <Image src="/assets/14_days_tourist.jpg" alt="Gallery 1" fill className="object-cover" />
                                <div className="absolute bottom-6 left-6 right-6 p-4 backdrop-blur-md bg-white/10 rounded-2xl text-white">
                                    <div className="text-xs font-bold uppercase tracking-widest">14 Days</div>
                                    <div className="text-lg font-bold">Express</div>
                                </div>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 }}
                                className="relative aspect-[4/5] rounded-[35px] overflow-hidden shadow-2xl"
                            >
                                <Image src="/assets/30_days_tourist.jpg" alt="Gallery 2" fill className="object-cover" />
                                <div className="absolute bottom-6 left-6 right-6 p-4 backdrop-blur-md bg-white/10 rounded-2xl text-white">
                                    <div className="text-xs font-bold uppercase tracking-widest">30 Days</div>
                                    <div className="text-lg font-bold">Tourist</div>
                                </div>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 }}
                                className="relative aspect-[4/6] rounded-[35px] overflow-hidden translate-y-20 shadow-2xl"
                            >
                                <Image src="/assets/60_days_tourist.jpg" alt="Gallery 3" fill className="object-cover" />
                                <div className="absolute bottom-6 left-6 right-6 p-4 backdrop-blur-md bg-white/10 rounded-2xl text-white">
                                    <div className="text-xs font-bold uppercase tracking-widest">60 Days</div>
                                    <div className="text-lg font-bold">Premium</div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── SECTION 3: PICK THE PLACE ─── */}
            <section className="py-24">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                        <div className="space-y-4">
                            <span className="text-[#1B4E6B] font-bold text-xs uppercase tracking-[0.4em] block">Popular Destinations • UAE</span>
                            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-[#1A1A1A]">Pick the Place</h2>
                        </div>
                        <p className="text-gray-400 max-w-sm text-right font-medium">
                            We have great options for everyone and every budget. Start your journey with confidence.
                        </p>
                    </div>

                    {/* Filter Bar */}
                    <div className="flex flex-wrap gap-4 mb-16 p-2 bg-[#F8F9FA] rounded-[30px] w-fit">
                        {["All", "Tourist", "Business", "Express", "Extension"].map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-8 py-4 rounded-[25px] font-bold text-xs tracking-widest uppercase transition-all ${activeCategory === cat ? "bg-black text-white shadow-lg" : "text-gray-400 hover:text-black"}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Package Cards Grid */}
                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        <AnimatePresence mode='popLayout'>
                            {filteredPackages.map((pkg, i) => (
                                <motion.div
                                    key={pkg.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4 }}
                                    className="bg-white rounded-[45px] overflow-hidden group shadow-sm hover:shadow-2xl transition-all duration-700 border border-gray-100"
                                >
                                    <div className="relative aspect-[16/11] m-4 rounded-[35px] overflow-hidden">
                                        <Image src={pkg.image} alt={pkg.title} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                        <div className="absolute top-6 left-6">
                                            <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold text-[#1B4E6B] flex items-center gap-2">
                                                <Zap size={12} fill="currentColor" /> POPULAR
                                            </div>
                                        </div>
                                        <div className="absolute top-6 right-6">
                                            <div className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-[#FF4A55] transition-all cursor-pointer">
                                                <Heart size={18} />
                                            </div>
                                        </div>
                                        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                                            <div className="bg-black/60 backdrop-blur-md px-5 py-3 rounded-2xl text-white flex items-center gap-3">
                                                <Calendar size={16} className="text-white/60" />
                                                <span className="text-xs font-bold">{pkg.duration}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-8 space-y-4">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4 className="text-2xl font-bold text-[#1A1A1A] group-hover:text-[#1B4E6B] transition-colors">{pkg.title}</h4>
                                                <p className="text-gray-400 text-sm font-medium mt-1">{pkg.subtitle}</p>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-[10px] font-bold text-gray-300 uppercase tracking-widest leading-none mb-1">Starts From</div>
                                                <div className="text-2xl font-black text-[#1A1A1A]">AED 299</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4 py-4 border-y border-gray-50 text-gray-400 text-xs">
                                            <div className="flex items-center gap-1.5">
                                                <Star size={14} className="text-[#FFB800]" fill="currentColor" />
                                                <span className="font-bold text-black">4.9</span>
                                                <span>(2.4k)</span>
                                            </div>
                                            <div className="w-1 h-1 rounded-full bg-gray-200" />
                                            <div className="flex items-center gap-1.5 uppercase font-bold tracking-widest text-[9px]">
                                                <ShieldCheck size={14} /> Guaranteed
                                            </div>
                                        </div>

                                        <button className="w-full py-5 bg-[#F8F9FA] group-hover:bg-[#1B4E6B] text-black group-hover:text-white rounded-[25px] font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3">
                                            Book This Package <ArrowRight size={16} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            {/* ─── SECTION 4: THE AERCARE PROTOCOL (Workflow) ─── */}
            <section className="py-24 bg-[#1A1A1A] text-white rounded-[80px] mx-6 lg:mx-20 relative overflow-hidden shadow-3xl mb-24">
                <div className="max-w-[1200px] mx-auto px-10 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                        <div className="lg:col-span-5 space-y-12">
                            <div className="space-y-6">
                                <span className="text-[#1B4E6B] font-bold text-xs uppercase tracking-[0.5em] block">The Protocol</span>
                                <h3 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9]">
                                    The AerCare <br /> Process.
                                </h3>
                            </div>
                            <div className="p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] space-y-6">
                                <div className="w-16 h-16 rounded-full bg-[#1B4E6B] flex items-center justify-center shadow-xl">
                                    <Send size={28} />
                                </div>
                                <p className="text-white/60 text-lg leading-relaxed">
                                    A multi-tier compliance framework designed for the ultra-modern traveler. Precision and speed at the heart of our operations.
                                </p>
                            </div>
                        </div>

                        <div className="lg:col-span-7 space-y-4">
                            {PROTOCOL_STEPS.map((step, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-10 rounded-[45px] bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-between group group/step cursor-pointer"
                                >
                                    <div className="flex items-center gap-8">
                                        <div className="text-4xl font-black text-white/10 group-hover/step:text-[#1B4E6B] transition-colors">0{i + 1}</div>
                                        <div className="space-y-1">
                                            <h4 className="text-2xl font-bold group-hover/step:translate-x-2 transition-transform">{step.title}</h4>
                                            <p className="text-white/30 text-sm max-w-md line-clamp-1 group-hover/step:line-clamp-none transition-all">{step.desc}</p>
                                        </div>
                                    </div>
                                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover/step:bg-white group-hover/step:text-black transition-all">
                                        <ArrowRight size={20} />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── SECTION 5: FINAL CTA ─── */}
            <section className="py-24 text-center">
                <div className="max-w-[1400px] mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="bg-[#F8F9FA] py-24 rounded-[100px] space-y-10"
                    >
                        <h2 className="text-6xl md:text-9xl font-bold tracking-tighter text-[#1A1A1A]">
                            Ready to go?
                        </h2>
                        <p className="text-gray-400 text-xl font-medium">Join 5,000+ happy travelers this season.</p>
                        <button className="px-16 py-8 bg-black text-white rounded-full font-bold text-sm uppercase tracking-widest hover:bg-[#1B4E6B] transition-all shadow-2xl">
                            Get Your Visa Now <ArrowRight size={20} className="inline ml-4" />
                        </button>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
