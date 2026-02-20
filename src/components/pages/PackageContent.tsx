"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { Clock, Star, Heart, Share2, MapPin, ArrowRight, Plane, Building2, Compass, Shield, Zap, Globe, MessageSquare, Anchor } from "lucide-react";

const PACKAGES = [
    {
        title: "Dubai Luxury Weekend",
        days: "3 Days / 2 Nights",
        type: "Luxury",
        price: "$2,499",
        img: "https://images.unsplash.com/photo-1546412414-8035e1776c9a?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        reviews: 24,
        location: "Dubai, UAE"
    },
    {
        title: "UAE Explorer",
        days: "7 Days / 6 Nights",
        type: "Family",
        price: "$5,999",
        img: "https://images.unsplash.com/photo-1570161405063-4467389140f0?auto=format&fit=crop&w=800&q=80",
        rating: 5.0,
        reviews: 18,
        location: "Abu Dhabi & Beyond"
    },
    {
        title: "Desert & City Escape",
        days: "5 Days / 4 Nights",
        type: "Adventure",
        price: "$3,799",
        img: "https://images.unsplash.com/photo-1451187530230-b230eb73918a?auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        reviews: 32,
        location: "Liwa Desert"
    },
    {
        title: "Umrah Signature",
        days: "10 Days",
        type: "Sacred",
        price: "$4,200",
        img: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80",
        rating: 5.0,
        reviews: 56,
        location: "Makkah & Madinah"
    },
    {
        title: "Abu Dhabi F1 VIP",
        days: "4 Days / 3 Nights",
        type: "Prestige",
        price: "$12,500",
        img: "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        reviews: 12,
        location: "Yas Marina Circuit"
    },
    {
        title: "Musandam Royal Cruise",
        days: "Day Trip / Overnight",
        type: "Marine",
        price: "$1,800",
        img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        reviews: 41,
        location: "Musandam, Oman"
    },
    {
        title: "Sharjah Heritage Soul",
        days: "3 Days / 2 Nights",
        type: "Culture",
        price: "$1,500",
        img: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800&q=80",
        rating: 5.0,
        reviews: 29,
        location: "Heart of Sharjah"
    },
    {
        title: "Maldives Private Access",
        days: "6 Days / 5 Nights",
        type: "International",
        price: "$15,000",
        img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
        rating: 5.0,
        reviews: 8,
        location: "Private Island, Maldives"
    }
];

