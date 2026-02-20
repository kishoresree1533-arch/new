"use client";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
    Shield,
    Zap,
    Heart,
    Globe,
    Building2,
    ArrowUpRight,
    CheckCircle2,
    Plane,
    Scale,
    Library,
    ArrowRight,
    Star,
    MapPin,
    Infinity as InfinityIcon,
    Award,
    PlaneTakeoff,
    Train,
    Bus,
    Car,
    Quote,
    ChevronLeft,
    ChevronRight
} from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

const TOURS = [
    {
        id: 1,
        title: "The Dubai Blueprint",
        location: "Dubai HQ",
        price: "Signature",
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800",
        features: ["Operational Excellence", "Global Compliance", "24/7 Support"]
    },
    {
        id: 2,
        title: "Regional Operations",
        location: "India Hub",
        price: "Excellence",
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=800"
    },
    {
        id: 3,
        title: "International Reach",
        location: "Global",
        price: "Reliability",
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?q=80&w=800"
    }
];

const TRANSPORT_OPTS = [
    { title: "Flight", desc: "We provide flight tickets for every destination.", icon: <PlaneTakeoff size={18} />, active: true },
    { title: "Train", desc: "Fast and modern regional train networks.", icon: <Train size={18} />, active: false },
    { title: "Bus", desc: "Premium long-distance coach services.", icon: <Bus size={18} />, active: false },
    { title: "Local Transportation", desc: "Luxury car and limousine services.", icon: <Car size={18} />, active: false },
];

