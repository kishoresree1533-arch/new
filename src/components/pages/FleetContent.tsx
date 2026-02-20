"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
    Truck,
    ShieldCheck,
    Clock,
    CheckCircle2,
    ArrowRight,
    Plus,
    Maximize2,
    Quote,
    Users,
    ArrowUpRight,
    Scale,
    Timer,
    Package,
    Play
} from "lucide-react";

// ─── DATA MODELS ───

const SERVICES = [
    {
        title: "Full Truckload (FTL)",
        image: "/assets/coach2.jpeg",
        location: "Dubai, UAE",
        tag: "Premium"
    },
    {
        title: "Less Than Truckload (LTL)",
        image: "/assets/coach3.jpeg",
        location: "Abu Dhabi, UAE",
        tag: "Efficiency"
    },
    {
        title: "Temperature-Controlled",
        image: "/assets/coach.jpeg",
        location: "Sharjah, UAE",
        tag: "Specialized"
    }
];

const VEHICLES = [
    { id: 1, name: "HONDA ODYSSEY", category: "Minivan", image: "/assets/vehicle/Honda_Odessy.png", seats: 7, price: 700, rating: 4.9 },
    { id: 2, name: "HYUNDAI STARIA", category: "MPV", image: "/assets/vehicle/Hyundai_Staria.png", seats: 9, price: 850, rating: 4.8 },
    { id: 3, name: "GMC YUKON", category: "SUV", image: "/assets/vehicle/GMC_YUKON.png", seats: 7, price: 1200, rating: 5.0 },
    { id: 4, name: "MERCEDES SPRINTER", category: "Luxury Van", image: "/assets/vehicle/Mercedes_Sprinter.png", seats: 15, price: 1500, rating: 5.0 },
    { id: 5, name: "TOYOTA LAND CRUISER", category: "SUV", image: "/assets/vehicle/Toyota_Land_cruiser.png", seats: 7, price: 1100, rating: 5.0 },
    { id: 6, name: "NISSAN PATROL", category: "SUV", image: "/assets/vehicle/Nissan_Patrol.png", seats: 7, price: 1100, rating: 4.9 },
    { id: 7, name: "KIA CARNIVAL", category: "MPV", image: "/assets/vehicle/Kia_carnival.png", seats: 8, price: 750, rating: 4.9 },
    { id: 8, name: "CITROEN SPACETOURER", category: "MPV", image: "/assets/vehicle/Citreon_Spacetourer.png", seats: 9, price: 800, rating: 4.7 },
    { id: 9, name: "TOYOTA HIACE", category: "Van", image: "/assets/vehicle/Toyota_Hiace.png", seats: 13, price: 600, rating: 4.7 },
    { id: 10, name: "EXECUTIVE COACH", category: "Coach", image: "/assets/coach.jpeg", seats: 18, price: 1800, rating: 4.9 },
];

