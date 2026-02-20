"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
    Phone,
    Mail,
    MapPin,
    Instagram,
    Facebook,
    Twitter,
    Youtube,
    ArrowUpRight,
    Globe
} from "lucide-react";
import logo from "@/att.png";

const FOOTER_LINKS = {
    experience: [
        { label: "Tours", href: "/uae/tours" },
        { label: "Safari", href: "/uae/safari" },
        { label: "Dining", href: "#" },
        { label: "About us", href: "/about" },
        { label: "Contact", href: "/contact" },
    ],
    quickLinks: [
        { label: "Home", href: "/" },
        { label: "Packages", href: "/package" },
        { label: "Fleet", href: "/uae/fleet" },
        { label: "Visa", href: "/uae/visa" },
        { label: "Hotels", href: "/uae/hotels" },
    ],
    legal: [
        { label: "Terms of service", href: "#" },
        { label: "Privacy policy", href: "#" },
        { label: "Cookie policy", href: "#" },
    ]
};

const OFFICES = [
    {
        city: "Dubai",
        type: "Headquarters",
        address: "Auto Center Building, Office A102, 22A St\nPort Saeed, Dubai",
        link: "#"
    },
    {
        city: "Chennai",
        type: "Branch Office",
        address: "Plot No. 145-A, Alapakkam Block, VI St\nChennai – 600116",
        link: "#"
    },
    {
        city: "Trivandrum",
        type: "Branch Office",
        address: "TC49/103(2) HASNA, Old Karakkamandapam\nTrivandrum – 695020",
        link: "#"
    }
];

export default function Footer() {
    return (
        <footer className="bg-night pt-24 pb-12 overflow-hidden">
            <div className="max-w-[1600px] mx-auto px-6 lg:px-12">

                {/* ─── TOP SECTION: BRAND & LINKS ─── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">

                    {/* Brand Identity */}
                    <div className="lg:col-span-5">
                        <Link href="/" className="inline-block mb-10 group">
                            <Image
                                src={logo}
                                alt="Aerosafe"
                                width={180}
                                height={60}
                                className="h-auto brightness-0 invert group-hover:scale-105 transition-transform duration-500"
                            />
                        </Link>
                        <p className="text-white font-condensed tracking-[0.4em] text-[11px] uppercase font-bold mb-8">
                            Travel & Tourism L.L.C
                        </p>
                        <p className="text-white/40 text-lg leading-relaxed max-w-md mb-12">
                            Aerosafe Travel & Tourism L.L.C is your trusted partner for seamless travel experiences. From bespoke tours to luxury packages, we craft journeys that redefine comfort and adventure.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-6 group cursor-pointer">
                                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-night transition-all">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <p className="text-white/20 text-[10px] uppercase tracking-widest font-bold mb-1">Phone number</p>
                                    <p className="text-white font-sans text-xl font-bold">+971 55 355 0933</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 group cursor-pointer">
                                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-night transition-all">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-white/20 text-[10px] uppercase tracking-widest font-bold mb-1">Email Address</p>
                                    <p className="text-white font-sans text-xl font-bold">info@aerosafe.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
                        <div>
                            <h4 className="text-white font-bold text-[13px] uppercase tracking-[0.3em] mb-10 flex items-center gap-3">
                                <div className="w-1 h-6 bg-gold rounded-full" /> Experience
                            </h4>
                            <ul className="space-y-6">
                                {FOOTER_LINKS.experience.map(link => (
                                    <li key={link.label}>
                                        <Link href={link.href} className="text-white/40 hover:text-gold transition-colors text-[14px] font-medium tracking-wide flex items-center group">
                                            {link.label} <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity ml-1" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-[13px] uppercase tracking-[0.3em] mb-10 flex items-center gap-3">
                                <div className="w-1 h-6 bg-gold rounded-full" /> Quick links
                            </h4>
                            <ul className="space-y-6">
                                {FOOTER_LINKS.quickLinks.map(link => (
                                    <li key={link.label}>
                                        <Link href={link.href} className="text-white/40 hover:text-gold transition-colors text-[14px] font-medium tracking-wide flex items-center group">
                                            {link.label} <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity ml-1" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="col-span-2 md:col-span-1">
                            <h4 className="text-white font-bold text-[13px] uppercase tracking-[0.3em] mb-10 flex items-center gap-3">
                                <div className="w-1 h-6 bg-gold rounded-full" /> Legal
                            </h4>
                            <ul className="space-y-6">
                                {FOOTER_LINKS.legal.map(link => (
                                    <li key={link.label}>
                                        <Link href={link.href} className="text-white/40 hover:text-gold transition-colors text-[14px] font-medium tracking-wide flex items-center group">
                                            {link.label} <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity ml-1" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* ─── MIDDLE SECTION: OFFICE LOCATIONS ─── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-1 px-1 bg-white/[0.05] rounded-[40px] mb-24 overflow-hidden">
                    {OFFICES.map((office, idx) => (
                        <div
                            key={idx}
                            className="bg-night-800 p-12 hover:bg-white/[0.02] transition-colors group cursor-pointer"
                        >
                            <div className="flex justify-between items-start mb-8">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-night transition-all">
                                    <MapPin size={18} />
                                </div>
                                <span className="text-white/10 text-[10px] font-bold uppercase tracking-[0.3em]">
                                    {office.type}
                                </span>
                            </div>
                            <h5 className="text-white font-sans text-2xl font-bold mb-4">{office.city} Office</h5>
                            <p className="text-white/40 text-sm leading-relaxed whitespace-pre-line mb-8">
                                {office.address}
                            </p>
                            <Link href={office.link} className="flex items-center gap-2 text-gold font-bold text-[11px] uppercase tracking-widest group-hover:gap-4 transition-all">
                                Get Directions <ArrowUpRight size={14} />
                            </Link>
                        </div>
                    ))}
                </div>

                {/* ─── BOTTOM SECTION: RECOGNITION & COPYRIGHT ─── */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="flex gap-12 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                        {/* Partner Logos placeholders */}
                        <div className="h-8 w-24 bg-white/10 rounded flex items-center justify-center text-[8px] text-white">FIRST DREAM DESTINATIONS</div>
                        <div className="h-8 w-24 bg-white/10 rounded flex items-center justify-center text-[8px] text-white">GLOBAL NETWORK</div>
                    </div>

                    <div className="flex flex-col md:items-end">
                        <div className="flex gap-8 mb-4">
                            <Link href="#" className="text-white/20 hover:text-white transition-colors"><Instagram size={20} /></Link>
                            <Link href="#" className="text-white/20 hover:text-white transition-colors"><Facebook size={20} /></Link>
                            <Link href="#" className="text-white/20 hover:text-white transition-colors"><Twitter size={20} /></Link>
                            <Link href="#" className="text-white/20 hover:text-white transition-colors"><Youtube size={20} /></Link>
                        </div>
                        <p className="text-white/20 text-[11px] font-medium tracking-[0.1em]">
                            © 2026 Aerosafe Travel & Tourism L.L.C. All rights reserved.
                        </p>
                    </div>
                </div>

            </div>
        </footer>
    );
}
