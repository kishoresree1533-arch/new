"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Users, Shield, Zap, Sparkles } from "lucide-react";
import Link from "next/link";

export default function FleetEfficiency() {
    return (
        <section className="snap-start flex items-center py-10 bg-white overflow-hidden">
            <div className="max-w-[1600px] mx-auto px-6 lg:px-12 w-full">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative aspect-[16/10] rounded-[50px] overflow-hidden shadow-2xl z-10">
                            <Image
                                src="/assets/33seater.png"
                                alt="33 Seater Premium Coach"
                                fill
                                className="object-cover transition-transform duration-1000 hover:scale-105"
                            />
                            {/* Floating Card */}
                            <div className="absolute top-10 right-10 bg-night/90 backdrop-blur-xl border border-white/10 p-8 rounded-[30px] shadow-2xl">
                                <span className="text-gold font-bold text-[10px] tracking-widest uppercase mb-1 block">Luxury Class</span>
                                <h4 className="text-white font-sans text-3xl font-black mb-1">33 Seater</h4>
                                <p className="text-white/40 text-[12px] uppercase tracking-widest font-bold">Premium Coach</p>
                                <div className="mt-6 flex items-center gap-2 text-gold">
                                    <Users size={16} />
                                    <span className="text-[14px] font-bold">Capacity: 33 Pax</span>
                                </div>
                            </div>
                        </div>
                        {/* Background Decoration */}
                        <div className="absolute -bottom-10 -left-10 w-full h-full bg-gold/10 rounded-[50px] -z-10 translate-x-4 translate-y-4" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-gold font-condensed tracking-[0.4em] text-[11px] uppercase font-bold block mb-6">
                            Fleet Excellence
                        </span>
                        <h2 className="text-night font-sans text-5xl md:text-6xl font-black leading-none uppercase mb-8 tracking-tighter">
                            Any Group Size, <br />
                            <span className="text-black/20">Any Distance.</span>
                        </h2>
                        <p className="text-black/60 text-lg leading-relaxed mb-12 max-w-lg font-body">
                            Our diverse range of vehicles, from luxury sedans to 50-seater coaches, ensures we have the perfect solution for every requirement.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                            <div className="flex items-start gap-4 p-6 bg-black/[0.02] border border-black/5 rounded-[24px] group hover:bg-white hover:shadow-xl transition-all">
                                <div className="w-12 h-12 bg-gold rounded-xl flex items-center justify-center text-night">
                                    <Zap size={20} />
                                </div>
                                <div>
                                    <h5 className="text-night font-bold text-[14px] uppercase tracking-wide mb-1">Fast & Precise</h5>
                                    <p className="text-black/40 text-[12px]">Always on time, every time.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 p-6 bg-black/[0.02] border border-black/5 rounded-[24px] group hover:bg-white hover:shadow-xl transition-all">
                                <div className="w-12 h-12 bg-gold rounded-xl flex items-center justify-center text-night">
                                    <Shield size={20} />
                                </div>
                                <div>
                                    <h5 className="text-night font-bold text-[14px] uppercase tracking-wide mb-1">Ultra Secure</h5>
                                    <p className="text-black/40 text-[12px]">Highest safety standards.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 p-6 bg-black/[0.02] border border-black/5 rounded-[24px] group hover:bg-white hover:shadow-xl transition-all">
                                <div className="w-12 h-12 bg-gold rounded-xl flex items-center justify-center text-night">
                                    <Sparkles size={20} />
                                </div>
                                <div>
                                    <h5 className="text-night font-bold text-[14px] uppercase tracking-wide mb-1">Bespoke</h5>
                                    <p className="text-black/40 text-[12px]">Tailored to your preference.</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-8">
                            <Link href="/uae/fleet" className="px-10 py-5 bg-night text-white font-black uppercase text-[12px] tracking-[0.3em] rounded-full hover:bg-gold hover:text-night transition-colors shadow-2xl">
                                View All Vehicles
                            </Link>
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                                <span className="text-black/30 font-bold text-[11px] uppercase tracking-widest">Bespoke Options Available</span>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
