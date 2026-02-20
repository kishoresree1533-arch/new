"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import {
    Globe,
    Compass,
    ArrowUpRight,
    Star,
    MapPin,
    Palmtree,
    History,
    Mountain,
    ShieldCheck,
    Award,
    Clock,
    ArrowRight
} from "lucide-react";

const PACKAGES = [
    {
        title: "Maldives Escape",
        price: "6,800",
        rating: 4.9,
        duration: "5 Days",
        img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
        description: "Azure waters and overwater villas."
    },
    {
        title: "Thai Adventures",
        price: "3,450",
        rating: 4.6,
        duration: "7 Days",
        img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80",
        description: "Explore the wild nature and temples."
    },
    {
        title: "Singapore Vibes",
        price: "3,890",
        rating: 4.8,
        duration: "4 Days",
        img: "https://images.unsplash.com/photo-1525596662741-e94ff9f26de1?auto=format&fit=crop&w=800&q=80",
        description: "A blend of culture and urban luxury."
    }
];

export default function InternationalContent() {
    return (
        <div className="bg-white text-night selection:bg-gold/30 overflow-hidden">

            {/* ─── SECTION 1: VISUAL NARRATIVES ─── */}
            <section className="py-16 md:py-20">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="space-y-8"
                        >
                            <div className="space-y-3">
                                <span className="text-gold font-bold text-[10px] tracking-[0.5em] uppercase block">Visual Narratives</span>
                                <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-3">
                                    Nature <span className="text-slate-200">vs</span> <br />
                                    <span className="italic font-serif font-medium lowercase tracking-normal text-night/20">Culture.</span>
                                </h1>
                                <p className="text-night/40 text-base md:text-lg font-light italic leading-relaxed max-w-md border-l-2 border-gold pl-6">
                                    Identifying the textures of your next destination.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                                {/* Culture Card */}
                                <div className="space-y-4 group">
                                    <div className="flex items-center gap-3">
                                        <History className="text-gold" size={20} />
                                        <h3 className="text-xl font-black uppercase tracking-widest">Culture</h3>
                                    </div>
                                    <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
                                        <Image src="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80" alt="Culture" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent opacity-80" />
                                        <div className="absolute bottom-6 left-6 right-6">
                                            <span className="text-white/40 text-[9px] font-bold uppercase tracking-[0.4em]">Heritage Collection</span>
                                        </div>
                                    </div>
                                    <p className="text-night/50 text-sm leading-relaxed">
                                        <span className="font-bold text-night uppercase block mb-2">The Ancient Footprint</span>
                                        Explore Turkey and Azerbaijan, where history is etched into every stone and spice market.
                                    </p>
                                </div>

                                {/* Nature Card */}
                                <div className="space-y-4 group md:mt-12">
                                    <div className="flex items-center gap-3">
                                        <Palmtree className="text-gold" size={20} />
                                        <h3 className="text-xl font-black uppercase tracking-widest">Nature</h3>
                                    </div>
                                    <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
                                        <Image src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80" alt="Nature" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent opacity-80" />
                                        <div className="absolute bottom-6 left-6 right-6">
                                            <span className="text-white/40 text-[9px] font-bold uppercase tracking-[0.4em]">Adventure Series</span>
                                        </div>
                                    </div>
                                    <p className="text-night/50 text-sm leading-relaxed">
                                        <span className="font-bold text-night uppercase block mb-2">The Wild Frontier</span>
                                        Venture into Georgia and the Alpine escapes where nature speaks louder than words.
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        <div className="relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="relative aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl z-10"
                            >
                                <Image src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80" alt="Global Voyage" fill className="object-cover lg:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-br from-night/20 via-transparent to-night/40" />
                            </motion.div>
                            <div className="absolute -top-10 -right-10 w-64 h-64 bg-gold/5 blur-[100px] rounded-full" />
                            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-night/5 blur-[100px] rounded-full" />

                            <div className="absolute -bottom-12 -right-12 bg-white p-10 rounded-[40px] shadow-2xl z-20 border border-night/5 max-w-[320px]">
                                <Compass className="text-gold mb-4" size={32} />
                                <h4 className="text-2xl font-black uppercase tracking-tighter leading-none mb-4">Selective <br /> <span className="text-gold">Luxury.</span></h4>
                                <p className="text-night/40 text-xs leading-relaxed italic">
                                    We bridge the gap between imagination and itinerary. Our packages are the gold standard of global travel.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── SECTION 2: THE ESSENCE OF ESCAPE (EDITORIAL GRID) ─── */}
            <section className="pt-16 pb-20 bg-night text-white overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-12">
                        <div className="space-y-4">
                            <span className="text-gold font-bold text-[10px] tracking-[0.8em] uppercase block">Philosophies</span>
                            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">
                                The Essence <br /> of <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-white/80 to-white/40 italic font-serif lowercase tracking-normal">Escape.</span>
                            </h2>
                        </div>
                        <div className="flex flex-wrap gap-x-8 gap-y-4 border-l border-white/10 pl-8 h-fit pb-1 max-w-2xl">
                            {[
                                "The Essence of Escape",
                                "Curated Narratives",
                                "Global Selective Luxury",
                                "UAE to World",
                                "India to World",
                                "The Essence of Escape",
                                "Curated Narratives",
                                "Global Selective Luxury",
                                "UAE to World",
                                "India to World"
                            ].map((tag, idx) => (
                                <span key={idx} className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30 hover:text-gold transition-colors cursor-default whitespace-nowrap">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {PACKAGES.map((pkg, i) => (
                            <motion.div
                                key={pkg.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="group relative"
                            >
                                <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl mb-5 border border-white/5">
                                    <Image src={pkg.img} alt={pkg.title} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                    <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-night via-night/10 to-transparent">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="px-2.5 py-1 bg-gold/20 backdrop-blur-md rounded-full text-gold text-[7px] font-black tracking-widest uppercase">
                                                {pkg.duration}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-black uppercase tracking-tight">{pkg.title}</h3>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between px-2 mb-4">
                                    <div>
                                        <span className="text-gold font-serif italic text-base mr-1">AED</span>
                                        <span className="text-2xl font-black tracking-tighter">{pkg.price}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Star size={10} className="text-gold fill-gold" />
                                        <span className="text-white/30 font-black text-xs">{pkg.rating}</span>
                                    </div>
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    className="w-full py-4 rounded-xl border border-white/10 flex items-center justify-center gap-3 text-[9px] font-black uppercase tracking-[0.2em] hover:bg-gold hover:text-night hover:border-gold transition-all duration-500"
                                >
                                    View Journey <ArrowRight size={12} />
                                </motion.button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── SECTION 3: GLOBAL INSIGHTS (EDITORIAL NARRATIVE) ─── */}
            <section className="py-16 md:py-20 bg-white overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center mb-12">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-gold font-bold text-[10px] tracking-[0.5em] uppercase block mb-3"
                    >
                        Our Narrative
                    </motion.span>
                    <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-night">Global <span className="text-night/20">Insights</span></h2>
                    <p className="text-night/40 text-[10px] mt-3 tracking-widest uppercase font-bold">An insight into the incredible experiences of the world</p>
                </div>

                <div className="max-w-[1500px] mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center bg-[#F9FAFB] rounded-[48px] overflow-hidden shadow-sm">
                        <div className="relative h-[300px] md:h-[500px] group">
                            <Image
                                src="https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?auto=format&fit=crop&w=1200&q=80"
                                alt="Kashmir"
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                            />
                            {/* Brush stroke/Torn edge effect overlay */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#F9FAFB] hidden lg:block" />
                        </div>
                        <div className="p-8 md:p-16 space-y-6">
                            <span className="text-gold font-bold text-[10px] tracking-[0.3em] uppercase">DESTINATION SPOTLIGHT</span>
                            <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none text-night">
                                Beautiful Kashmir <br /> <span className="italic font-serif font-medium lowercase tracking-normal text-gold">Let&apos;s Travel.</span>
                            </h3>
                            <p className="text-night/50 text-base leading-relaxed max-w-md">
                                We are ready to help you build and also realize the room design that you dream of, with our experts and also the best category recommendations from us.
                            </p>
                            <motion.button
                                whileHover={{ x: 10 }}
                                className="flex items-center gap-4 text-night text-[10px] font-black uppercase tracking-[0.3em] group"
                            >
                                Read more <ArrowRight size={14} className="text-gold group-hover:translate-x-2 transition-transform" />
                            </motion.button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── SECTION 4: SEAMLESS MOBILITY (TECHNOLOGY FOCUSED) ─── */}
            <section className="py-16 md:py-24 bg-white">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        <div className="flex-1 space-y-8 order-2 lg:order-1">
                            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none text-night">
                                We Make <br /> World <br /> <span className="text-gold">Travel Easy</span>
                            </h2>
                            <p className="text-night/40 text-base md:text-lg font-light leading-relaxed max-w-xl">
                                Navigating the globe effortlessly, we transform wanderlust dreams into seamless adventures. With us, the world becomes your accessible playground. Travel simplified.
                            </p>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                className="inline-flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-night group"
                            >
                                Explore Our Tour <ArrowUpRight size={16} className="text-gold group-hover:rotate-45 transition-transform" />
                            </motion.button>
                        </div>

                        <div className="flex-1 relative order-1 lg:order-2 w-full max-w-xl mx-auto">
                            {/* Device Mockup Look */}
                            <div className="relative aspect-[16/10] rounded-[32px] overflow-hidden shadow-2xl border-[10px] border-night/5">
                                <Image
                                    src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
                                    alt="Great Wall"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-night/40 to-transparent" />

                                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-xl flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-night">
                                            <Globe size={16} />
                                        </div>
                                        <div>
                                            <p className="text-white text-[8px] font-black tracking-widest uppercase">Global Access</p>
                                            <p className="text-white/60 text-[7px] uppercase">Unlocked</p>
                                        </div>
                                    </div>
                                    <div className="flex -space-x-2">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="relative w-8 h-8 rounded-full border-2 border-white overflow-hidden shadow-lg bg-white">
                                                <Image
                                                    src={`https://i.pravatar.cc/150?u=${i + 80}`}
                                                    alt="user"
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Abstract Floating Elements */}
                            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/5 blur-[80px] rounded-full" />
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gold/10 blur-[80px] rounded-full" />
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
