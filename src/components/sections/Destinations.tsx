"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Star, MapPin, CheckCircle2, ChevronRight } from "lucide-react";
import Image from "next/image";

const TOURS = [
    {
        id: 1,
        title: "Jaya Wijaya Mountain",
        location: "Indonesia",
        price: "456.80",
        rating: 5.5,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800",
        features: ["Including Accommodation", "Free Professional Guide Tour", "3 Days 2 Nights Trip"],
        isFeatured: true
    },
    {
        id: 2,
        title: "Fuji Mountain",
        location: "Japan",
        price: "456.80",
        rating: 5.5,
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800",
        isFeatured: false
    },
    {
        id: 3,
        title: "Kilimanjaro",
        location: "Africa",
        price: "456.80",
        rating: 5.5,
        image: "https://images.unsplash.com/photo-1589192133850-d9b3c46e3be2?q=80&w=800",
        isFeatured: false
    }
];

export default function Destinations() {
    return (
        <section className="min-h-screen snap-start flex items-center py-20 bg-white relative overflow-hidden">
            <div className="max-w-[1600px] mx-auto px-6 lg:px-12 w-full">

                {/* ─── HEADER AREA ─── */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-10">
                    <div className="max-w-xl">
                        <span className="text-gold font-bold text-[10px] tracking-[0.4em] uppercase block mb-4">Tour Packages</span>
                        <h2 className="text-night font-sans text-[42px] md:text-[56px] font-black leading-[1.1] tracking-tight">
                            Explore Our Exclusive <br /> Tour Packages
                        </h2>
                    </div>

                    <div className="max-w-xs md:text-right">
                        <p className="text-black/40 text-sm leading-relaxed font-body">
                            Find your perfect getaway with our curated tour packages. Adventure, relaxation or culture—it's all here for you!
                        </p>
                    </div>
                </div>

                {/* ─── CARDS CONTAINER ─── */}
                <div className="flex flex-col lg:flex-row gap-8 items-stretch">

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-[3]">
                        {TOURS.map((tour, idx) => (
                            <motion.div
                                key={tour.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.8 }}
                                className="bg-white border border-black/5 rounded-[40px] p-4 group transition-all duration-500 hover:shadow-[0_40px_100px_rgba(0,0,0,0.05)]"
                            >
                                {/* Image Container */}
                                <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden mb-8">
                                    <Image
                                        src={tour.image}
                                        alt={tour.title}
                                        fill
                                        className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                    {/* Location Tag */}
                                    <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md border border-white/30 px-4 py-2 rounded-full flex items-center gap-2">
                                        <MapPin size={12} className="text-white" />
                                        <span className="text-white text-[10px] font-bold uppercase tracking-widest">{tour.location}</span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="px-4 pb-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-night font-bold text-xl tracking-tight leading-tight max-w-[70%]">
                                            {tour.title}
                                        </h3>
                                        <div className="flex items-center gap-1.5 pt-1">
                                            <Star size={14} className="text-gold fill-gold" />
                                            <span className="text-night/40 text-sm font-bold">{tour.rating}</span>
                                        </div>
                                    </div>

                                    <p className="text-night font-black text-lg mb-6">${tour.price}</p>

                                    {/* Features (conditional for look or only on first one like image) */}
                                    {tour.features && (
                                        <div className="space-y-3 mb-8">
                                            {tour.features.map((feature, i) => (
                                                <div key={i} className="flex items-center gap-3">
                                                    <div className="w-5 h-5 rounded-full border border-black/10 flex items-center justify-center">
                                                        <CheckCircle2 size={10} className="text-black/20" />
                                                    </div>
                                                    <span className="text-black/40 text-[11px] font-medium">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <div className="flex justify-end">
                                        <button className="bg-night px-8 py-3 rounded-2xl text-white text-[10px] font-black tracking-widest uppercase hover:bg-gold hover:text-night transition-all duration-300">
                                            Booking
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Staggered Side Card (Preview/Next) */}
                    <div className="hidden xl:flex flex-col justify-center flex-1">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative w-full aspect-square rounded-[40px] overflow-hidden group cursor-pointer"
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800"
                                alt="Next"
                                fill
                                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center text-night shadow-xl">
                                <ArrowUpRight size={24} strokeWidth={2.5} />
                            </div>
                        </motion.div>
                    </div>

                </div>

            </div>

            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            </div>
        </section>
    );
}
