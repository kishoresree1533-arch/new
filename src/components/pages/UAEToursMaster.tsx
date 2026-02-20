"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    MapPin,
    Star,
    ArrowUpRight,
    Compass,
    Building2,
    Palette,
    Tent,
    History,
    Palmtree,
    ArrowRight,
    ShoppingBag,
    Waves,
    Mountain,
    Plane,
    CheckCircle2,
    Calendar,
    Clock,
    Tag
} from "lucide-react";

// --- DATA TYPES ---
interface Destination {
    id: string;
    name: string;
    category: string;
    rating: number;
    image: string;
}

interface Package {
    id: string;
    name: string;
    price: string;
    rating: number;
    duration: string;
    location: string;
    tagline: string;
    image: string;
    isFeatured?: boolean;
}

// --- CONSTANTS ---
const EMIRATES = [
    { id: "dubai", name: "Dubai", label: "Tourism & Luxury Capital", icon: <Building2 size={18} /> },
    { id: "abu-dhabi", name: "Abu Dhabi", label: "Capital Emirate", icon: <History size={18} /> },
    { id: "sharjah", name: "Sharjah", label: "Cultural Capital", icon: <Palette size={18} /> },
    { id: "ajman", name: "Ajman", label: "Smallest Emirate", icon: <Waves size={18} /> },
    { id: "uaq", name: "Umm Al Quwain", label: "Nature & Quiet Life", icon: <Tent size={18} /> },
    { id: "rak", name: "Ras Al Khaimah", label: "Mountains & Adventure", icon: <Mountain size={18} /> },
    { id: "fujairah", name: "Fujairah", label: "East Coast Emirate", icon: <Waves size={18} /> },
];

const DEST_IMGS = {
    mosque: "https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=600",
    palace: "https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?q=80&w=600",
    museum: "https://images.unsplash.com/photo-1647427060118-4911c9821b82?q=80&w=600",
    beach: "https://images.unsplash.com/photo-1512415170343-7d7d003a5506?q=80&w=600",
    desert: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?q=80&w=600",
    parks: "https://images.unsplash.com/photo-1571401835393-8c5f35328320?q=80&w=600",
    luxury: "https://images.unsplash.com/photo-1518684079-3c830dffe094?q=80&w=600",
    city: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=600",
    art: "https://images.unsplash.com/photo-1554188248-986adbb73be4?q=80&w=600",
    mall: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=600",
};