const GUIDES = [
    { name: "Ethan Blackwood", role: "Elite Tour Guide", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" },
    { name: "Lina Hartman", role: "Cultural Specialist", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80" },
    { name: "Oliver Stone", role: "Adventure Lead", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80" }
];

const CORE_VALUES = [
    { title: "Safety & Compliance", desc: "Zero compromise on regulations.", icon: <Shield size={20} /> },
    { title: "Integrity & Transparency", desc: "Honesty in every interaction.", icon: <Scale size={20} /> },
    { title: "Excellence & Innovation", desc: "Constantly raising the bar.", icon: <Zap size={20} /> },
    { title: "Customer Commitment", desc: "Your journey is our priority.", icon: <Heart size={20} /> },
    { title: "Global Collaboration", desc: "United across borders.", icon: <Globe size={20} /> }
];

const SERVICES = [
    { title: "Aviation Safety", desc: "Operational solutions for high-stakes environments.", icon: <Plane size={18} /> },
    { title: "Regulatory Compliance", desc: "Expert navigation of complex legal frameworks.", icon: <Scale size={18} /> },
    { title: "Training & Consulting", desc: "Empowering teams with specialized knowledge.", icon: <Library size={18} /> },
    { title: "Global Logistics", desc: "Seamless cross-border coordination & support.", icon: <Building2 size={18} /> }
];

const TESTIMONIALS = [
    {
        name: "Marcus Thorne",
        role: "Global Executive",
        text: "Efficiency meets absolute elegance. AeroSafe handled our multi-city corporate fleet coordination with surgical precision.",
        img: "https://i.pravatar.cc/150?u=marcus",
        rating: 5,
        title: "Good Services!",
        type: "centered"
    },
    {
        name: "Sophia Harper",
        role: "Signature Member",
        text: "The collective at AeroSafe transcends standard travel. Their dedication to excellence turned our expedition into a masterclass of luxury.",
        img: "https://i.pravatar.cc/150?u=sophia",
        rating: 5,
        title: "I really appreciate!!",
        type: "side-overlap"
    },
    {
        name: "Victoria Wotton",
        role: "Fementum Odio Co.",
        text: "Since 1985 Reed has pioneered specialist recruitment. Sourcing knowledgeable, skilled professionals.",
        img: "https://i.pravatar.cc/150?u=victoria",
        rating: 5,
        title: "Tremendous Job Team",
        type: "editorial"
    },
    {
        name: "Elena Rodriguez",
        role: "Luxury Traveler",
        text: "From the private jet lounge to the desert safari, every detail was orchestrated to perfection. A truly bespoke experience.",
        img: "https://i.pravatar.cc/150?u=elena",
        rating: 4.9,
        title: "Victoria Wotton",
        type: "portrait-signature"
    },
    {
        name: "James Wilson",
        role: "CEO, Tech Corp",
        text: "The attention to detail in their aviation safety protocols is unmatched. A true partner in corporate travel.",
        img: "https://i.pravatar.cc/150?u=james",
        rating: 5,
        title: "Direct yet Friendly Tone",
        type: "wide-portrait"
    },
    {
        name: "Amara Okoro",
        role: "Cultural Diplomat",
        text: "Their guides don't just show you places; they unveil stories. The deepest cultural immersion I've ever experienced in Dubai.",
        img: "https://i.pravatar.cc/150?u=amara",
        rating: 5,
        title: "A journey worth taking",
        type: "right-avatar-pill"
    },
    {
        name: "David Chen",
        role: "Venture Partner",
        text: "In my world, time is the ultimate luxury. AeroSafe's solutions saved us hours while maintaining elite comfort.",
        img: "https://i.pravatar.cc/150?u=david",
        rating: 5.0,
        title: "Seamless Integration",
        type: "group-accent"
    },
    {
        name: "Julian Moore",
        role: "Travel Journalist",
        text: "When an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries.",
        img: "https://i.pravatar.cc/150?u=julian",
        rating: 5.0,
        title: "Julian Moore",
        type: "circle-quote"
    }
];

export default function AboutContent() {
    const [activeTransport, setActiveTransport] = useState(0);
    const [currTestimonial, setCurrTestimonial] = useState(0);

    const nextTestimonial = () => setCurrTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    const prevTestimonial = () => setCurrTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const timelineRef = useRef(null);
    const { scrollYProgress: timelineProgress } = useScroll({
        target: timelineRef,
        offset: ["start center", "end center"]
    });

    const scaleY = useTransform(timelineProgress, [0, 1], [0, 1]);
    const yVal = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <div ref={containerRef} className="bg-white text-night selection:bg-gold/30">

            {/* ─── SECTION 1: PRESTIGIOUS MANIFESTO ─── */}
            <section className="pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="space-y-8"
                        >
                            <div className="inline-flex items-center gap-3 px-4 py-2 bg-gold/5 border border-gold/10 rounded-full">
                                <Award size={14} className="text-gold" />
                                <span className="text-gold font-bold text-[9px] tracking-[0.3em] uppercase underline decoration-gold/20 underline-offset-4">Established 2016</span>
                            </div>

                            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-[1.05]">
                                Architecting the <br />
                                <span className="text-gold italic font-serif font-medium lowercase tracking-normal">Standard of Trust.</span>
                            </h2>

                            <div className="w-16 h-[2px] bg-night" />

                            <p className="text-night/60 text-lg md:text-xl font-light leading-relaxed max-w-lg">
                                AeroSafe is a Dubai-based company committed to delivering reliable, compliant, and innovative safety and service solutions. Built on global standards and operational excellence.
                            </p>

                            <div className="flex items-center gap-4 pt-4">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-night/5 shadow-inner">
                                            <Image src={`https://i.pravatar.cc/150?u=${i + 20}`} alt="Team" width={40} height={40} className="grayscale" />
                                        </div>
                                    ))}
                                </div>
                                <span className="text-night/30 text-[10px] font-black uppercase tracking-widest">Global Leadership Collective</span>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative group"
                        >
                            <div className="aspect-[4/3] rounded-[48px] overflow-hidden shadow-2xl relative z-10">
                                <Image src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80" alt="Corporate" fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
                                <div className="absolute inset-0 bg-night/10 hover:bg-transparent transition-colors duration-500" />
                            </div>
                            <div className="absolute -top-4 -right-4 w-full h-full border-2 border-gold/10 rounded-[48px] -z-0" />
                            <div className="absolute -bottom-6 -left-6 bg-night text-white p-8 rounded-[32px] shadow-2xl z-20 hidden md:block border border-white/5">
                                <InfinityIcon size={24} className="text-gold mb-3" />
                                <h4 className="font-black text-lg uppercase leading-none tracking-tighter">Uninterrupted <br /> Excellence</h4>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ─── SECTION 2: THE STRATEGIC OPERATIONS ─── */}
            <section className="py-16 md:py-24 bg-[#FBFBFB] border-t border-b border-night/[0.03]">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                        <div className="space-y-2">
                            <span className="text-gold font-bold text-[9px] tracking-[0.4em] uppercase block">Global Operations</span>
                            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">Our Exclusive Packages</h2>
                        </div>
                        <p className="max-w-xs text-night/30 text-[13px] leading-relaxed italic">
                            Find your perfect getaway with our curated tour packages. Adventure, relaxation or culture—it&apos;s all here.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {TOURS.map((tour, idx) => (
                            <motion.div
                                key={tour.id}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white rounded-[40px] p-4 border border-night/[0.05] group hover:border-gold/20 transition-all duration-500 shadow-sm hover:shadow-2xl flex flex-col"
                            >
                                <div className="relative aspect-[4/3] rounded-[30px] overflow-hidden mb-6">
                                    <Image src={tour.image} alt={tour.title} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                    <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md border border-white/30 px-4 py-2 rounded-full flex items-center gap-2">
                                        <MapPin size={10} className="text-white" />
                                        <span className="text-white text-[9px] font-bold uppercase tracking-widest">{tour.location}</span>
                                    </div>
                                </div>
                                <div className="px-3 pb-2 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className="font-black text-lg uppercase tracking-tight group-hover:text-gold transition-colors">{tour.title}</h3>
                                        <div className="flex items-center gap-1 pt-1">
                                            <Star size={12} className="text-gold fill-gold" />
                                            <span className="text-night/40 text-[11px] font-black">{tour.rating}</span>
                                        </div>
                                    </div>
                                    <p className="text-night/30 text-[11px] font-bold uppercase mb-6 tracking-widest">{tour.price}</p>

                                    {tour.features && (
                                        <div className="space-y-2.5 mb-8 border-t border-night/[0.03] pt-6">
                                            {tour.features.map((f, i) => (
                                                <div key={i} className="flex items-center gap-3">
                                                    <CheckCircle2 size={12} className="text-gold/40" />
                                                    <span className="text-night/40 text-[10px] font-bold uppercase tracking-tight">{f}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <div className="flex justify-end mt-auto">
                                        <motion.button whileHover={{ scale: 1.05 }} className="bg-night text-white px-8 py-3 rounded-2xl text-[10px] font-black tracking-[0.2em] uppercase hover:bg-gold hover:text-night transition-all">
                                            Booking Now
                                        </motion.button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── SECTION 3: EFFORTLESS FLOW ─── */}
            <section className="py-16 md:py-24">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="grid grid-cols-2 gap-6">
                            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="col-span-2 bg-night p-10 rounded-[48px] flex justify-between items-center text-white">
                                <div className="space-y-4">
                                    <h4 className="text-xl font-black uppercase">Every Step of the Way</h4>
                                    <p className="text-white/40 text-xs max-w-xs leading-relaxed">
                                        Travel with ease and comfort. We ensure seamless transportation throughout your journey.
                                    </p>
                                </div>
                                <div className="w-12 h-12 bg-gold text-night rounded-full flex items-center justify-center">
                                    <ArrowUpRight size={20} />
                                </div>
                            </motion.div>
                            <div className="relative aspect-[3/4] rounded-[48px] overflow-hidden mt-6">
                                <Image src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80" alt="Road" fill className="object-cover" />
                            </div>
                            <div className="relative aspect-square rounded-[48px] overflow-hidden self-start">
                                <Image src="https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?auto=format&fit=crop&w=800&q=80" alt="Flight" fill className="object-cover" />
                                <div className="absolute inset-0 bg-gold/10 mix-blend-multiply" />
                            </div>
                        </div>

                        <div className="space-y-12">
                            <div>
                                <span className="text-gold font-bold text-[9px] tracking-[0.4em] uppercase block mb-3">CONVENIENCE</span>
                                <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-8">Effortless <br /><span className="text-night/10">Travel</span></h2>
                            </div>
                            <div className="grid grid-cols-1 gap-4">
                                {TRANSPORT_OPTS.map((opt, i) => (
                                    <div
                                        key={opt.title}
                                        onClick={() => setActiveTransport(i)}
                                        className={`p-6 rounded-[28px] flex items-center gap-6 transition-all duration-500 group cursor-pointer border ${activeTransport === i ? 'bg-night border-white/5 shadow-2xl scale-[1.02]' : 'bg-transparent border-transparent hover:bg-night/[0.02]'}`}
                                    >
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${activeTransport === i ? 'bg-gold text-night' : 'bg-night/5 text-night/30 group-hover:bg-night group-hover:text-gold'}`}>
                                            {opt.icon}
                                        </div>
                                        <div>
                                            <h4 className={`text-base font-bold uppercase transition-colors duration-500 ${activeTransport === i ? 'text-white' : 'text-night'}`}>{opt.title}</h4>
                                            <p className={`text-xs transition-colors duration-500 ${activeTransport === i ? 'text-white/30' : 'text-night/30'}`}>{opt.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── SECTION 4: THE VOICES (EXACT IMAGE REPLICATION) ─── */}
            <section className="py-24 md:py-32 bg-[#F9FAFB] relative overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                    <div className="text-center mb-24">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-[#98A2B3] font-bold text-[10px] tracking-[0.4em] uppercase block mb-4"
                        >
                            WHAT PEOPLE SAY
                        </motion.span>
                        <h2 className="text-4xl md:text-5xl font-black text-[#101828] uppercase tracking-tight">Guest Stories</h2>
                    </div>

                    <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                        {TESTIMONIALS.map((t, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                className="break-inside-avoid relative"
                            >
                                {t.type === "centered" ? (
                                    <div className="bg-white rounded-[32px] p-10 pt-20 relative shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-[#F2F4F7] text-center">
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-8 border-[#F9FAFB] shadow-lg overflow-hidden">
                                            <Image src={t.img} alt={t.name} fill className="object-cover" />
                                        </div>
                                        <h4 className="text-xl font-bold text-[#101828] mb-4">{t.title}</h4>
                                        <p className="text-[#667085] text-base leading-relaxed mb-8 font-medium">&ldquo;{t.text}&rdquo;</p>
                                        <div className="flex justify-center gap-1.5 pt-4">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={16} className="text-[#FDB022] fill-[#FDB022]" />
                                            ))}
                                        </div>
                                    </div>
                                ) : t.type === "side-overlap" ? (
                                    <div className="bg-white rounded-[40px] p-10 relative shadow-[0_15px_30px_rgba(0,0,0,0.03)] border border-[#F2F4F7]">
                                        <div className="absolute -top-6 -left-6 w-20 h-20 rounded-full border-4 border-white shadow-xl overflow-hidden z-20">
                                            <Image src={t.img} alt={t.name} fill className="object-cover" />
                                            <div className="absolute top-2 right-2 bg-white/20 backdrop-blur-md p-1.5 rounded-full">
                                                <Quote size={10} className="fill-[#101828]" />
                                            </div>
                                        </div>
                                        <div className="mb-4 flex justify-end">
                                            <div className="text-right">
                                                <h4 className="text-base font-bold text-[#101828]">{t.name}</h4>
                                                <p className="text-[#98A2B3] text-[10px] uppercase font-bold tracking-wider">{t.role}</p>
                                            </div>
                                        </div>
                                        <h4 className="text-2xl font-black text-[#101828] mt-4 mb-4">{t.title}</h4>
                                        <div className="flex gap-1 mb-6">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={14} className="text-[#FDB022] fill-[#FDB022]" />
                                            ))}
                                        </div>
                                        <p className="text-[#475467] text-base leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                                    </div>
                                ) : t.type === "editorial" ? (
                                    <div className="bg-white rounded-[40px] p-12 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] border border-[#F2F4F7]">
                                        <div className="flex justify-between items-start mb-10">
                                            <h4 className="text-3xl font-black text-[#101828] leading-tight max-w-[200px]">{t.title}</h4>
                                            <div className="flex gap-2 opacity-30">
                                                <div className="w-2 h-2 rounded-full bg-[#101828]" />
                                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#101828]">Like</p>
                                            </div>
                                        </div>
                                        <p className="text-[#667085] text-lg leading-relaxed mb-10">&ldquo;{t.text}&rdquo;</p>
                                        <div className="flex items-center gap-4 border-t border-[#F2F4F7] pt-8">
                                            <div className="w-12 h-12 rounded-full overflow-hidden grayscale">
                                                <Image src={t.img} alt={t.name} width={48} height={48} className="object-cover" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-[#101828] text-sm uppercase">{t.name}</p>
                                                <p className="text-[#98A2B3] text-xs underline underline-offset-4">{t.role}</p>
                                            </div>
                                        </div>
                                    </div>
                                ) : t.type === "portrait-signature" ? (
                                    <div className="bg-white rounded-[40px] overflow-hidden shadow-xl border border-[#F2F4F7] group">
                                        <div className="relative aspect-[4/3] w-full">
                                            <Image src={t.img} alt={t.name} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                                            <div className="absolute top-6 right-6">
                                                <Quote size={40} className="text-white/40 rotate-180" />
                                            </div>
                                        </div>
                                        <div className="p-10">
                                            <h4 className="text-xl font-bold text-[#101828] mb-2">{t.title}</h4>
                                            <p className="text-[#98A2B3] text-xs font-bold uppercase tracking-widest mb-6 opacity-60">Signature Member</p>
                                            <p className="text-[#667085] text-base leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                                        </div>
                                    </div>
                                ) : t.type === "wide-portrait" ? (
                                    <div className="bg-white rounded-[40px] p-10 flex flex-col md:flex-row gap-10 items-center shadow-lg border border-[#F2F4F7]">
                                        <div className="w-[180px] h-[180px] rounded-full overflow-hidden border-8 border-[#F9FAFB] shadow-xl flex-shrink-0">
                                            <Image src={t.img} alt={t.name} width={180} height={180} className="object-cover" />
                                        </div>
                                        <div className="flex-1 space-y-4">
                                            <Quote size={40} className="text-[#F2F4F7]" />
                                            <p className="text-[#475467] text-lg font-medium leading-[1.3]">&ldquo;{t.text}&rdquo;</p>
                                            <div className="pt-4">
                                                <p className="font-bold text-[#101828] text-base uppercase">{t.name}</p>
                                                <p className="text-[#98A2B3] text-xs font-bold tracking-widest">{t.role}</p>
                                            </div>
                                        </div>
                                    </div>
                                ) : t.type === "right-avatar-pill" ? (
                                    <div className="bg-white rounded-[40px] p-10 flex items-center justify-between shadow-md border border-[#F2F4F7]">
                                        <div className="max-w-[180px] space-y-6">
                                            <Quote size={48} className="text-[#F2F4F7]" />
                                            <p className="text-[#667085] text-sm leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                                            <div className="flex gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={12} className="text-[#FDB022] fill-[#FDB022]" />
                                                ))}
                                            </div>
                                        </div>
                                        <div className="relative group">
                                            <div className="w-32 h-48 rounded-[60px] overflow-hidden shadow-2xl">
                                                <Image src={t.img} alt={t.name} fill className="object-cover" />
                                            </div>
                                            <div className="absolute -bottom-4 right-0 bg-[#101828] px-6 py-2 rounded-full shadow-xl">
                                                <p className="text-white text-[10px] font-bold whitespace-nowrap">{t.name}</p>
                                                <p className="text-white/40 text-[8px] font-bold tracking-wider">{t.role}</p>
                                            </div>
                                        </div>
                                    </div>
                                ) : t.type === "group-accent" ? (
                                    <div className="bg-white rounded-[40px] p-10 shadow-sm border border-[#EAECF0]">
                                        <div className="flex -space-x-3 mb-8">
                                            {[1, 2, 3].map(j => (
                                                <div key={j} className="w-12 h-12 rounded-full border-4 border-white shadow-lg overflow-hidden">
                                                    <Image src={`https://i.pravatar.cc/150?u=${j + 50}`} alt="user" fill className="object-cover" />
                                                </div>
                                            ))}
                                            <div className="w-12 h-12 rounded-full border-4 border-white bg-[#F2F4F7] flex items-center justify-center text-[10px] font-black text-[#98A2B3] shadow-lg">+12</div>
                                        </div>
                                        <h4 className="text-2xl font-black text-[#101828] mb-4">Tremendous <br /> Job Team</h4>
                                        <p className="text-[#667085] text-sm leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                                    </div>
                                ) : (
                                    <div className="bg-white rounded-full p-16 aspect-square flex flex-col items-center justify-center text-center shadow-2xl border border-[#F2F4F7] relative overflow-hidden">
                                        <div className="absolute top-10 left-1/2 -translate-x-1/2">
                                            <Quote size={40} className="text-[#F2F4F7]" />
                                        </div>
                                        <p className="text-[#101828] text-lg font-bold leading-tight z-10">&ldquo;{t.text}&rdquo;</p>
                                        <div className="mt-8 flex flex-col items-center">
                                            <Image src={t.img} alt={t.name} width={40} height={40} className="rounded-full shadow-lg mb-2" />
                                            <p className="text-[#101828] font-bold text-xs">{t.name}</p>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── SECTION 5: AUTHENTIC EXPERTS ─── */}
            <section className="py-16 md:py-24">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                    <div className="mb-12">
                        <span className="text-gold font-bold text-[9px] tracking-[0.4em] uppercase block mb-3">The Collective</span>
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Authentic Adventures</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {GUIDES.map((guide, i) => (
                            <div key={guide.name} className="group">
                                <div className="relative aspect-[3/4] rounded-[40px] overflow-hidden mb-6 shadow-xl border border-night/[0.03]">
                                    <Image src={guide.img} alt={guide.name} fill className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-night/40 to-transparent opacity-0 group-hover:opacity-100 transition-all" />
                                </div>
                                <h4 className="text-night font-bold text-lg uppercase tracking-tight group-hover:text-gold transition-colors">{guide.name}</h4>
                                <p className="text-night/30 text-[9px] font-bold uppercase tracking-widest">{guide.role}</p>
                            </div>
                        ))}
                        <div className="bg-night rounded-[40px] p-8 flex flex-col justify-between items-start text-white relative overflow-hidden group hover:bg-gold transition-all duration-700">
                            <div className="relative z-10 space-y-8">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="w-10 h-10 rounded-full border-2 border-night overflow-hidden bg-white/10 shadow-lg">
                                            <Image src={`https://i.pravatar.cc/150?u=${i + 30}`} alt="Team" width={40} height={40} className="grayscale" />
                                        </div>
                                    ))}
                                    <div className="w-10 h-10 rounded-full border-2 border-night bg-gold flex items-center justify-center text-night text-[8px] font-black group-hover:bg-night group-hover:text-gold transition-colors">40+</div>
                                </div>
                                <h3 className="text-2xl font-black uppercase leading-[0.9] group-hover:text-night transition-colors tracking-tighter">Guide <br /> Excellence</h3>
                            </div>
                            <div className="w-12 h-12 rounded-full bg-white text-night flex items-center justify-center group-hover:bg-night group-hover:text-gold transition-all mt-10">
                                <ArrowUpRight size={20} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── SECTION 6: THE LUXURY LEGACY ─── */}
            <section
                key="luxury-timeline"
                id="legacy-evolution"
                ref={timelineRef}
                className="pt-16 pb-32 md:pt-24 md:pb-64 bg-[#050505] text-white relative overflow-hidden"
            >
                {/* Dynamic Ambient Backgrounds */}
                <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-white/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />

                <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center mb-24 md:mb-40">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <span className="text-gold font-bold text-[10px] tracking-[0.8em] uppercase block">Evolutionary Path</span>
                        <h2 className="text-6xl md:text-[140px] font-black uppercase tracking-tighter leading-none text-white">
                            Legacy <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">Evolution</span>
                        </h2>
                    </motion.div>
                </div>

                <div className="max-w-[1400px] mx-auto px-6 relative">
                    {/* Glowing Architectural Timeline Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2 hidden md:block" />
                    <motion.div
                        style={{ scaleY }}
                        className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-gold via-gold/50 to-transparent -translate-x-1/2 origin-top hidden md:block shadow-[0_0_25px_rgba(212,175,55,0.4)]"
                    />

                    <div className="space-y-32 md:space-y-48 relative z-10">
                        {[
                            { year: "2016", title: "The Inception", side: "left", desc: "Establishing an elite standard of trust in Dubai's high-stakes corporate safety landscape." },
                            { year: "2019", title: "Global Nexus", side: "right", desc: "Expanding operational hubs across international borders to serve a growing global collective." },
                            { year: "Today", title: "Technical Authority", side: "left", desc: "A world-renowned partner for bespoke safety solutions and luxury travel coordination." }
                        ].map((item, i) => (
                            <div key={item.year} className="relative group/timeline-item min-h-[400px] flex items-center">
                                {/* Large Strategic Year Decoration - Positioned to NOT be covered by cards */}
                                <div className={`absolute ${item.side === 'left' ? 'right-0 md:right-[5%]' : 'left-0 md:left-[5%]'} top-1/2 -translate-y-1/2 pointer-events-none z-0`}>
                                    <motion.span
                                        initial={{ opacity: 0, x: item.side === 'left' ? 50 : -50 }}
                                        whileInView={{ opacity: 0.12, x: 0 }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                        className="text-[120px] md:text-[300px] font-black text-white italic leading-none tracking-tighter select-none font-sans"
                                    >
                                        {item.year}
                                    </motion.span>
                                </div>

                                {/* Central Glowing Anchor Point */}
                                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block z-30">
                                    <div className="relative">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            className="w-4 h-4 rounded-full bg-gold border-2 border-black shadow-[0_0_20px_#D4AF37]"
                                        />
                                        <motion.div
                                            animate={{ scale: [1, 2.5], opacity: [0.3, 0] }}
                                            transition={{ repeat: Infinity, duration: 2.5 }}
                                            className="absolute inset-0 w-4 h-4 rounded-full border border-gold"
                                        />
                                    </div>
                                </div>

                                {/* Premium Alternating Content Cards */}
                                <div className={`w-full grid grid-cols-1 md:grid-cols-2 gap-20 relative z-10 ${item.side === 'right' ? 'md:flex-row-reverse' : ''}`}>
                                    <motion.div
                                        initial={{ opacity: 0, x: item.side === 'left' ? -80 : 80 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ margin: "-100px" }}
                                        transition={{ type: "spring", damping: 30, stiffness: 100 }}
                                        className={`${item.side === 'right' ? 'md:order-2' : ''} group/card relative`}
                                    >
                                        {/* Glassmorphic Shell */}
                                        <div className="relative bg-gradient-to-br from-white/[0.05] to-transparent backdrop-blur-3xl border border-white/10 rounded-[40px] p-12 md:p-16 hover:border-gold/30 transition-all duration-700 shadow-2xl group-hover/card:shadow-gold/[0.15] group-hover/card:scale-[1.03] overflow-hidden">
                                            {/* Subltle card glow */}
                                            <div className="absolute -top-20 -right-20 w-64 h-64 bg-gold/5 blur-[80px] rounded-full group-hover/card:bg-gold/10 transition-colors duration-700" />

                                            <div className="relative z-10 space-y-8 text-left">
                                                <h3 className="text-4xl md:text-5xl font-black uppercase text-white tracking-widest leading-none group-hover:text-gold transition-colors duration-500">
                                                    {item.title}
                                                </h3>
                                                <p className="text-white/40 text-lg md:text-xl font-light leading-relaxed max-w-lg italic">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                    <div className="hidden md:block" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Narrative Decorative Overlays */}
                <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-[#050505] to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-full h-[400px] bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
            </section>

            {/* ─── SECTION 7: TECHNICAL CAPABILITIES ─── */}
            <section className="pt-8 pb-16 md:pt-12 md:pb-24">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">
                        <div className="space-y-12">
                            <div className="space-y-3">
                                <span className="text-gold font-bold text-[9px] tracking-[0.4em] uppercase">Expertise</span>
                                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">Mastery & <br /> <span className="text-gold italic font-serif lowercase tracking-normal">Solutions.</span></h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {SERVICES.map((ser, i) => (
                                    <div key={i} className="p-8 border border-night/[0.03] rounded-[32px] bg-[#F9F9F9] group hover:bg-gold transition-all duration-500">
                                        <div className="w-10 h-10 rounded-xl bg-night/[0.03] text-night flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-gold transition-all">
                                            {ser.icon}
                                        </div>
                                        <h4 className="text-night font-bold text-[13px] uppercase mb-2 group-hover:text-night/80">{ser.title}</h4>
                                        <p className="text-night/40 text-[11px] leading-relaxed group-hover:text-night/60 italic">{ser.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-night p-12 md:p-16 rounded-[48px] text-white flex flex-col justify-between relative overflow-hidden">
                            <div className="relative z-10 space-y-10">
                                <h3 className="text-2xl font-black uppercase border-l-4 border-gold pl-8">Why AeroSafe?</h3>
                                <div className="space-y-6">
                                    {[
                                        "Dubai-based corporate standards",
                                        "Strong India operational support",
                                        "International compliance mindset",
                                        "End-to-end travel lifecycle"
                                    ].map((text, i) => (
                                        <div key={i} className="flex gap-4 items-center group/item">
                                            <div className="w-6 h-[1px] bg-gold" />
                                            <p className="text-white/50 text-xs font-bold uppercase tracking-wider group-hover/item:text-gold transition-colors">{text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="pt-10 relative z-10">
                                <span className="text-6xl font-black text-white/5 block">100%</span>
                                <p className="text-gold font-bold text-[9px] tracking-widest uppercase ml-1">Client Reliability</p>
                            </div>
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[100px] rounded-full" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── FINAL CTA: THE VOYAGE REIMAGINED (REFINED) ─── */}
            <section className="py-24 md:py-32 bg-white relative overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-[#050505] rounded-[60px] p-12 md:p-24 relative overflow-hidden shadow-[0_60px_80px_-40px_rgba(0,0,0,0.5)]"
                    >
                        {/* High-end ambient visual background */}
                        <div className="absolute inset-0 z-0">
                            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.05),transparent_60%)]" />
                            <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-gold/5 blur-[100px] rounded-full" />
                        </div>

                        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
                            <div className="text-left space-y-8 max-w-2xl">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4 text-gold">
                                        <div className="h-[1px] w-8 bg-gold/40" />
                                        <span className="font-black text-[10px] tracking-[0.6em] uppercase">The Next Chapter</span>
                                    </div>
                                    <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
                                        Architecting <br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/30 italic font-serif lowercase tracking-normal font-medium">The Next Voyage.</span>
                                    </h2>
                                </div>
                                <p className="text-white/40 text-sm font-medium tracking-widest uppercase leading-relaxed max-w-lg border-l border-gold/30 pl-8">
                                    Strategic safety solutions & bespoke coordination <br /> orchestrating excellence <span className="text-gold">since 2016.</span>
                                </p>
                            </div>

                            <div className="flex-shrink-0">
                                <motion.button
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="group relative bg-white text-night px-12 py-6 rounded-2xl text-[10px] font-black tracking-[0.4em] uppercase transition-all overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gold translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                                    <span className="relative z-10 group-hover:text-night">Initialize Partnership</span>
                                </motion.button>
                            </div>
                        </div>

                        {/* Subtle decorative watermark */}
                        <div className="absolute -bottom-6 right-10 opacity-[0.02] select-none pointer-events-none">
                            <h3 className="text-[120px] font-black text-white leading-none">AERO</h3>
                        </div>
                    </motion.div>
                </div>
            </section>

        </div>
    );
}
