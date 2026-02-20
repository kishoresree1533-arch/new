"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowUpRight, Clock, Users, Star } from "lucide-react";

const safariPackages = [
    {
        title: "Morning Safari",
        duration: "4 Hours",
        groupSize: "Up to 12",
        rating: 4.9,
        price: "AED 299",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=80",
        tags: ["Dune Bashing", "Camel Ride", "Breakfast"],
    },
    {
        title: "Evening Desert Safari",
        duration: "6 Hours",
        groupSize: "Up to 20",
        rating: 5.0,
        price: "AED 449",
        image: "https://images.unsplash.com/photo-1548438294-1ad5d5f4f063?auto=format&fit=crop&w=800&q=80",
        tags: ["Sunset Views", "BBQ Dinner", "Belly Dance"],
    },
    {
        title: "Overnight Safari",
        duration: "14 Hours",
        groupSize: "Up to 8",
        rating: 4.8,
        price: "AED 799",
        image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800&q=80",
        tags: ["Star Gazing", "Luxury Camping", "Full Board"],
    },
];

export default function DesertSafariSection() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section
            ref={ref}
            className="py-24 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg,var(--night-800) 0%,var(--night) 100%)" }}
        >
            {/* BG accent */}
            <div
                className="absolute top-0 right-0 w-1/2 h-full pointer-events-none opacity-5"
                style={{ background: "radial-gradient(ellipse at 70% 40%,var(--gold),transparent 65%)" }}
            />

            <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7 }}
                    >
                        <p className="section-label mb-3">Adventure Awaits</p>
                        <h2 className="section-title">DESERT SAFARI</h2>
                        <div className="divider-gold mt-3" />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7 }}
                    >
                        <p className="section-subtitle">
                            Experience the raw beauty of the Arabian desert — dune bashing, camel rides, and starlit camps.
                        </p>
                    </motion.div>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {safariPackages.map((pkg, i) => (
                        <motion.div
                            key={pkg.title}
                            className="glass-card overflow-hidden group cursor-pointer"
                            initial={{ opacity: 0, y: 50 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, delay: i * 0.15 }}
                            whileHover={{ y: -8, boxShadow: "0 20px 60px rgba(201,151,58,0.2)" }}
                        >
                            {/* Image */}
                            <div className="relative h-52 overflow-hidden">
                                <Image
                                    src={pkg.image}
                                    alt={pkg.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    sizes="(max-width:768px) 100vw, 33vw"
                                />
                                {/* Price badge */}
                                <div
                                    className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-sm font-display tracking-widest"
                                    style={{ background: "var(--gold)", color: "var(--night)" }}
                                >
                                    {pkg.price}
                                </div>
                            </div>

                            {/* Body */}
                            <div className="p-5">
                                {/* Tags */}
                                <div className="flex flex-wrap gap-1.5 mb-3">
                                    {pkg.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            style={{ fontFamily: "'Barlow Condensed',sans-serif", fontSize: 10, letterSpacing: "0.12em", color: "var(--gold)", border: "1px solid rgba(201,151,58,0.3)", borderRadius: 4, padding: "2px 8px", textTransform: "uppercase" }}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <h3
                                    style={{ fontFamily: "'Oswald',sans-serif", fontSize: 20, fontWeight: 600, color: "#fff", marginBottom: 10, letterSpacing: "0.04em" }}
                                >
                                    {pkg.title}
                                </h3>

                                <div className="flex items-center gap-4 text-white/50 text-xs font-body mb-4">
                                    <span className="flex items-center gap-1"><Clock size={11} />{pkg.duration}</span>
                                    <span className="flex items-center gap-1"><Users size={11} />{pkg.groupSize}</span>
                                    <span className="flex items-center gap-1 text-[var(--gold)]"><Star size={11} fill="currentColor" />{pkg.rating}</span>
                                </div>

                                <Link
                                    href="/uae/safari"
                                    className="flex items-center gap-1.5 text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors"
                                    style={{ fontFamily: "'Oswald',sans-serif", fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase" }}
                                >
                                    Book Now <ArrowUpRight size={13} />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <div className="flex justify-center mt-12">
                    <Link href="/uae/safari" className="btn-outline-gold">
                        All Safari Packages <ArrowUpRight size={14} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