const DESTINATIONS: Record<string, Destination[]> = {
    "abu-dhabi": [
        { id: "ad1", name: "Sheikh Zayed Grand Mosque", category: "Religious", rating: 4.8, image: DEST_IMGS.mosque },
        { id: "ad2", name: "Mary Mother of Jesus Mosque", category: "Religious", rating: 4.8, image: DEST_IMGS.mosque },
        { id: "ad3", name: "Al Aziz Mosque", category: "Religious", rating: 4.8, image: DEST_IMGS.mosque },
        { id: "ad4", name: "Bani Hashim Mosque", category: "Religious", rating: 4.8, image: DEST_IMGS.mosque },
        { id: "ad5", name: "Qasr Al Watan", category: "Landmark", rating: 4.8, image: DEST_IMGS.palace },
        { id: "ad6", name: "Emirates Palace", category: "Landmark", rating: 4.8, image: DEST_IMGS.luxury },
        { id: "ad7", name: "Al Hosn Palace", category: "History", rating: 4.8, image: DEST_IMGS.palace },
        { id: "ad8", name: "Presidential Palace Area", category: "Landmark", rating: 4.8, image: DEST_IMGS.city },
        { id: "ad9", name: "Louvre Abu Dhabi", category: "Museum", rating: 4.8, image: DEST_IMGS.museum },
        { id: "ad10", name: "Manarat Al Saadiyat", category: "Culture", rating: 4.8, image: DEST_IMGS.art },
        { id: "ad11", name: "Cultural Foundation", category: "Culture", rating: 4.8, image: DEST_IMGS.museum },
        { id: "ad12", name: "Warehouse421", category: "Art", rating: 4.8, image: DEST_IMGS.art },
        { id: "ad13", name: "Saadiyat Island", category: "Island", rating: 4.8, image: DEST_IMGS.beach },
        { id: "ad14", name: "Yas Island", category: "Island", rating: 4.8, image: DEST_IMGS.parks },
        { id: "ad15", name: "Al Reem Island", category: "Island", rating: 4.8, image: DEST_IMGS.city },
        { id: "ad16", name: "Hudayriyat Island", category: "Island", rating: 4.8, image: DEST_IMGS.beach },
        { id: "ad17", name: "Corniche Beach", category: "Beach", rating: 4.8, image: DEST_IMGS.beach },
        { id: "ad18", name: "Saadiyat Public Beach", category: "Beach", rating: 4.8, image: DEST_IMGS.beach },
        { id: "ad19", name: "Ferrari World", category: "Theme Park", rating: 4.8, image: DEST_IMGS.parks },
        { id: "ad20", name: "Warner Bros World", category: "Theme Park", rating: 4.8, image: DEST_IMGS.parks },
        { id: "ad21", name: "Yas Waterworld", category: "Theme Park", rating: 4.8, image: DEST_IMGS.parks },
        { id: "ad22", name: "Yas Marina Circuit", category: "Adventure", rating: 4.8, image: DEST_IMGS.parks },
        { id: "ad23", name: "Liwa Oasis", category: "Nature", rating: 4.8, image: DEST_IMGS.desert },
        { id: "ad24", name: "Empty Quarter (Rub’ al Khali)", category: "Desert", rating: 4.8, image: DEST_IMGS.desert },
        { id: "ad25", name: "Al Wathba Fossil Dunes", category: "Nature", rating: 4.8, image: DEST_IMGS.desert },
        { id: "ad26", name: "Al Wathba Wetland Reserve", category: "Nature", rating: 4.8, image: DEST_IMGS.desert },
        { id: "ad27", name: "Yas Mall", category: "Shopping", rating: 4.8, image: DEST_IMGS.mall },
        { id: "ad28", name: "Marina Mall", category: "Shopping", rating: 4.8, image: DEST_IMGS.mall },
        { id: "ad29", name: "Abu Dhabi Mall", category: "Shopping", rating: 4.8, image: DEST_IMGS.mall },
        { id: "ad30", name: "Galleria Mall", category: "Shopping", rating: 4.8, image: DEST_IMGS.mall },
    ],
    "dubai": [
        { id: "d1", name: "Burj Khalifa", category: "Iconic", rating: 4.9, image: DEST_IMGS.city },
        { id: "d2", name: "Burj Al Arab", category: "Iconic", rating: 4.9, image: DEST_IMGS.luxury },
        { id: "d3", name: "Museum of the Future", category: "Iconic", rating: 4.9, image: DEST_IMGS.museum },
        { id: "d4", name: "Dubai Frame", category: "Iconic", rating: 4.9, image: DEST_IMGS.city },
        { id: "d5", name: "Al Fahidi Historical District", category: "Heritage", rating: 4.9, image: DEST_IMGS.palace },
        { id: "d6", name: "Al Seef", category: "Heritage", rating: 4.9, image: DEST_IMGS.palace },
        { id: "d7", name: "Shindagha Museum", category: "Museum", rating: 4.9, image: DEST_IMGS.museum },
        { id: "d8", name: "Etihad Museum", category: "Museum", rating: 4.9, image: DEST_IMGS.museum },
        { id: "d9", name: "Dubai Creek", category: "Heritage", rating: 4.9, image: DEST_IMGS.city },
        { id: "d10", name: "Jumeirah Mosque", category: "Religious", rating: 4.9, image: DEST_IMGS.mosque },
        { id: "d11", name: "Al Farooq Mosque", category: "Religious", rating: 4.9, image: DEST_IMGS.mosque },
        { id: "d12", name: "Iranian Mosque", category: "Religious", rating: 4.9, image: DEST_IMGS.mosque },
        { id: "d13", name: "JBR Beach", category: "Beach", rating: 4.9, image: DEST_IMGS.beach },
        { id: "d14", name: "Kite Beach", category: "Beach", rating: 4.9, image: DEST_IMGS.beach },
        { id: "d15", name: "La Mer", category: "Lifestyle", rating: 4.9, image: DEST_IMGS.beach },
        { id: "d16", name: "Palm Jumeirah", category: "Island", rating: 4.9, image: DEST_IMGS.luxury },
        { id: "d17", name: "Bluewaters Island", category: "Island", rating: 4.9, image: DEST_IMGS.city },
        { id: "d18", name: "IMG Worlds of Adventure", category: "Theme Park", rating: 4.9, image: DEST_IMGS.parks },
        { id: "d19", name: "Motiongate", category: "Theme Park", rating: 4.9, image: DEST_IMGS.parks },
        { id: "d20", name: "Bollywood Parks", category: "Theme Park", rating: 4.9, image: DEST_IMGS.parks },
        { id: "d21", name: "Aquaventure", category: "Waterpark", rating: 4.9, image: DEST_IMGS.parks },
        { id: "d22", name: "Wild Wadi", category: "Waterpark", rating: 4.9, image: DEST_IMGS.parks },
        { id: "d23", name: "Dubai Mall", category: "Shopping", rating: 4.9, image: DEST_IMGS.mall },
        { id: "d24", name: "Mall of the Emirates", category: "Shopping", rating: 4.9, image: DEST_IMGS.mall },
        { id: "d25", name: "City Walk", category: "Shopping", rating: 4.9, image: DEST_IMGS.city },
        { id: "d26", name: "Gold Souk", category: "Souk", rating: 4.9, image: DEST_IMGS.palace },
        { id: "d27", name: "Spice Souk", category: "Souk", rating: 4.9, image: DEST_IMGS.palace },
        { id: "d28", name: "Textile Souk", category: "Souk", rating: 4.9, image: DEST_IMGS.palace },
        { id: "d29", name: "Al Qudra Lakes", category: "Nature", rating: 4.9, image: DEST_IMGS.desert },
        { id: "d30", name: "Love Lake", category: "Nature", rating: 4.9, image: DEST_IMGS.desert },
        { id: "d31", name: "Lahbab Desert", category: "Desert", rating: 4.9, image: DEST_IMGS.desert },
        { id: "d32", name: "Dubai Desert Conservation Reserve", category: "Nature", rating: 4.9, image: DEST_IMGS.desert },
        { id: "d33", name: "Dubai Marina", category: "Lifestyle", rating: 4.9, image: DEST_IMGS.city },
        { id: "d34", name: "Ain Dubai", category: "Landmark", rating: 4.9, image: DEST_IMGS.city },
        { id: "d35", name: "Sky Views", category: "Adventure", rating: 4.9, image: DEST_IMGS.parks },
        { id: "d36", name: "Global Village", category: "Entertainment", rating: 4.9, image: DEST_IMGS.parks },
        { id: "d37", name: "Miracle Garden", category: "Nature", rating: 4.9, image: DEST_IMGS.parks },
    ],
    "sharjah": [
        { id: "s1", name: "Museum of Islamic Civilization", category: "Museum", rating: 4.7, image: DEST_IMGS.museum },
        { id: "s2", name: "Sharjah Art Museum", category: "Art", rating: 4.7, image: DEST_IMGS.art },
        { id: "s3", name: "Science Museum", category: "Museum", rating: 4.7, image: DEST_IMGS.museum },
        { id: "s4", name: "Natural History Museum", category: "Museum", rating: 4.7, image: DEST_IMGS.museum },
        { id: "s5", name: "Maritime Museum", category: "Museum", rating: 4.7, image: DEST_IMGS.museum },
        { id: "s6", name: "Al Noor Mosque", category: "Religious", rating: 4.7, image: DEST_IMGS.mosque },
        { id: "s7", name: "King Faisal Mosque", category: "Religious", rating: 4.7, image: DEST_IMGS.mosque },
        { id: "s8", name: "Sharjah Grand Mosque", category: "Religious", rating: 4.7, image: DEST_IMGS.mosque },
        { id: "s9", name: "Heart of Sharjah", category: "Heritage", rating: 4.7, image: DEST_IMGS.palace },
        { id: "s10", name: "Heritage Village", category: "Heritage", rating: 4.7, image: DEST_IMGS.palace },
        { id: "s11", name: "Al Hisn Fort", category: "History", rating: 4.7, image: DEST_IMGS.palace },
        { id: "s12", name: "Al Qasba", category: "Leisure", rating: 4.7, image: DEST_IMGS.city },
        { id: "s13", name: "Al Majaz Waterfront", category: "Leisure", rating: 4.7, image: DEST_IMGS.city },
        { id: "s14", name: "Khalid Lagoon", category: "Leisure", rating: 4.7, image: DEST_IMGS.city },
        { id: "s15", name: "Al Noor Island", category: "Nature", rating: 4.7, image: DEST_IMGS.beach },
        { id: "s16", name: "Wasit Wetland Centre", category: "Nature", rating: 4.7, image: DEST_IMGS.beach },
    ],
    "ajman": [
        { id: "aj1", name: "Ajman Museum", category: "Museum", rating: 4.5, image: DEST_IMGS.museum },
        { id: "aj2", name: "Ajman Fort", category: "History", rating: 4.5, image: DEST_IMGS.palace },
        { id: "aj3", name: "Ajman Beach", category: "Beach", rating: 4.5, image: DEST_IMGS.beach },
        { id: "aj4", name: "Ajman Corniche", category: "Leisure", rating: 4.5, image: DEST_IMGS.city },
        { id: "aj5", name: "Ajman Dhow Yard", category: "Culture", rating: 4.5, image: DEST_IMGS.palace },
        { id: "aj6", name: "City Centre Ajman", category: "Shopping", rating: 4.5, image: DEST_IMGS.mall },
        { id: "aj7", name: "Ajman Marina", category: "Lifestyle", rating: 4.5, image: DEST_IMGS.city },
    ],
    "uaq": [
        { id: "u1", name: "Mangrove Forests", category: "Nature", rating: 4.4, image: DEST_IMGS.beach },
        { id: "u2", name: "UAQ Beach", category: "Beach", rating: 4.4, image: DEST_IMGS.beach },
        { id: "u3", name: "Islands around UAQ", category: "Nature", rating: 4.4, image: DEST_IMGS.beach },
        { id: "u4", name: "UAQ Fort", category: "History", rating: 4.4, image: DEST_IMGS.palace },
        { id: "u5", name: "UAQ Museum", category: "Museum", rating: 4.4, image: DEST_IMGS.museum },
        { id: "u6", name: "Dreamland Aqua Park", category: "Waterpark", rating: 4.4, image: DEST_IMGS.parks },
        { id: "u7", name: "Fishing Harbor", category: "Marine", rating: 4.4, image: DEST_IMGS.beach },
    ],
    "rak": [
        { id: "r1", name: "Jebel Jais", category: "Adventure", rating: 4.8, image: "https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=600" },
        { id: "r2", name: "Jais Sky Tour", category: "Adventure", rating: 4.8, image: DEST_IMGS.parks },
        { id: "r3", name: "Jais Zipline", category: "Adventure", rating: 4.8, image: DEST_IMGS.parks },
        { id: "r4", name: "Wadi Shawka", category: "Nature", rating: 4.8, image: DEST_IMGS.desert },
        { id: "r5", name: "Dhayah Fort", category: "History", rating: 4.8, image: DEST_IMGS.palace },
        { id: "r6", name: "Al Jazirah Al Hamra", category: "History", rating: 4.8, image: DEST_IMGS.palace },
        { id: "r7", name: "National Museum of RAK", category: "Museum", rating: 4.8, image: DEST_IMGS.museum },
        { id: "r8", name: "Al Marjan Island", category: "Luxury", rating: 4.8, image: DEST_IMGS.luxury },
        { id: "r9", name: "Mina Al Arab", category: "Leisure", rating: 4.8, image: DEST_IMGS.city },
        { id: "r10", name: "Khatt Springs", category: "Nature", rating: 4.8, image: DEST_IMGS.desert },
        { id: "r11", name: "Bassata Desert Village", category: "Desert", rating: 4.8, image: DEST_IMGS.desert },
    ],
    "fujairah": [
        { id: "f1", name: "Fujairah Fort", category: "History", rating: 4.6, image: DEST_IMGS.palace },
        { id: "f2", name: "Fujairah Museum", category: "Museum", rating: 4.6, image: DEST_IMGS.museum },
        { id: "f3", name: "Al Bidyah Mosque", category: "History", rating: 4.6, image: DEST_IMGS.mosque },
        { id: "f4", name: "Fujairah Beach", category: "Beach", rating: 4.6, image: DEST_IMGS.beach },
        { id: "f5", name: "Al Aqah Beach", category: "Beach", rating: 4.6, image: DEST_IMGS.beach },
        { id: "f6", name: "Snoopy Island", category: "Marine", rating: 4.6, image: DEST_IMGS.beach },
        { id: "f7", name: "Hajar Mountains", category: "Nature", rating: 4.6, image: DEST_IMGS.desert },
        { id: "f8", name: "Wadi Wurayah National Park", category: "Nature", rating: 4.6, image: DEST_IMGS.desert },
        { id: "f9", name: "Scuba Diving Sites", category: "Adventure", rating: 4.6, image: DEST_IMGS.parks },
        { id: "f10", name: "Snorkeling Zones", category: "Adventure", rating: 4.6, image: DEST_IMGS.parks },
    ],
};

