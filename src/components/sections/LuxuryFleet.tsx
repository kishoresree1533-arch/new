"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Users, ArrowUpRight, Car } from "lucide-react";

const fleet = [
    {
        name: "Rolls-Royce Phantom",
        category: "Ultra Luxury",
        seats: 4,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
        price: "AED 2,500/day",
    },
    {
        name: "Mercedes Maybach",
        category: "Luxury Sedan",
        seats: 4,
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80",
        price: "AED 1,800/day",
    },
    {
        name: "Bentley Bentayga",
        category: "Luxury SUV",
        seats: 7,
        image: "https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?auto=format&fit=crop&w=800&q=80",
        price: "AED 2,200/day",
    },
    {
        name: "Range Rover Vogue",
        category: "Premium SUV",
        seats: 5,
        image: "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=800&q=80",
        price: "AED 1,200/day",
    },
];

export default function LuxuryFleet() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section ref={ref} className="py-24 bg-night relative">
            {/* horizontal gold accent top */}
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right,transparent,var(--gold) 50%,transparent)" }} />

            <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
                {/* Header */}
                <motion.div
                    className="text-center mb-14"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <p className="section-label mb-3">Travel in Style</p>
                    <h2 className="section-title">LUXURY FLEET</h2>
                    <div className="divider-center mt-3" />
                    <p className="section-subtitle text-center mx-auto mt-4">
                        Arrive in sophistication. Our curated fleet of ultra-luxury vehicles ensures every journey is extraordinary.
                    </p>
                </motion.div>

                {/* Fleet grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {fleet.map((car, i) => (
                        <motion.div
                            key={car.name}
                            className="glass-card overflow-hidden group cursor-pointer"
                            initial={{ opacity: 0, y: 50 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, delay: i * 0.12 }}
                            whileHover={{ y: -10, boxShadow: "0 20px 60px rgba(201,151,58,0.25)" }}
                        >
                            {/* Image */}
                            <div className="relative h-44 overflow-hidden">
                                <Image
                                    src={car.image}
                                    alt={car.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    sizes="(max-width:640px) 100vw, (max-width:1280px) 50vw, 25vw"
                                />
                                <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(8,10,15,0.9) 0%,transparent 60%)" }} />
                            </div>

                            {/* Info */}
                            <div className="p-4">
                                <span
                                    style={{ fontFamily: "'Barlow Condensed',sans-serif", fontSize: 10, letterSpacing: "0.25em", color: "var(--gold)", textTransform: "uppercase" }}
                                >
                                    {car.category}
                                </span>
                                <h3
                                    style={{ fontFamily: "'Oswald',sans-serif", fontSize: 17, fontWeight: 600, color: "#fff", margin: "4px 0 8px", letterSpacing: "0.02em" }}
                                >
                                    {car.name}
                                </h3>
                                <div className="flex items-center justify-between text-white/50 text-xs font-body mb-4">
                                    <span className="flex items-center gap-1"><Users size={11} />{car.seats} Seats</span>
                                    <span className="text-[var(--gold-light)] font-condensed text-sm">{car.price}</span>
                                </div>
                                <Link
                                    href="/uae/fleet"
                                    className="flex items-center gap-1 text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors"
                                    style={{ fontFamily: "'Oswald',sans-serif", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase" }}
                                >
                                    <Car size={11} /> Reserve Now <ArrowUpRight size={11} />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="flex justify-center mt-10">
                    <Link href="/uae/fleet" className="btn-gold">
                        Explore Full Fleet <ArrowUpRight size={14} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
