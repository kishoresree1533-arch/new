"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2, Moon, Calendar, Users } from "lucide-react";

const packages = [
    {
        title: "Standard Umrah Package",
        type: "14 Days",
        hotel: "4-Star Accommodations",
        price: "From AED 4,500",
        features: ["Visa Processing", "Return Airfare", "Hotel stay in Makkah & Madinah", "Ziyarat tours", "Transfers"]
    },
    {
        title: "Premium Umrah Package",
        type: "10 Days",
        hotel: "5-Star Near Haram",
        price: "From AED 6,500",
        features: ["VIP Visa Support", "Direct Flights", "Luxury Hotels", "Private Ziyarat", "24/7 Assistance"]
    }
];

export default function UmrahContent() {
    return (
        <section className="py-24 bg-night">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="section-title mb-6">SPIRITUAL <span className="text-gold">JOURNEYS</span></h2>
                        <p className="text-white/70 text-lg leading-relaxed mb-8">
                            We understand the profound significance of your Umrah pilgrimage. Our dedicated team ensures every detail of your journey is managed with utmost care, allowing you to focus entirely on your spiritual devotion.
                        </p>
                        <div className="space-y-4">
                            {["Approved Visa Agents", "Experienced Guides", "Proximity to Haram", "Customizable Itineraries"].map((f) => (
                                <div key={f} className="flex items-center gap-3 text-white/80">
                                    <CheckCircle2 size={18} className="text-gold" />
                                    <span className="font-condensed tracking-wider uppercase text-sm">{f}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                    <motion.div
                        className="relative h-96 rounded-2xl overflow-hidden border border-gold/20"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1565031491910-e57fac031c41?auto=format&fit=crop&w=1200&q=80"
                            alt="Makkah"
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {packages.map((pkg, i) => (
                        <motion.div
                            key={pkg.title}
                            className="glass-card p-10 border-gold/30"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                        >
                            <div className="flex justify-between items-start mb-8">
                                <h3 className="text-3xl font-display text-white">{pkg.title}</h3>
                                <span className="text-gold font-display text-2xl">{pkg.price}</span>
                            </div>
                            <div className="flex gap-6 mb-8 text-white/40 text-[10px] tracking-widest uppercase">
                                <span className="flex items-center gap-2"><Calendar size={12} className="text-gold" /> {pkg.type}</span>
                                <span className="flex items-center gap-2"><Moon size={12} className="text-gold" /> {pkg.hotel}</span>
                            </div>
                            <ul className="space-y-3 mb-10">
                                {pkg.features.map(f => (
                                    <li key={f} className="text-white/60 text-sm flex items-center gap-3">
                                        <div className="w-1 h-1 rounded-full bg-gold" /> {f}
                                    </li>
                                ))}
                            </ul>
                            <button className="btn-gold w-full flex justify-center py-4">Secure Your Pilgrimage</button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