const PACKAGES: Package[] = [
    {
        id: "p1",
        name: "Dubai Essential",
        price: "AED 1,499",
        rating: 4.8,
        duration: "3D/4N",
        location: "UAE",
        tagline: "Explore the extraordinary core of Dubai.",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800",
    },
    {
        id: "p2",
        name: "Dubai Grand",
        price: "AED 2,850",
        rating: 4.9,
        duration: "5D/4N",
        location: "UAE",
        tagline: "The complete luxury experience of the future city.",
        image: "https://images.unsplash.com/photo-1518684079-3c830dffe094?q=80&w=800",
        isFeatured: true
    },
    {
        id: "p3",
        name: "Emirates Duo",
        price: "AED 3,200",
        rating: 4.7,
        duration: "6D/5N",
        location: "Dubai + Abu Dhabi",
        tagline: "Two cities, one legendary journey across the UAE.",
        image: "https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=800",
    },
    {
        id: "p4",
        name: "Family Fun",
        price: "AED 4,500",
        rating: 5.0,
        duration: "6D/5N",
        location: "UAE",
        tagline: "Adventure and excitement for the whole family.",
        image: "https://images.unsplash.com/photo-1571401835393-8c5f35328320?q=80&w=800",
    },
];

export default function UAEToursMaster() {
    const [activeEmirate, setActiveEmirate] = useState(EMIRATES[0].id); // Default to Dubai
    const [searchQuery, setSearchQuery] = useState("");

    const filteredDestinations = useMemo(() => {
        const list = DESTINATIONS[activeEmirate] || [];
        if (!searchQuery) return list;
        return list.filter(dest =>
            dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            dest.category.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [activeEmirate, searchQuery]);

    const activeEmirateData = useMemo(() =>
        EMIRATES.find(e => e.id === activeEmirate),
        [activeEmirate]);

    return (
        <section className="bg-white min-h-screen text-night selection:bg-gold/30 scroll-smooth">

            {/* ─── 1. SIGHTSEEING & TRADITIONS OVERVIEW (Light Theme) ─── */}
            <div className="max-w-[1700px] mx-auto px-6 lg:px-24 py-32 bg-white relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-10"
                    >
                        <div className="space-y-4">
                            <span className="text-gold font-condensed tracking-[0.5em] text-[12px] uppercase font-black block">Sightseeing & Traditions</span>
                            <h2 className="text-6xl md:text-8xl font-black uppercase leading-[0.85] tracking-tighter text-night">
                                Iconic <br /> Metropolis <br />
                                <span className="text-night/10 italic">Dubai City.</span>
                            </h2>
                        </div>
                        <p className="text-night/40 text-xl font-light max-w-lg leading-relaxed italic">
                            Experience the fusion of futuristic ambition and ancient heritage. From the world&apos;s tallest towers to the soul-stirring golden souqs.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-10">
                            {[
                                { t: "6 Signature Landmarks", s: "Burj Al Arab, Palm Jumeirah, Al Seef..." },
                                { t: "The Royal Capital", s: "Grand Mosque, Emirates Palace, Yas Island..." }
                            ].map((item, i) => (
                                <div key={i} className="border-l-4 border-gold pl-6 py-2">
                                    <h4 className="font-black text-xs uppercase tracking-widest text-night mb-2">{item.t}</h4>
                                    <p className="text-night/40 text-[11px] font-bold uppercase tracking-tight leading-relaxed">{item.s}</p>
                                </div>
                            ))}
                        </div>
                        <button className="flex items-center gap-4 bg-night text-white px-12 py-6 rounded-2xl font-black text-[10px] tracking-[0.4em] uppercase hover:bg-gold hover:text-night transition-all group">
                            Explore All Emirates <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                        </button>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-6 relative">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="aspect-[3/4] rounded-[50px] overflow-hidden shadow-2xl relative translate-y-12"
                        >
                            <Image src="https://images.unsplash.com/photo-1546412414-8035e1776c9a?q=80&w=1000" alt="Dubai" fill className="object-cover" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: -30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="aspect-[3/4] rounded-[50px] overflow-hidden shadow-2xl relative -translate-y-12"
                        >
                            <Image src="https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=1000" alt="Abu Dhabi" fill className="object-cover" />
                        </motion.div>
                        {/* Decorative background text */}
                        <div className="absolute -z-10 -bottom-20 -right-20 opacity-[0.03] select-none pointer-events-none">
                            <h3 className="text-[200px] font-black leading-none">EST.2016</h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* ─── 2. THE COMPLETE ATLAS (Destination Hub with Images - Light Theme) ─── */}
            <div className="bg-[#f9f9f9] py-32" id="atlas">
                <div className="max-w-[1700px] mx-auto px-6 lg:px-24">
                    <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-10">
                        <div className="space-y-4">
                            <span className="text-gold font-black text-[10px] tracking-[0.6em] uppercase block">The Complete Guide</span>
                            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none text-night">Explore UAE.</h2>
                        </div>
                        <div className="relative w-full max-w-md group">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-night/20 group-focus-within:text-gold transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder="Search places..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white border border-night/5 h-20 pl-16 pr-8 rounded-[30px] focus:outline-none focus:border-gold/50 transition-all text-sm font-bold placeholder:text-night/10 shadow-sm"
                            />
                        </div>
                    </div>

                    {/* NEW EMIRATES NAVIGATION GRID */}
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-20">
                        {EMIRATES.map((emirate) => (
                            <button
                                key={emirate.id}
                                onClick={() => {
                                    setActiveEmirate(emirate.id);
                                    setSearchQuery("");
                                }}
                                className={`flex flex-col items-center gap-4 p-8 rounded-[40px] transition-all duration-500 border ${activeEmirate === emirate.id
                                    ? "bg-white border-gold/40 shadow-xl scale-105"
                                    : "bg-white/50 border-transparent hover:bg-white hover:border-night/10"
                                    }`}
                            >
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${activeEmirate === emirate.id ? "bg-gold text-night" : "bg-night/5 text-night/20"
                                    }`}>
                                    {emirate.icon}
                                </div>
                                <div className="text-center font-black">
                                    <h4 className={`text-[11px] uppercase tracking-widest transition-colors ${activeEmirate === emirate.id ? "text-night" : "text-night/30"
                                        }`}>{emirate.name}</h4>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* DESTINATION CARDS GRID WITH IMAGES */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        <AnimatePresence mode="popLayout">
                            {filteredDestinations.map((dest, i) => (
                                <motion.div
                                    key={dest.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4, delay: i * 0.05 }}
                                    className="group relative bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 border border-night/[0.03] cursor-pointer"
                                >
                                    <div className="relative aspect-[3/4] w-full overflow-hidden">
                                        <Image src={dest.image} alt={dest.name} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                                        <div className="absolute top-6 left-6 flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30">
                                            <Tag size={10} className="text-white" />
                                            <span className="text-white text-[9px] font-black uppercase tracking-widest">{dest.category}</span>
                                        </div>
                                        <div className="absolute bottom-6 left-6 right-6">
                                            <div className="flex items-center gap-1.5 mb-2">
                                                <Star size={12} className="text-gold fill-gold" />
                                                <span className="text-white font-black text-xs">{dest.rating}</span>
                                            </div>
                                            <h4 className="text-white text-xl font-bold uppercase tracking-tight leading-none group-hover:text-gold transition-colors">{dest.name}</h4>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* ─── 3. REGIONAL NARRATIVE (Northern Emirates - Dark Theme for contrast) ─── */}
            <div className="bg-night py-32 text-white relative overflow-hidden">
                <div className="max-w-[1700px] mx-auto px-6 lg:px-24">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                        <div className="space-y-16">
                            <div className="space-y-4">
                                <span className="text-gold font-black text-[10px] tracking-[0.5em] uppercase">Regional Discovery</span>
                                <h2 className="text-5xl md:text-8xl font-black uppercase leading-none tracking-tighter">
                                    The <br /> Northern <br />
                                    <span className="text-white/20">Emirates.</span>
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 gap-12">
                                {[
                                    { t: "Sharjah", s: "Cultural Capital", d: "A world of museums and meticulously preserved heritage sites." },
                                    { t: "Ras Al Khaimah", s: "Adventure Hub", d: "From Jebel Jais flight to mountain trekking and desert escapes." },
                                    { t: "Ajman", s: "Coastal Charm", d: "Authentic Bedouin roots and soul-soothing beaches." }
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ x: 10 }}
                                        className="flex gap-8 group cursor-pointer"
                                    >
                                        <span className="text-gold font-black text-4xl opacity-20 group-hover:opacity-100 transition-opacity">0{i + 1}</span>
                                        <div className="space-y-2">
                                            <h4 className="text-3xl font-black uppercase tracking-tight group-hover:text-gold transition-colors">{item.t}</h4>
                                            <p className="text-white/40 text-sm font-medium italic">{item.d}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                            <div className="space-y-8 pt-20">
                                <div className="aspect-[3/4] rounded-[50px] overflow-hidden relative shadow-2xl border border-white/10 group">
                                    <Image src="https://images.unsplash.com/photo-1571988840298-3b5301d5109b?q=80&w=800" alt="RAK" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                    <div className="absolute inset-0 bg-night/20" />
                                </div>
                                <div className="aspect-square rounded-[50px] overflow-hidden relative shadow-2xl border border-white/10 group">
                                    <Image src="https://images.unsplash.com/photo-1528702748617-c64d49f918af?q=80&w=800" alt="Sharjah" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                    <div className="absolute inset-0 bg-night/20" />
                                </div>
                            </div>
                            <div className="space-y-8">
                                <div className="aspect-square rounded-[50px] overflow-hidden relative shadow-2xl border border-white/10 group">
                                    <Image src="https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=800" alt="Ajman" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                    <div className="absolute inset-0 bg-night/20" />
                                </div>
                                <div className="aspect-[3/4] rounded-[50px] overflow-hidden relative shadow-2xl border border-white/10 group">
                                    <Image src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800" alt="Fujairah" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                                    <div className="absolute inset-0 bg-night/20" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ─── 4. SIGNATURE COLLECTION (Dark Theme Prestige) ─── */}
            <div className="bg-[#050505] py-32 text-white relative">
                <div className="max-w-[1700px] mx-auto px-6 lg:px-24">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
                        <div className="space-y-4">
                            <span className="text-gold font-black text-[10px] tracking-[0.6em] uppercase block">Signature Collection</span>
                            <h2 className="text-6xl md:text-8xl font-black uppercase leading-[0.9] tracking-tighter">
                                Iconic <br />
                                <span className="text-white/20">Packages.</span>
                            </h2>
                        </div>
                        <p className="text-white/30 text-[10px] font-black tracking-[0.4em] uppercase text-right max-w-xs leading-relaxed hidden lg:block">
                            Curated travel paths across the Emirates <br /> since 2016.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {PACKAGES.map((pkg, i) => (
                            <motion.div
                                key={pkg.id}
                                whileHover={{ y: -10 }}
                                className={`group bg-white/5 border border-white/10 p-6 rounded-[50px] backdrop-blur-3xl hover:border-gold/30 transition-all duration-700 ${pkg.isFeatured ? 'lg:scale-105 shadow-[0_30px_60px_-15px_rgba(201,151,58,0.2)]' : ''}`}
                            >
                                <div className="relative aspect-[3/4] rounded-[36px] overflow-hidden mb-8">
                                    <Image src={pkg.image} alt={pkg.name} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                                    <div className="absolute top-6 left-6 flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                                        <Calendar size={12} className="text-gold" />
                                        <span className="text-white font-black text-[9px] tracking-widest uppercase">{pkg.duration}</span>
                                    </div>
                                    <div className="absolute bottom-8 left-8 right-8">
                                        <h3 className="text-white font-black text-3xl uppercase tracking-tighter leading-none mb-2">{pkg.name}</h3>
                                        <div className="flex items-center gap-2">
                                            <MapPin size={12} className="text-gold" />
                                            <span className="text-white/40 font-bold text-[10px] uppercase tracking-widest">{pkg.location}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="px-2 space-y-8">
                                    <div className="flex justify-between items-baseline">
                                        <div className="space-y-1">
                                            <p className="text-white/20 text-[9px] font-black uppercase tracking-widest">Starts from</p>
                                            <span className="text-gold font-black text-2xl tracking-tighter">{pkg.price}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 pt-1">
                                            <Star size={12} className="text-gold fill-gold" />
                                            <span className="text-white/40 text-[11px] font-black pt-0.5">{pkg.rating}</span>
                                        </div>
                                    </div>
                                    <button className="w-full bg-white text-night py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] hover:bg-gold hover:text-night transition-all shadow-xl">
                                        Discover More
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Ambient background glows */}
                <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full animate-pulse pointer-events-none" />
                <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-white/5 blur-[120px] rounded-full animate-pulse pointer-events-none" style={{ animationDelay: '2s' }} />
            </div>

            {/* ─── 5. THE COASTAL ESCAPE (Redesigned: Trekker's Highlights - Final Masterpiece) ─── */}
            <div className="bg-[#FAF8F5] py-32 md:py-48 relative overflow-hidden">
                <div className="max-w-[1700px] mx-auto px-6 lg:px-24">
                    <div className="mb-20">
                        <h2 className="text-4xl md:text-6xl font-black text-[#1A1A1A] tracking-tight uppercase">Trekker&apos;s Highlights</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

                        {/* LEFT: Testimonial & Story (4 cols) */}
                        <div className="lg:col-span-4 space-y-12">
                            <div className="flex items-center gap-6">
                                <div className="w-20 h-20 rounded-full overflow-hidden border-[6px] border-white shadow-xl relative flex-shrink-0">
                                    <Image
                                        src="https://i.pravatar.cc/150?u=maria_angelica"
                                        alt="Maria Angelica"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-2xl font-black text-night uppercase tracking-tight">Maria Angelica</h4>
                                    <p className="text-gold font-bold text-xs uppercase tracking-[0.2em]">Manila, Philippines</p>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star key={star} size={18} className="text-gold fill-gold" />
                                    ))}
                                </div>
                                <div className="space-y-6">
                                    <h3 className="text-4xl font-black text-night leading-[1.1] tracking-tighter uppercase">
                                        An Unforgettable <br /> Journey Through <br /> The East Coast.
                                    </h3>
                                    <p className="text-night/60 text-xl leading-relaxed font-light italic border-l-[4px] border-gold/20 pl-8">
                                        &quot;The Hajar mountains meet the crystal waters in a way that feels completely untouched.
                                        I spent hours wandering the shoreline and exploring the hidden mosques.
                                        The rugged beauty is mind-blowing. The suggested itinerary was amazing, and the coordination was impeccable.&quot;
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* CENTER: Main Cinematic Image (5 cols) - Vertical 4:5 ratio as per image */}
                        <div className="lg:col-span-5">
                            <div className="relative w-full aspect-[4/5] md:aspect-[4/5] rounded-[60px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] bg-night/5">
                                <Image
                                    src="https://images.unsplash.com/photo-1549463951-89736569f64c?q=80&w=2000"
                                    alt="East Coast Highlights"
                                    fill
                                    priority
                                    className="object-cover transition-transform duration-1000 hover:scale-110"
                                />
                                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

                                {/* Image Pagination Indicators */}
                                <div className="absolute bottom-12 left-12 flex gap-3">
                                    <div className="w-3 h-3 rounded-full bg-white shadow-lg" />
                                    <div className="w-3 h-3 rounded-full bg-white/30 backdrop-blur-md" />
                                    <div className="w-3 h-3 rounded-full bg-white/30 backdrop-blur-md" />
                                    <div className="w-3 h-3 rounded-full bg-white/30 backdrop-blur-md" />
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Video Thumbnail & Global CTA (3 cols) */}
                        <div className="lg:col-span-3 flex flex-col justify-between h-auto lg:h-full min-h-[500px]">
                            <div className="space-y-8 group cursor-pointer lg:mt-12">
                                <div className="aspect-square relative rounded-[50px] overflow-hidden shadow-2xl bg-night/5 border-4 border-white">
                                    <Image
                                        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200"
                                        alt="Tour Highlight Video"
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-20 h-20 bg-white/95 backdrop-blur-2xl rounded-full flex items-center justify-center text-night pl-2 shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:bg-gold group-hover:text-white">
                                            <div className="w-0 h-0 border-y-[12px] border-y-transparent border-l-[20px] border-l-current" />
                                        </div>
                                    </div>
                                </div>
                                <h4 className="text-night font-black text-xl leading-tight tracking-tight uppercase group-hover:text-gold transition-colors">
                                    Summer 2025: <br /> Gorgeous Yacht Cruise & <br /> Mountain Shorelines
                                </h4>
                            </div>

                            <div className="pt-12">
                                <button className="bg-white border border-night/5 rounded-full px-12 py-6 flex items-center gap-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:shadow-2xl transition-all group w-full justify-between">
                                    <span className="text-night font-black text-[11px] uppercase tracking-[0.2em]">See more highlights</span>
                                    <div className="w-12 h-12 bg-night rounded-full flex items-center justify-center text-white transition-all duration-500 group-hover:bg-gold group-hover:translate-x-2">
                                        <ArrowRight size={18} />
                                    </div>
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </section>
    );
}
