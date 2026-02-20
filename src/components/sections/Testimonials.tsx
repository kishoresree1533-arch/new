"use client";
import { motion } from "framer-motion";
import { Quote, Star, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";

const TESTIMONIALS = [
    {
        id: 1,
        content: "Aerosafe transformed our corporate transportation needs. Their fleet is immaculate, drivers are highly professional, and the service is consistently reliable. We've never experienced any delays or issues. Highly recommended for premium business travel.",
        author: "Sarah Mitchell",
        role: "Director of Operations",
        location: "Dubai, UAE",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
        size: "large"
    },
    {
        id: 2,
        quote: "The attention to detail and personalized care was unparalleled. Truly the gold standard.",
        author: "Marcus Chen",
        role: "Director",
        location: "Singapore",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
        size: "small"
    },
    {
        id: 3,
        quote: "Precision in every mile. They understand the value of time for high-profile executives.",
        author: "David Thompson",
        role: "CEO, Tech Corp",
        location: "London",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        size: "medium"
    },
    {
        id: 4,
        quote: "Absolute discretion and elite fleet. The only choice for our diplomatic delegations.",
        author: "Elena Rodriguez",
        role: "Diplomatic Attache",
        location: "Madrid",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
        size: "medium"
    }
];

export default function Testimonials() {
    return (
        <section className="snap-start flex items-center py-10 bg-[#050505] relative overflow-hidden">

            {/* ─── BACKGROUND GLOWS ─── */}
            <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-[1600px] mx-auto px-6 lg:px-12 w-full relative z-10">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">

                    {/* LEFT COLUMN: BRANDING & HEADING */}
                    <div className="lg:col-span-4 flex flex-col justify-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-full flex items-center justify-center text-gold">
                                    <CheckCircle2 size={18} />
                                </div>
                                <span className="text-gold font-condensed tracking-[0.5em] text-[10px] uppercase font-bold">
                                    VERIFIED EXCELLENCE
                                </span>
                            </div>

                            <h2 className="text-white font-sans text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85]">
                                The <br />
                                <span className="text-gold italic font-serif font-medium lowercase tracking-normal -mt-2 block">Archive.</span>
                            </h2>

                            <p className="text-white/30 text-lg leading-relaxed max-w-sm font-light">
                                Discover why the world&apos;s most discerning travelers trust AeroSafe for their signature journeys.
                            </p>

                            <div className="pt-8">
                                <div className="flex -space-x-4 mb-4">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="w-12 h-12 rounded-full border-2 border-night overflow-hidden bg-white/10">
                                            <Image
                                                src={`https://i.pravatar.cc/150?u=${i + 10}`}
                                                alt="User"
                                                width={48}
                                                height={48}
                                                className="grayscale"
                                            />
                                        </div>
                                    ))}
                                    <div className="w-12 h-12 rounded-full border-2 border-night bg-gold flex items-center justify-center text-night text-xs font-black">
                                        +5K
                                    </div>
                                </div>
                                <span className="text-white/20 text-[10px] uppercase tracking-[0.3em] font-bold">Trusted by 5,000+ Elite Clients</span>
                            </div>
                        </motion.div>
                    </div>

                    {/* RIGHT COLUMN: STAGGERED MASONRY GRID */}
                    <div className="lg:col-span-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Column 1 */}
                            <div className="space-y-6">
                                {TESTIMONIALS.filter((_, i) => i % 2 === 0).map((item, idx) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.2 }}
                                        className={`group relative bg-white/[0.03] border border-white/5 rounded-[40px] p-10 overflow-hidden transition-all duration-700 hover:bg-gold/5 hover:border-gold/20
                                            ${item.size === 'large' ? 'min-h-[420px]' : 'min-h-[250px]'}
                                        `}
                                    >
                                        <div className="absolute top-0 right-0 p-8 text-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                                            <Quote size={80} />
                                        </div>

                                        <div className="relative z-10 flex flex-col h-full justify-between">
                                            <div>
                                                <div className="flex gap-1 mb-6">
                                                    {[1, 2, 3, 4, 5].map((s) => (
                                                        <Star key={s} size={10} className="text-gold fill-gold" />
                                                    ))}
                                                </div>
                                                <p className="text-white/80 font-serif italic text-xl leading-relaxed">
                                                    &quot;{item.quote}&quot;
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-4 mt-12 pt-8 border-t border-white/5">
                                                <div className="w-12 h-12 rounded-full overflow-hidden border border-gold/20">
                                                    <Image src={item.image} alt={item.author} width={48} height={48} className="object-cover" />
                                                </div>
                                                <div>
                                                    <h4 className="text-white font-bold text-sm tracking-tight">{item.author}</h4>
                                                    <p className="text-gold font-condensed tracking-[0.2em] text-[8px] uppercase font-bold">{item.role}</p>
                                                    <p className="text-white/20 text-[8px] uppercase">{item.location}</p>
                                                </div>
                                                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <ArrowUpRight size={16} className="text-gold" />
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Column 2 */}
                            <div className="space-y-6 md:mt-24">
                                {TESTIMONIALS.filter((_, i) => i % 2 !== 0).map((item, idx) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.2 + 0.3 }}
                                        className={`group relative bg-white/[0.03] border border-white/5 rounded-[40px] p-10 overflow-hidden transition-all duration-700 hover:bg-gold/5 hover:border-gold/20
                                            ${item.size === 'small' ? 'min-h-[280px]' : 'min-h-[350px]'}
                                        `}
                                    >
                                        <div className="absolute top-0 right-0 p-8 text-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                                            <Quote size={80} />
                                        </div>

                                        <div className="relative z-10 flex flex-col h-full justify-between">
                                            <div>
                                                <div className="flex gap-1 mb-6">
                                                    {[1, 2, 3, 4, 5].map((s) => (
                                                        <Star key={s} size={10} className="text-gold fill-gold" />
                                                    ))}
                                                </div>
                                                <p className="text-white/80 font-serif italic text-xl leading-relaxed">
                                                    &quot;{item.quote}&quot;
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-4 mt-12 pt-8 border-t border-white/5">
                                                <div className="w-12 h-12 rounded-full overflow-hidden border border-gold/20">
                                                    <Image src={item.image} alt={item.author} width={48} height={48} className="object-cover" />
                                                </div>
                                                <div>
                                                    <h4 className="text-white font-bold text-sm tracking-tight">{item.author}</h4>
                                                    <p className="text-gold font-condensed tracking-[0.2em] text-[8px] uppercase font-bold">{item.role}</p>
                                                    <p className="text-white/20 text-[8px] uppercase">{item.location}</p>
                                                </div>
                                                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <ArrowUpRight size={16} className="text-gold" />
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}

                                {/* Decorative Stats Card */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    className="bg-gold p-10 rounded-[40px] flex flex-col items-center text-center justify-center min-h-[200px]"
                                >
                                    <h4 className="text-night font-sans text-5xl font-black leading-none mb-2">99.9%</h4>
                                    <p className="text-night/60 font-bold text-[10px] uppercase tracking-widest">Client Satisfaction Rate</p>
                                </motion.div>
                            </div>

                        </div>
                    </div>

                </div>

            </div>

            {/* Grain Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            </div>
        </section>
    );
}
