"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export default function ContactContent() {
    return (
        <section className="py-24 bg-night">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Form */}
                    <motion.div
                        className="glass-card p-10 lg:p-14"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="section-title text-4xl mb-8 leading-none">SEND US A <span className="text-gold">MESSAGE</span></h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">FullName</label>
                                    <input type="text" className="search-input py-4 text-sm" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Email Address</label>
                                    <input type="email" className="search-input py-4 text-sm" placeholder="john@example.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Object / Interested In</label>
                                <select className="search-input py-4 text-sm appearance-none" style={{ background: "rgba(255,255,255,0.05)" }}>
                                    <option className="bg-[#0D1017]">Desert Safari</option>
                                    <option className="bg-[#0D1017]">UAE Tours</option>
                                    <option className="bg-[#0D1017]">Umrah Packages</option>
                                    <option className="bg-[#0D1017]">Luxury Fleet</option>
                                    <option className="bg-[#0D1017]">Visa Service</option>
                                    <option className="bg-[#0D1017]">International</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Message</label>
                                <textarea rows={6} className="search-input py-4 text-sm resize-none" placeholder="Tell us about your travel plans..."></textarea>
                            </div>
                            <motion.button
                                className="btn-gold w-full py-5 flex items-center justify-center gap-3 text-[14px] tracking-[0.2em]"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Send Inquiry <Send size={16} />
                            </motion.button>
                        </form>
                    </motion.div>

                    {/* Contact Info & Map */}
                    <motion.div
                        className="flex flex-col gap-12"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div>
                            <h3 className="text-gold font-display text-2xl uppercase tracking-widest mb-8">Contact Information</h3>
                            <div className="space-y-8">
                                {[
                                    { Icon: MapPin, title: "Our Location", detail: "Office No. 204, Al Reem Tower, Deira, Dubai, UAE" },
                                    { Icon: Phone, title: "Call Us", detail: "+971 4 123 4567 | +971 50 123 4567" },
                                    { Icon: Mail, title: "Email Us", detail: "info@attaerosafe.com | booking@attaerosafe.com" },
                                    { Icon: Clock, title: "Working Hours", detail: "Monday – Saturday: 9:00 AM – 7:00 PM" }
                                ].map(({ Icon, title, detail }) => (
                                    <div key={title} className="flex gap-6">
                                        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gold/10 border border-gold/20 flex-shrink-0">
                                            <Icon className="text-gold" size={20} />
                                        </div>
                                        <div>
                                            <p className="text-white font-display text-lg uppercase tracking-wider mb-1">{title}</p>
                                            <p className="text-white/50 text-sm font-body">{detail}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Google Maps Embed (Placeholder style) */}
                        <div className="flex-1 min-h-[300px] rounded-3xl overflow-hidden grayscale contrast-125 opacity-70 border border-white/5 relative">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115467.6322312676!2d55.2536868!3d25.197197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e508d5945f9!2sDubai!5e0!3m2!1sen!2sae!4v1620000000000!5m2!1sen!2sae"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                loading="lazy"
                            ></iframe>
                            <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
