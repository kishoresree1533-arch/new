"use client";
import LuxuryFleet from "../sections/LuxuryFleet";
import { motion } from "framer-motion";
import { Car, Shield, UserCheck, Smartphone } from "lucide-react";

export default function FleetContent() {
    return (
        <>
            <section className="py-24 bg-night">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                        {[
                            { Icon: Shield, title: "Insured Fleet", desc: "All vehicles carry full comprehensive insurance." },
                            { Icon: UserCheck, title: "Professional", desc: "Uniformed chauffeurs with impeccable records." },
                            { Icon: Car, title: "Latest Models", desc: "Our fleet consists only of current year models." },
                            { Icon: Smartphone, title: "Easy Booking", desc: "Real-time updates and effortless reservations." }
                        ].map((item, i) => (
                            <motion.div
                                key={item.title}
                                className="text-center md:text-left"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <item.Icon className="text-gold mb-4 mx-auto md:mx-0" size={32} />
                                <h4 className="text-white font-display text-lg tracking-wider mb-2 uppercase">{item.title}</h4>
                                <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                    <p className="text-white/70 text-lg leading-relaxed max-w-3xl mb-12">
                        Whether for business, weddings, or a luxurious night out in Dubai, our chauffer-driven fleet provides the ultimate in comfort, safety, and prestige. Choose your preferred model and experience transportation at its finest.
                    </p>
                </div>
            </section>
            <LuxuryFleet />
        </>
    );
}