export default function PackageContent() {
    const [activeIndex, setActiveIndex] = useState(0);

    const next = () => setActiveIndex((prev) => (prev + 1) % PACKAGES.length);
    const prev = () => setActiveIndex((prev) => (prev - 1 + PACKAGES.length) % PACKAGES.length);

    return (
        <div className="bg-[#050505]">
            {/* ─── SECTION: THE JEWEL-CUT GALLERY (COMPACT) ─── */}
            <section className="pt-24 pb-4 relative overflow-hidden bg-[#050505]">
                {/* Visual Atmosphere */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
                    <div className="absolute top-[10%] left-[10%] w-[300px] h-[300px] bg-gold/5 blur-[100px] rounded-full" />
                </div>

                <div className="max-w-[1500px] mx-auto px-6 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-baseline mb-8 gap-12">
                        <div className="space-y-4">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-4"
                            >
                                <span className="text-gold font-black text-[10px] tracking-[1em] uppercase">Private Selection</span>
                                <div className="h-[1px] w-12 bg-gold" />
                            </motion.div>
                            <h2 className="text-5xl md:text-[64px] font-black text-white uppercase tracking-tighter leading-none">
                                <span className="block">Curated</span>
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/40 via-white to-white/40 italic font-serif lowercase tracking-normal font-medium leading-[0.8] -mt-2">Edition.</span>
                            </h2>
                        </div>

                        {/* Rotary Navigation Hook */}
                        <div className="flex items-center gap-10">
                            <div className="relative w-20 h-20 flex items-center justify-center">
                                <svg className="absolute inset-0 w-full h-full rotate-[-90deg]">
                                    <circle cx="40" cy="40" r="38" fill="none" stroke="white" strokeOpacity="0.05" strokeWidth="1" />
                                    <motion.circle
                                        cx="40" cy="40" r="38" fill="none" stroke="#D4AF37" strokeWidth="2"
                                        strokeDasharray="239"
                                        animate={{ strokeDashoffset: 239 - (239 * (activeIndex + 1)) / PACKAGES.length }}
                                    />
                                </svg>
                                <span className="text-xl font-black text-white">{activeIndex + 1}</span>
                            </div>
                            <div className="flex gap-4">
                                <button onClick={prev} className="w-14 h-14 rounded-full border border-white/5 flex items-center justify-center hover:border-gold group transition-all">
                                    <ArrowRight size={20} className="rotate-180 text-white/20 group-hover:text-gold transition-all" />
                                </button>
                                <button onClick={next} className="w-14 h-14 rounded-full border border-white/5 flex items-center justify-center hover:border-gold group transition-all">
                                    <ArrowRight size={20} className="text-white/20 group-hover:text-gold transition-all" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Uniform Jewel-Cut Ribbon */}
                    <div className="flex flex-col lg:flex-row gap-6 justify-center min-h-[500px]">
                        {PACKAGES.map((pkg, i) => {
                            const isActive = i === activeIndex;

                            return (
                                <motion.div
                                    key={pkg.title}
                                    initial={false}
                                    animate={{
                                        opacity: isActive ? 1 : 0.4,
                                        scale: isActive ? 1.02 : 0.95,
                                        y: isActive ? -10 : 0
                                    }}
                                    onClick={() => setActiveIndex(i)}
                                    className="relative flex-1 min-w-[280px] h-[450px] cursor-pointer group"
                                >
                                    {/* The Jewel Cut Frame */}
                                    <div className="relative w-full h-full rounded-[40px] overflow-hidden border border-white/5 bg-[#0a0a0a]">
                                        <motion.div
                                            whileHover={{ scale: 1.1 }}
                                            transition={{ duration: 1.5, ease: "circOut" }}
                                            className="absolute inset-0"
                                        >
                                            <Image src={pkg.img} alt={pkg.title} fill className="object-cover" />
                                        </motion.div>

                                        {/* Geometric Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                                        {/* Uniform Card ID */}
                                        <div className="absolute top-8 left-8 flex items-center gap-3 text-white/20 font-black text-[9px] tracking-[0.5em]">
                                            <span>COLLECTION</span>
                                            <span>/</span>
                                            <span>0{i + 1}</span>
                                        </div>

                                        {/* Floating Glass Data Pane */}
                                        <div className={`absolute inset-x-6 bottom-6 rounded-[30px] bg-white/5 backdrop-blur-2xl border border-white/10 p-6 transition-all duration-700 transform ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                                            <div className="space-y-4">
                                                <div className="space-y-1">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-[8px] font-black text-gold uppercase tracking-[0.3em]">{pkg.type} EDITION</span>
                                                        <div className="flex items-center gap-1">
                                                            <Star size={8} className="text-gold fill-gold" />
                                                            <span className="text-[9px] text-white/60">{pkg.rating}</span>
                                                        </div>
                                                    </div>
                                                    <h3 className="text-xl font-black text-white uppercase tracking-tight leading-none">
                                                        {pkg.title}
                                                    </h3>
                                                </div>

                                                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                                    <div className="flex flex-col">
                                                        <span className="text-[8px] text-white/20 uppercase tracking-widest font-black mb-1">Standard Rate</span>
                                                        <span className="text-xl font-black text-gold tracking-widest leading-none">{pkg.price}</span>
                                                    </div>
                                                    <motion.div
                                                        whileHover={{ rotate: 45, backgroundColor: "#D4AF37" }}
                                                        className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-xl transition-colors duration-500"
                                                    >
                                                        <ArrowRight size={16} />
                                                    </motion.div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Vertical Metadata Hook (Visible when inactive) */}
                                    <div className={`absolute -right-2 top-1/2 -translate-y-1/2 rotate-90 transition-opacity duration-700 ${isActive ? 'opacity-0' : 'opacity-20'}`}>
                                        <span className="text-[9px] font-black text-white uppercase tracking-[1em] whitespace-nowrap">
                                            {pkg.location} — {pkg.days}
                                        </span>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ─── SECTION: THE ADVANTAGE (ARCHITECTURAL NARRATIVE) ─── */}
            <section className="pt-4 md:pt-6 pb-20 md:pb-24 bg-[#010605] relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-[#050505] to-transparent opacity-60" />
                    <div className="absolute top-[20%] -left-20 w-[800px] h-[800px] bg-gold/5 blur-[150px] rounded-full animate-pulse" />
                    <div className="absolute bottom-[20%] -right-20 w-[800px] h-[800px] bg-white/[0.02] blur-[150px] rounded-full" />
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                        style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
                </div>

                <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
                    <div className="text-center mb-12 md:mb-16 relative">
                        <div className="relative z-10 space-y-4">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="flex items-center justify-center gap-4"
                            >
                                <div className="h-[1px] w-12 bg-gold/50" />
                                <span className="text-gold font-black text-[10px] tracking-[1.5em] uppercase">The Sovereign Edge</span>
                                <div className="h-[1px] w-12 bg-gold/50" />
                            </motion.div>
                            <h2 className="text-4xl md:text-[70px] font-black text-white uppercase tracking-tighter leading-[0.8]">
                                High <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/20 via-white to-white/40 italic font-serif lowercase tracking-normal font-medium">Standards.</span>
                            </h2>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-x-1/2" />

                        <div className="space-y-20 md:space-y-24">
                            {[
                                {
                                    id: "01",
                                    label: "Safety",
                                    title: "Global Safety Assurance",
                                    desc: "We guarantee complete security throughout your voyage. Our elite support team is available at any moment, backup by fully official certification and comprehensive gold-standard insurance.",
                                    img1: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800",
                                    img2: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800",
                                    side: "right"
                                },
                                {
                                    id: "02",
                                    label: "Elite",
                                    title: "Bespoke Regional Expertise",
                                    desc: "We are the leading agency specialized in GCC and Middle Eastern destinations. With over 10 years of operational excellence, we have developed our own unique way of discovering the peninsula.",
                                    img1: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=800",
                                    img2: "https://images.unsplash.com/photo-1540962351504-03099e0a75c3?q=80&w=800",
                                    side: "left"
                                },
                                {
                                    id: "03",
                                    label: "Legacy",
                                    title: "Legacy & Traditions",
                                    desc: "With us, you experience more than just a destination; you'll encounter its unique culture and heritage. National cuisine and local lifestyle are just the beginning of your journey.",
                                    img1: "https://images.unsplash.com/photo-1551882547-ff43c61ae3b3?q=80&w=800",
                                    img2: "https://images.unsplash.com/photo-1534008843454-917468396162?q=80&w=800",
                                    side: "right"
                                },
                                {
                                    id: "04",
                                    label: "Guide",
                                    title: "Enthusiastic Journeys",
                                    desc: "Travel is joy! Our guides are the most enthusiastic experts in the region. At AeroSafe, we ensure there are no monotonous lectures—only perfectly curated, educational experiences.",
                                    img1: "https://images.unsplash.com/photo-1507679799987-c71c14360ca0?q=80&w=800",
                                    img2: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800",
                                    side: "left"
                                }
                            ].map((adv, i) => (
                                <div key={adv.id} className={`relative flex flex-col ${adv.side === 'right' ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16 md:gap-32`}>
                                    <div className="absolute left-[30px] md:left-1/2 top-4 -translate-x-1/2 z-30">
                                        <div className="relative group/anchor">
                                            <div className="w-16 h-16 rounded-full bg-[#050505] border border-white/20 flex flex-col items-center justify-center shadow-2xl transition-all duration-500 group-hover/anchor:border-gold">
                                                <span className="text-[8px] font-black text-white/30 tracking-widest leading-none mb-1">{adv.label}</span>
                                                <span className="text-sm font-black text-white leading-none">{adv.id}</span>
                                            </div>
                                            <div className="absolute inset-0 w-16 h-16 rounded-full border border-gold/40 animate-ping opacity-10" />
                                        </div>
                                    </div>

                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.8, delay: 0.2 }}
                                        className={`flex-1 text-center md:text-left ${adv.side === 'right' ? 'md:pl-24' : 'md:pr-24'} pt-24 md:pt-0 pl-20 md:pl-0`}
                                    >
                                        <div className="space-y-8 relative">
                                            <div className={`flex items-center justify-center md:justify-start gap-4 text-white/20 ${adv.side === 'right' ? '' : 'md:flex-row-reverse'}`}>
                                                <div className="h-[1px] w-12 bg-white/10" />
                                                <span className="text-[10px] font-black uppercase tracking-[0.5em]">Advantage {adv.id}</span>
                                            </div>

                                            <h3 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.9] group">
                                                {adv.title.split(' ').map((word, index) => (
                                                    <span key={index} className={index % 2 !== 0 ? "text-transparent bg-clip-text bg-gradient-to-r from-white via-white/50 to-white/20 italic font-serif lowercase tracking-normal font-medium" : ""}>
                                                        {word}{' '}
                                                    </span>
                                                ))}
                                            </h3>

                                            <p className="text-white/40 text-xl md:text-2xl font-light leading-relaxed italic max-w-xl mx-auto md:mx-0 group-hover:text-white/60 transition-colors">
                                                \"{adv.desc}\"
                                            </p>

                                            <div className={`pt-6 flex justify-center md:justify-start ${adv.side === 'right' ? '' : 'md:flex-row-reverse'}`}>
                                                <button className="flex items-center gap-4 text-gold font-black text-[9px] tracking-[0.4em] uppercase group/btn">
                                                    Explore Case Study
                                                    <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center group-hover/btn:bg-gold group-hover/btn:text-black transition-all">
                                                        <ArrowRight size={14} />
                                                    </div>
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>

                                    <div className={`flex-1 flex items-center ${adv.side === 'right' ? 'justify-end order-first md:order-last pl-20 md:pl-0' : 'justify-start order-first md:order-last pl-20 md:pl-0'}`}>
                                        <div className="relative group/eclipse">
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                                                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                                                transition={{ duration: 1.2, ease: "circOut" }}
                                                className="relative w-72 h-72 md:w-[450px] md:h-[450px] rounded-full overflow-hidden border border-white/5 shadow-[0_0_80px_rgba(0,0,0,0.5)] z-10"
                                            >
                                                <Image src={adv.img1} alt={adv.title} fill className="object-cover scale-110 group-hover/eclipse:scale-125 transition-transform duration-[4s]" />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                            </motion.div>

                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.8, x: adv.side === 'right' ? -50 : 50 }}
                                                whileInView={{ opacity: 1, scale: 1, x: adv.side === 'right' ? -120 : 120 }}
                                                transition={{ duration: 1.5, ease: "circOut", delay: 0.3 }}
                                                className="absolute bottom-[-10%] right-[-10%] md:right-[-15%] w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-[#010605] shadow-2xl z-20 grayscale hover:grayscale-0 transition-all duration-1000 group-hover/eclipse:-translate-y-4"
                                            >
                                                <Image src={adv.img2} alt={adv.title} fill className="object-cover" />
                                                <div className="absolute inset-0 border border-white/20 rounded-full" />
                                            </motion.div>
                                            <div className="absolute inset-[-30px] rounded-full border border-gold/5 animate-[spin_30s_linear_infinite]" />
                                            <div className="absolute inset-[-60px] rounded-full border border-white/5 animate-[spin_40s_linear_infinite_reverse]" />
                                            <motion.div
                                                animate={{ y: [0, -10, 0] }}
                                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                                className={`absolute ${adv.side === 'right' ? 'top-10 -left-10' : 'top-10 -right-10'} z-30 px-6 py-3 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-full shadow-2xl`}
                                            >
                                                <span className="text-[9px] font-black text-gold uppercase tracking-widest whitespace-nowrap">Verified Excellence</span>
                                            </motion.div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── SECTION: TAILORED EXPERIENCES (EDITORIAL STORYTELLING) ─── */}
            <section className="py-16 bg-[#0B0F14] relative overflow-hidden">
                <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#010605] to-transparent opacity-80" />
                    <div className="absolute w-[800px] h-[800px] border border-[#C6A75E]/5 rounded-full" />
                    <div className="absolute w-[1200px] h-[1200px] border border-[#C6A75E]/[0.02] rounded-full" />
                    <div className="absolute w-[1600px] h-[1600px] border border-[#C6A75E]/[0.01] rounded-full" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C6A75E]/[0.03] rounded-full blur-[120px]" />
                </div>

                <div className="max-w-[1400px] mx-auto px-6 relative z-10 text-center">
                    <div className="max-w-4xl mx-auto space-y-8 mb-12">
                        <motion.span
                            initial={{ opacity: 0, letterSpacing: "0.2em" }}
                            whileInView={{ opacity: 1, letterSpacing: "0.8em" }}
                            transition={{ duration: 1.5 }}
                            className="text-[#C6A75E] font-black text-[10px] uppercase block"
                        >
                            Tailored Experiences
                        </motion.span>

                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: "circOut" }}
                            className="text-7xl md:text-9xl font-black text-white leading-none tracking-tighter"
                        >
                            <span className="font-serif block md:inline font-light normal-case tracking-tight">Crafting your</span><br className="hidden md:block" />
                            <span className="text-[#C6A75E] italic font-serif lowercase font-medium ml-4">perfect story.</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="text-white/40 text-xl md:text-2xl font-light italic leading-relaxed max-w-3xl mx-auto"
                        >
                            Beyond just travel, we curate moments that stay with you forever. From skyline escapes to desert exclusives, every journey is designed around you.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-24 lg:gap-40 pt-20 border-t border-white/5 max-w-[1200px] mx-auto">
                        {[
                            {
                                icon: <Plane size={24} strokeWidth={1.5} />,
                                title: "Flights",
                                subtitle: "Global Connectivity",
                                desc: "Elite aviation paths and signature cabin service across the finest global carriers."
                            },
                            {
                                icon: <Building2 size={24} strokeWidth={1.5} />,
                                title: "Hotels",
                                subtitle: "Handpicked Luxury Stays",
                                desc: "Architectural wonders and signature suites, hand-selected for absolute privacy."
                            },
                            {
                                icon: <Compass size={24} strokeWidth={1.5} />,
                                title: "Tours",
                                subtitle: "Curated Experiences",
                                desc: "Expert discovery through the eyes of local storytellers and cultural historians."
                            }
                        ].map((feature, idx) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + (idx * 0.2), duration: 0.8 }}
                                className="group relative"
                            >
                                <div className="space-y-10">
                                    <div className="w-16 h-16 mx-auto rounded-full border border-[#C6A75E]/20 flex items-center justify-center text-[#C6A75E] transition-all duration-700 relative group-hover:border-[#C6A75E] group-hover:bg-[#C6A75E]/[0.02]">
                                        <div className="absolute inset-0 rounded-full bg-[#C6A75E]/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <div className="relative z-10">{feature.icon}</div>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                                            {feature.title}
                                            <span className="block text-[10px] text-white/40 tracking-[0.3em] font-light uppercase mt-2">{feature.subtitle}</span>
                                        </h3>
                                        <p className="text-white/30 text-sm font-light leading-relaxed italic max-w-[260px] mx-auto group-hover:text-white/50 transition-colors">
                                            {feature.desc}
                                        </p>
                                    </div>

                                    <div className="relative w-12 mx-auto overflow-hidden">
                                        <div className="h-[1px] w-full bg-white/10" />
                                        <div className="absolute inset-0 h-[1px] w-0 bg-[#C6A75E] transition-all duration-700 group-hover:w-full" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── SECTION: THE GENRE COLLECTION (CATEGORIZED TIERS) ─── */}
            <section className="py-16 bg-[#010605] relative overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6 relative z-10">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-8 gap-8">
                        <div className="space-y-3">
                            <span className="text-[#C6A75E] font-black text-[10px] tracking-[0.8em] uppercase block">Collection Genres</span>
                            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
                                Browse by <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/40 via-white to-white/40 italic font-serif lowercase font-medium">Philosophy.</span>
                            </h2>
                        </div>
                        <p className="text-white/30 text-base md:text-lg font-light italic max-w-md md:text-right leading-relaxed">
                            Distinct categories designed for specific desires, from spiritual alignment to architectural awe.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            { title: "Sacred Hubs", desc: "Spiritual journeys to the Holiest sites, prioritizing serenity and proximity.", icon: <Star size={24} />, img: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80" },
                            { title: "Urban Majesties", desc: "The pulse of Dubai and Abu Dhabi, defined by Michelin dining and penthouse living.", icon: <Building2 size={24} />, img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80" },
                            { title: "Coastal Frontiers", desc: "Private yacht expeditions and hidden beachfront retreats across the peninsula.", icon: <Compass size={24} />, img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80" }
                        ].map((genre, idx) => (
                            <motion.div
                                key={genre.title}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.2 }}
                                className="group relative h-[500px] rounded-[30px] overflow-hidden border border-white/5"
                            >
                                <Image src={genre.img} alt={genre.title} fill className="object-cover transition-transform duration-[4s] group-hover:scale-110 grayscale-[0.5] group-hover:grayscale-0" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#010605] via-[#010605]/40 to-transparent" />

                                <div className="absolute inset-0 p-10 flex flex-col justify-end space-y-4">
                                    <div className="w-12 h-12 rounded-full border border-[#C6A75E]/30 flex items-center justify-center text-[#C6A75E] bg-[#010605]/60 backdrop-blur-md">
                                        {genre.icon}
                                    </div>
                                    <h3 className="text-3xl font-black text-white uppercase tracking-tight">{genre.title}</h3>
                                    <p className="text-white/40 text-sm italic font-light leading-relaxed max-w-[240px]">
                                        {genre.desc}
                                    </p>
                                    <div className="pt-4 flex items-center gap-4 text-[#C6A75E] text-[9px] font-black uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity">
                                        View Category <ArrowRight size={12} />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── SECTION: SIGNATURE INCLUSIONS (STANDARD AMENITIES) ─── */}
            <section className="py-12 bg-[#010605] relative border-y border-white/5">
                <div className="max-w-[1400px] mx-auto px-6">
                    <div className="text-center mb-8">
                        <span className="text-[#C6A75E] font-black text-[10px] tracking-[0.8em] uppercase block mb-3">The AeroSafe Standard</span>
                        <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">Included with <span className="text-[#C6A75E] italic font-serif lowercase font-medium">every journey.</span></h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                        {[
                            { icon: <Shield size={24} />, title: "Travel Shield", desc: "Premium insurance coverage and full-spectrum safety protocols." },
                            { icon: <Zap size={24} />, title: "Express Transit", desc: "VIP fast-track at airports and dedicated private car service." },
                            { icon: <Globe size={24} />, title: "Culture Expert", desc: "Expert multi-lingual guides with deep local historical knowledge." },
                            { icon: <MessageSquare size={24} />, title: "Elite Concierge", desc: "24/7 dedicated support for real-time dining and logistics shifts." }
                        ].map((item, idx) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-8 rounded-[24px] bg-white/[0.02] border border-white/5 hover:border-[#C6A75E]/30 transition-all duration-500 group"
                            >
                                <div className="text-[#C6A75E] mb-6 transition-transform duration-500 group-hover:scale-110">{item.icon}</div>
                                <h4 className="text-white text-lg font-black uppercase tracking-tight mb-2">{item.title}</h4>
                                <p className="text-white/30 text-sm font-light leading-relaxed italic">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── SECTION: REGIONAL EXPEDITIONARY (LAYERED COMPOSITION) ─── */}
            <section className="py-24 bg-[#050505] relative overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

                        {/* Layered Image Composition */}
                        <div className="lg:col-span-7 relative h-[600px] flex items-center">
                            {/* Main Large Image (Background/Under) */}
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1.2, ease: "circOut" }}
                                className="absolute left-0 top-10 w-[60%] aspect-[3/4] rounded-[40px] overflow-hidden border border-white/5 shadow-2xl z-0"
                            >
                                <Image
                                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
                                    alt="Deep Space/Empty Quarter"
                                    fill
                                    className="object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                                <div className="absolute bottom-10 left-10">
                                    <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.5em]">The Void</span>
                                    <h4 className="text-white text-xl font-black uppercase tracking-tight">Empty Quarter</h4>
                                </div>
                            </motion.div>

                            {/* Front Overlapping Image (Architectural) */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{ duration: 1, delay: 0.3, ease: "circOut" }}
                                className="absolute right-0 bottom-10 w-[55%] aspect-[4/5] rounded-[40px] overflow-hidden border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.8)] z-20 group"
                            >
                                {/* Decorative Gold Bracket Accent */}
                                <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-[#C6A75E] z-30 opacity-60" />

                                <Image
                                    src="https://images.unsplash.com/photo-1582672093282-581373574163?auto=format&fit=crop&w=800&q=80"
                                    alt="Modern UAE Architecture"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500" />

                                {/* Info Glass Tag */}
                                <div className="absolute bottom-8 right-8 left-8 py-6 px-8 backdrop-blur-3xl bg-white/[0.02] border border-white/10 rounded-2xl">
                                    <div className="flex justify-between items-center">
                                        <div className="space-y-1">
                                            <span className="text-[#C6A75E] text-[9px] font-black uppercase tracking-widest">Architectural Discovery</span>
                                            <h5 className="text-white text-base font-black uppercase tracking-tighter">Grand Horizons</h5>
                                        </div>
                                        <ArrowRight size={20} className="text-[#C6A75E]" />
                                    </div>
                                </div>
                            </motion.div>

                            {/* Abstract Floating Ornament */}
                            <div className="absolute -left-10 bottom-20 w-32 h-32 border border-[#C6A75E]/10 rounded-full animate-pulse z-10" />
                        </div>

                        {/* Narrative Content */}
                        <div className="lg:col-span-5 space-y-12 pl-0 lg:pl-10">
                            <div className="space-y-6">
                                <div className="flex items-center gap-6">
                                    <span className="text-[#C6A75E] font-black text-[11px] tracking-[1em] uppercase">Regional Depth</span>
                                    <div className="h-[1px] flex-grow bg-white/5" />
                                </div>
                                <h2 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase">
                                    Beyond the<br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C6A75E] to-white italic font-serif lowercase font-medium">common path.</span>
                                </h2>
                            </div>

                            <p className="text-white/40 text-xl font-light leading-relaxed italic border-l-2 border-[#C6A75E]/20 pl-10">
                                AeroSafe journeys are designed through eyes that have seen the peninsula's deepest secrets. We unveil the UAE that the world rarely sees.
                            </p>

                            <div className="grid grid-cols-2 gap-10 pt-4">
                                <div className="space-y-4 group">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-black text-white group-hover:text-[#C6A75E] transition-colors">12+</span>
                                        <div className="w-6 h-[1px] bg-[#C6A75E]" />
                                    </div>
                                    <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.3em]">Curated<br />Secret Spots</p>
                                </div>
                                <div className="space-y-4 group">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-black text-white group-hover:text-[#C6A75E] transition-colors">150+</span>
                                        <div className="w-6 h-[1px] bg-[#C6A75E]" />
                                    </div>
                                    <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.3em]">Direct<br />Local Partners</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── SECTION: SOVEREIGN FAQ (ACCORDION) ─── */}
            <section className="py-12 bg-[#010605] relative">
                <div className="max-w-[1000px] mx-auto px-6">
                    <div className="text-center mb-8">
                        <span className="text-[#C6A75E] font-black text-[10px] tracking-[0.8em] uppercase block mb-2">Clearing the Path</span>
                        <h2 className="text-4xl font-black text-white uppercase tracking-tighter">Frequently <span className="text-[#C6A75E] italic font-serif lowercase font-medium">asked.</span></h2>
                    </div>

                    <div className="space-y-4">
                        {[
                            { q: "Can packages be combined?", a: "Absolutely. Many of our guests choose to combine a spiritual Umrah journey with a desert escape or an urban luxury stay. Our designers handle all internal logistics seamlessly." },
                            { q: "What is your standard for group sizes?", a: "We prioritize intimacy. Our standard curated collections rarely exceed 8-10 guests, while our bespoke tours are entirely private for your party." },
                            { q: "Do you handle specialized dietary needs?", a: "Signature dining is part of our DNA. We coordinate with Michelin chefs and luxury suites to ensure every dietary requirement is met with culinary excellence." }
                        ].map((faq, idx) => (
                            <div key={idx} className="p-8 rounded-[24px] bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all">
                                <h4 className="text-white text-lg font-black uppercase tracking-tight mb-4 flex items-center gap-4">
                                    <span className="text-[#C6A75E]">0{idx + 1}</span> {faq.q}
                                </h4>
                                <p className="text-white/30 text-sm font-light leading-relaxed italic pl-10 border-l border-[#C6A75E]/20">
                                    {faq.a}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── SECTION: THE SOVEREIGN ATELIER (BESPOKE REDESIGN) ─── */}
            <section className="py-16 bg-[#0B0F14] relative overflow-hidden border-t border-white/5">
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-[#C6A75E]/[0.02] rounded-full blur-[150px]" />
                    <div className="absolute inset-0 opacity-[0.03]"
                        style={{ backgroundImage: 'radial-gradient(circle, #C6A75E 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
                    <div className="absolute top-20 left-20 opacity-20 hidden lg:block" style={{ writingMode: 'vertical-rl' }}>
                        <span className="text-[10px] font-black text-white/50 uppercase tracking-[1em]">EST. 2014 — AEROSAFE LUXURY</span>
                    </div>
                    <div className="absolute bottom-20 right-20 opacity-20 hidden lg:block" style={{ writingMode: 'vertical-rl' }}>
                        <span className="text-[10px] font-black text-white/50 uppercase tracking-[1em]">COORD: 25.2048° N, 55.2708° E</span>
                    </div>
                    <div className="absolute -right-40 top-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#C6A75E]/5 rounded-full animate-[spin_60s_linear_infinite]" />
                    <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#C6A75E]/10 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
                </div>

                <div className="max-w-[1400px] mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-7 space-y-10">
                            <div className="space-y-8">
                                <motion.div
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    className="flex items-center gap-6"
                                >
                                    <div className="w-12 h-[1px] bg-[#C6A75E]" />
                                    <span className="text-[#C6A75E] font-black text-[11px] tracking-[1.2em] uppercase">The Sovereign Atelier</span>
                                </motion.div>

                                <motion.h2
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 1.2, ease: "circOut" }}
                                    className="text-7xl md:text-[110px] font-black text-white leading-[0.85] tracking-tighter uppercase"
                                >
                                    Your personal<br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C6A75E] via-white to-[#C6A75E] italic font-serif lowercase font-medium">sanctuary, mapped.</span>
                                </motion.h2>
                            </div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.5, duration: 1 }}
                                className="space-y-12"
                            >
                                <p className="text-white/40 text-2xl font-light italic leading-relaxed max-w-2xl">
                                    Not every journey fits in a collection. We specialize in mapping the impossible—exclusive access to private landmarks and 24/7 dedicated concierge presence.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-l border-white/10 pl-12">
                                    {[
                                        { title: "Architectural Precision", desc: "Every minute of your transit is calculated and optimized." },
                                        { title: "Ghost Support", desc: "Elite security and assistance that remains invisible until requested." }
                                    ].map((feat) => (
                                        <div key={feat.title} className="space-y-4 group">
                                            <h4 className="text-white text-xs font-black uppercase tracking-[0.3em] group-hover:text-[#C6A75E] transition-colors">{feat.title}</h4>
                                            <p className="text-white/20 text-sm italic font-light leading-relaxed">{feat.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>

                        <div className="lg:col-span-5 flex justify-center lg:justify-end">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
                                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                                transition={{ duration: 1.5, ease: "circOut" }}
                                className="relative w-full max-w-[450px] aspect-[4/5]"
                            >
                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#C6A75E] rounded-full flex items-center justify-center p-8 shadow-2xl z-20 border-4 border-[#0B0F14]">
                                    <span className="text-black font-black text-[9px] uppercase text-center leading-tight tracking-widest text-wrap">Reserved Service</span>
                                </div>

                                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-white/[0.03] backdrop-blur-3xl rounded-[40px] border border-white/10 p-12 flex flex-col justify-between group overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
                                    <div className="absolute inset-0 opacity-[0.05] pointer-events-none p-1">
                                        <div className="w-full h-full border border-white rounded-[38px] flex items-center justify-center">
                                            <div className="w-[80%] h-[80%] border border-white rounded-full opacity-50" />
                                            <div className="absolute w-full h-[1px] bg-white top-1/2 -translate-y-1/2" />
                                            <div className="absolute h-full w-[1px] bg-white left-1/2 -translate-x-1/2" />
                                        </div>
                                    </div>

                                    <div className="space-y-10 relative z-10">
                                        <div className="inline-flex flex-col items-center">
                                            <div className="w-14 h-14 rounded-full border border-[#C6A75E] flex items-center justify-center text-[#C6A75E] animate-pulse">
                                                <Star size={24} fill="currentColor" />
                                            </div>
                                            <div className="h-10 w-[1px] bg-gradient-to-b from-[#C6A75E] to-transparent mt-4" />
                                        </div>

                                        <div className="space-y-6">
                                            <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">
                                                Request<br />Your Plan.
                                            </h3>
                                            <p className="text-white/30 text-base font-light italic leading-relaxed">
                                                Our lead designers respond within <span className="text-[#C6A75E] font-medium">4 hours</span> for all bespoke inquiries.
                                            </p>
                                        </div>
                                    </div>

                                    <motion.button
                                        whileHover={{ y: -5, scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full py-8 bg-[#C6A75E] text-black font-black text-sm uppercase tracking-[0.5em] rounded-2xl relative z-10 shadow-[0_20px_50px_rgba(198,167,94,0.3)] transition-all flex items-center justify-center gap-4 group/btn"
                                    >
                                        Initiate Inquiry
                                        <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-2" />
                                    </motion.button>

                                    <div className="absolute top-[-100%] left-[-100%] w-[300%] h-[300%] bg-gradient-to-tr from-transparent via-white/5 to-transparent rotate-45 pointer-events-none group-hover:top-[0%] group-hover:left-[0%] transition-all duration-1000" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