export default function FleetContent() {
    return (
        <div className="bg-white text-[#1A1A1A] font-sans">

            {/* ─── SECTION 1: LOGISTICS SOLUTIONS (Catalogue) ─── */}
            <section className="py-16 md:py-20">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                        <div className="space-y-4">
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1A1A1A]">
                                Comprehensive Trucking & <br />
                                Freight Solutions
                            </h2>
                        </div>
                        <div className="flex gap-4">
                            {/* Navigation buttons removed as per user request */}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {SERVICES.map((service, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6">
                                    <Image src={service.image} alt={service.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute top-6 right-6">
                                        <div className="bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full flex items-center gap-2 text-[10px] font-bold shadow-sm">
                                            <div className="w-1.5 h-1.5 rounded-full bg-[#1B4E6B]" />
                                            {service.location}
                                        </div>
                                    </div>
                                    {i === 1 && (
                                        <div className="absolute bottom-6 left-6 flex -space-x-3 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-sm">
                                            {[1, 2, 3].map(j => (
                                                <div key={j} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                                                    <Image src={`https://i.pravatar.cc/150?u=${j + 10}`} alt="user" width={32} height={32} />
                                                </div>
                                            ))}
                                            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-[8px] text-white font-bold border-2 border-white">
                                                ★ 5.0
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <h4 className="text-lg font-bold group-hover:text-[#1B4E6B] transition-colors">{service.title}</h4>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── SECTION 2: EXCELLENCE (The High-Impact Gallery) ─── */}
            <section className="py-16 md:py-20 bg-[#F8F9FA]">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-16">
                        <div className="space-y-6">
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1A1A1A]">
                                Delivering Excellence in <br /> Every Mile
                            </h2>
                        </div>
                        <p className="text-gray-500 text-lg max-w-lg">
                            Fast, reliable and cost-effective logistics solutions tailored to your business – from local deliveries to global freight forwarding.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <motion.div
                            className="relative aspect-[4/5] rounded-[40px] overflow-hidden group"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <Image src="/assets/vehicle/card1.jpg" alt="Excellence" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all" />
                            <div className="absolute bottom-8 left-8 right-8">
                                <div className="bg-white/90 backdrop-blur-sm p-6 rounded-3xl border border-white/20 shadow-xl">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#1B4E6B]">Expert Support</span>
                                        <Plus size={20} className="text-[#1B4E6B]" />
                                    </div>
                                    <h5 className="font-bold text-lg leading-tight">Elite Operational Mastery</h5>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="relative aspect-[4/5] rounded-[40px] overflow-hidden group shadow-sm bg-[#F8F9FA]"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <Image src="/assets/vehicle/card2.jpg" alt="Gallery" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute top-8 right-8">
                                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#1B4E6B] shadow-xl">
                                    <Maximize2 size={24} />
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="relative aspect-[4/5] rounded-[40px] overflow-hidden group shadow-sm bg-[#F8F9FA]"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <Image src="/assets/vehicle/card3.jpg" alt="Gallery" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute top-8 right-8">
                                <div className="w-12 h-12 rounded-full bg-[#1B4E6B] flex items-center justify-center text-white shadow-xl">
                                    <ArrowRight size={24} />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="py-20 md:py-28 overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

                        {/* LEFT SIDE: OVERLAPPING IMAGES */}
                        <div className="relative">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative w-[85%] aspect-[4/4.5] rounded-[40px] overflow-hidden shadow-2xl"
                            >
                                <Image
                                    src="/assets/vehicle/Skoda.jpg"
                                    alt="Logistics Fleet"
                                    fill
                                    className="object-cover"
                                />
                            </motion.div>

                            {/* Overlapping Secondary Image / Video Placeholder */}
                            <motion.div
                                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="absolute -bottom-10 -right-5 w-[50%] aspect-square rounded-[30px] overflow-hidden border-[10px] border-white shadow-2xl group cursor-pointer"
                            >
                                <Image
                                    src="/assets/vehicle/First Class Rides.jpg"
                                    alt="Operational Mastery"
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-all">
                                    <div className="w-16 h-16 rounded-full bg-[#FF6B2C] flex items-center justify-center text-white shadow-xl">
                                        <Play size={24} fill="currentColor" className="ml-1" />
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* RIGHT SIDE: CONTENT & STATS */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-10"
                        >
                            <div className="space-y-6">
                                <span className="text-[#FF6B2C] font-bold text-xs uppercase tracking-[0.3em] block">
                                    How it works
                                </span>
                                <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-[#1A1A1A] leading-[1.1]">
                                    Providing full range of <br />
                                    Logistics Solution
                                </h2>
                                <p className="text-gray-500 text-lg leading-relaxed max-w-xl font-medium">
                                    Strategic planning and seamless dispatch for your cargo needs. We provide optimized routing and schedules with real-time deployment of our advanced fleet.
                                </p>
                            </div>

                            {/* Stat Section */}
                            <div className="flex items-center gap-8 py-6 border-y border-gray-100">
                                <div className="text-5xl font-bold text-[#1A1A1A] tracking-tighter">1800+</div>
                                <div className="h-10 w-[2px] bg-gray-200" />
                                <div className="text-gray-400 font-bold text-sm uppercase tracking-widest leading-tight">
                                    Successful Delivery <br />
                                    We Have Done
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="flex flex-wrap gap-5">
                                <button className="px-10 py-5 bg-[#FF6B2C] text-white font-bold uppercase text-xs tracking-widest rounded-xl hover:bg-black transition-all shadow-lg hover:shadow-[#FF6B2C]/20">
                                    Get Started Now
                                </button>
                                <button className="px-10 py-5 bg-white border-2 border-gray-100 text-[#1A1A1A] font-bold uppercase text-xs tracking-widest rounded-xl hover:border-black transition-all shadow-sm">
                                    Read More
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>



            {/* ─── SECTION 5: THE ELITE COLLECTION (Full Fleet Showcase) ─── */}
            <section className="py-16 md:py-20">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
                    <div className="text-center mb-20 space-y-4">
                        <span className="text-[#1B4E6B] font-bold text-xs uppercase tracking-[0.4em] block">Signature Gallery</span>
                        <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-[#1A1A1A]">The Elite Collection</h2>
                        <p className="text-gray-400 max-w-xl mx-auto text-lg italic">
                            Explore our state-of-the-art vehicles designed for ultimate comfort and precision.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {VEHICLES.map((v, i) => (
                            <motion.div
                                key={v.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="group relative bg-[#F8F9FA] rounded-[30px] p-8 hover:bg-[#1B4E6B] transition-all duration-500 overflow-hidden"
                            >
                                <div className="relative aspect-[16/10] mb-8">
                                    <Image
                                        src={v.image}
                                        alt={v.name}
                                        fill
                                        className="object-contain group-hover:scale-110 transition-transform duration-700"
                                    />
                                </div>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <span className="text-[#1B4E6B] group-hover:text-white/60 font-bold text-[10px] uppercase tracking-widest block mb-1">
                                                {v.category}
                                            </span>
                                            <h4 className="text-lg font-bold group-hover:text-white transition-colors">{v.name}</h4>
                                        </div>
                                        <div className="bg-white/80 group-hover:bg-white/20 p-2 rounded-xl transition-colors">
                                            <ArrowUpRight size={16} className="text-[#1B4E6B] group-hover:text-white" />
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between pt-4 border-t border-black/5 group-hover:border-white/10">
                                        <div className="flex items-center gap-3">
                                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 group-hover:text-white/40">
                                                <Users size={12} /> {v.seats}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 group-hover:text-white/40">
                                                ★ {v.rating}
                                            </div>
                                        </div>
                                        <div className="text-sm font-black group-hover:text-white tracking-tight">
                                            AED {v.price}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── SECTION 6: CUSTOMER FEEDBACK ─── */}
            <section className="py-16 md:py-24 bg-[#F8F9FA]">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
                    <div className="flex justify-between items-end mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1A1A1A]">
                            What Our Customers Say
                        </h2>
                        <button className="text-[#1B4E6B] font-bold border-b-2 border-[#1B4E6B] pb-2">View All Reviews</button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { name: "John Alexander", role: "Logistics Manager", text: "The service was above and beyond. Clean cars, professional drivers, and absolute punctuality for every trip." },
                            { name: "Sarah Jenkins", role: "Supply Chain Director", text: "Consistency is key in our business, and Aerosafe delivers it perfectly every single time without fail." },
                            { name: "Robert Mile", role: "Fleet Supervisor", text: "I've worked with many providers, but the attention to detail here is on a different level. Highly helpful team." }
                        ].map((rev, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white p-10 rounded-[40px] hover:shadow-xl transition-all"
                            >
                                <Quote className="text-[#1B4E6B] mb-8" size={32} fill="currentColor" />
                                <p className="text-lg font-medium leading-relaxed text-gray-600 mb-10 italic">
                                    &quot;{rev.text}&quot;
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full overflow-hidden bg-white border-2 border-white shadow-sm">
                                        <Image src={`https://i.pravatar.cc/150?u=${i + 20}`} alt="avatar" width={48} height={48} />
                                    </div>
                                    <div>
                                        <div className="font-bold">{rev.name}</div>
                                        <div className="text-[10px] uppercase font-bold text-[#1B4E6B] tracking-widest">{rev.role}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}
