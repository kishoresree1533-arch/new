"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Shield, Award, Clock, Headphones, Globe, Star } from "lucide-react";

const reasons = [
    { Icon: Shield, title: "100% Safe & Secure", desc: "All journeys are fully insured with safety-first protocols and experienced guides." },
    { Icon: Award, title: "Award-Winning Service", desc: "Recognized as the UAE's top premium travel company for 5 consecutive years." },
    { Icon: Clock, title: "24/7 Availability", desc: "Round-the-clock support so every moment of your trip is seamlessly handled." },
    { Icon: Headphones, title: "Dedicated Concierge", desc: "Personal travel assistants available throughout your entire journey." },
    { Icon: Globe, title: "Global Network", desc: "Partnerships with 200+ hotels and airlines worldwide for the best rates." },
    { Icon: Star, title: "Luxury Experiences", desc: "Handcrafted itineraries that blend culture, adventure, and pure indulgence." },
];

export default function WhyChooseUs() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section
            ref={ref}
            className="py-24 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg,#0A0D14 0%,#0D1017 100%)" }}
        >
            {/* Decorative radial glow */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{ width: 800, height: 800, background: "radial-gradient(ellipse,rgba(201,151,58,0.06) 0%,transparent 70%)" }}
            />

            <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-14">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <p className="section-label mb-3">Why We're Different</p>
                    <h2 className="section-title">WHY CHOOSE US</h2>
                    <div className="divider-center mt-3" />
                    <p className="section-subtitle text-center mx-auto mt-4">
                        When you travel with ATT Aerosafe, you choose excellence in every detail.
                    </p>
                </motion.div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reasons.map(({ Icon, title, desc }, i) => (
                        <motion.div
                            key={title}
                            className="glass-card p-7 group"
                            initial={{ opacity: 0, y: 40 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            whileHover={{ y: -6, borderColor: "rgba(201,151,58,0.4)" }}
                        >
                            {/* Icon */}
                            <div
                                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                                style={{ background: "linear-gradient(135deg,rgba(201,151,58,0.2),rgba(201,151,58,0.05))", border: "1px solid rgba(201,151,58,0.25)" }}
                            >
                                <Icon size={22} style={{ color: "var(--gold)" }} />
                            </div>
                            <h3
                                style={{ fontFamily: "'Oswald',sans-serif", fontSize: 18, fontWeight: 600, color: "#fff", marginBottom: 8, letterSpacing: "0.04em" }}
                            >
                                {title}
                            </h3>
                            <p className="text-white/50 text-[13px] font-body leading-relaxed">{desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Stats row */}
                <motion.div
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-14"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    {[
                        { value: "12K+", label: "Happy Travelers" },
                        { value: "150+", label: "Tour Packages" },
                        { value: "98%", label: "Satisfaction Rate" },
                        { value: "8+", label: "Years Experience" },
                    ].map(({ value, label }) => (
                        <div key={label} className="text-center">
                            <p className="stat-number">{value}</p>
                            <p
                                style={{ fontFamily: "'Barlow Condensed',sans-serif", fontSize: 12, letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginTop: 4 }}
                            >
                                {label}
                            </p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
