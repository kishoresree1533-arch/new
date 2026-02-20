"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Clock, Star, ArrowRight } from "lucide-react";

const tours = [
    {
        id: 1,
        title: "Dubai City Highlights",
        location: "Dubai",
        duration: "Full Day",
        rating: 4.8,
        reviews: 1240,
        price: "AED 350",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
        description: "Explore the Burj Khalifa, Palm Jumeirah, and the historic Al Fahidi district."
    },
    {
        id: 2,
        title: "Abu Dhabi Grand Mosque & Louvre",
        location: "Abu Dhabi",
        duration: "10 Hours",
        rating: 4.9,
        reviews: 850,
        price: "AED 450",
        image: "https://images.unsplash.com/photo-1544085311-11a028465b03?auto=format&fit=crop&w=800&q=80",
        description: "A cultural journey through the capital's most iconic landmarks."
    },
    {
        id: 3,
        title: "Sharjah Cultural Heritage Tour",
        location: "Sharjah",
        duration: "6 Hours",
        rating: 4.7,
        reviews: 420,
        price: "AED 250",
        image: "https://images.unsplash.com/photo-1571988840298-3b5301d5109b?auto=format&fit=crop&w=800&q=80",
        description: "Discover the 'Cultural Capital of the Arab World' with its many museums and souks."
    },
    {
        id: 4,
        title: "Hatta Mountain Adventure",
        location: "Hatta",
        duration: "8 Hours",
        rating: 4.6,
        reviews: 310,
        price: "AED 299",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
        description: "Kayaking, hiking, and heritage village exploration in the Hajar Mountains."
    }
];

export default function ToursContent() {
    return (
        <section className="py-24 bg-night">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {tours.map((tour, index) => (
                        <motion.div
                            key={tour.id}
                            className="glass-card flex flex-col md:flex-row overflow-hidden group"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="relative w-full md:w-2/5 h-64 md:h-auto overflow-hidden">
                                <Image
                                    src={tour.image}
                                    alt={tour.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <span className="text-gold text-[10px] tracking-[0.3em] uppercase mb-1 block">
                                            {tour.location}
                                        </span>
                                        <h3 className="text-2xl font-display text-white tracking-wide">
                                            {tour.title}
                                        </h3>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-gold font-display text-xl">{tour.price}</span>
                                    </div>
                                </div>
                                <p className="text-white/60 text-sm mb-6 flex-1">
                                    {tour.description}
                                </p>
                                <div className="flex items-center gap-6 text-[10px] tracking-widest text-white/40 uppercase mb-6">
                                    <span className="flex items-center gap-2"><Clock size={12} className="text-gold" /> {tour.duration}</span>
                                    <span className="flex items-center gap-2"><Star size={12} className="text-gold" fill="currentColor" /> {tour.rating} ({tour.reviews})</span>
                                </div>
                                <button className="btn-outline-gold py-2 text-[10px] w-fit">
                                    Explore Tour <ArrowRight size={12} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
