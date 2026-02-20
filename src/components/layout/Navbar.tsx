"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    ChevronDown,
    Twitter, Facebook, Instagram,
    Menu, X, Compass, Map, Plane, Car, FileText
} from "lucide-react";
import logo from "@/att.png";

const NAV_LINKS = [
    { label: "HOME", href: "/" },
    { label: "ABOUT", href: "/about" },
    {
        label: "UAE",
        href: "#",
        dropdown: [
            { label: "UAE TOURS", href: "/uae/tours", icon: <Compass size={14} /> },
            { label: "DESERT SAFARI", href: "/uae/safari", icon: <Map size={14} /> },
            { label: "UMRAH", href: "/uae/umrah", icon: <Plane size={14} /> },
            { label: "FLEET", href: "/uae/fleet", icon: <Car size={14} /> },
            { label: "VISA", href: "/uae/visa", icon: <FileText size={14} /> },
        ]
    },
    { label: "PACKAGE", href: "/package" },
    { label: "INTERNATIONAL", href: "/international" },
    { label: "CONTACT", href: "/contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [uaeOpen, setUaeOpen] = useState(false);
    const pathname = usePathname();
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close dropdown on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setUaeOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? "bg-black/95 backdrop-blur-xl py-2 shadow-2xl border-b border-white/5" : "bg-transparent py-4"
                }`}
        >
            <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
                <div className="flex items-center justify-between">

                    {/* LEFT: Logo */}
                    <Link href="/" className="flex flex-col items-center flex-shrink-0">
                        <Image
                            src={logo}
                            alt="ATT Aerosafe Logo"
                            width={160}
                            height={50}
                            style={{ height: "auto" }}
                            className="h-auto w-[120px] md:w-[150px] brightness-0 invert object-contain"
                            priority
                        />
                    </Link>

                    {/* RIGHT: Navigation Links + Optional stuff */}
                    <div className="flex items-center gap-10">
                        <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-white font-condensed tracking-[0.2em] text-[15px] xl:text-[18px] uppercase font-medium">
                            {NAV_LINKS.map((link) => (
                                link.dropdown ? (
                                    <div
                                        key={link.label}
                                        className="relative group h-full flex items-center"
                                        onMouseEnter={() => setUaeOpen(true)}
                                        onMouseLeave={() => setUaeOpen(false)}
                                        ref={dropdownRef}
                                    >
                                        <button
                                            suppressHydrationWarning
                                            className={`flex items-center gap-1.5 transition-all duration-300 hover:text-gold ${pathname.startsWith("/uae") ? "text-gold" : "text-white/90"
                                                }`}
                                        >
                                            {link.label}
                                            <ChevronDown size={14} className={`transition-transform duration-300 ${uaeOpen ? 'rotate-180' : ''}`} />
                                        </button>

                                        {/* Dropdown Menu */}
                                        <AnimatePresence>
                                            {uaeOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    transition={{ duration: 0.2, ease: "easeOut" }}
                                                    className="absolute top-full right-0 mt-4 w-60 bg-night/95 backdrop-blur-2xl border border-white/10 rounded-xl overflow-hidden shadow-2xl"
                                                >
                                                    {link.dropdown.map((item) => (
                                                        <Link
                                                            key={item.label}
                                                            href={item.href}
                                                            className="flex items-center gap-3 px-6 py-4 hover:bg-gold/10 hover:text-gold transition-all duration-300 text-[12px] tracking-widest text-white/80"
                                                        >
                                                            <span className="text-gold">{item.icon}</span>
                                                            {item.label}
                                                        </Link>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ) : (
                                    <Link
                                        key={link.label}
                                        href={link.href}
                                        className={`hover:text-gold transition-all duration-300 relative group ${pathname === link.href ? "text-gold" : "text-white/90"
                                            }`}
                                    >
                                        {link.label}
                                        <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-gold transition-all duration-300 group-hover:w-full ${pathname === link.href ? "w-full" : ""
                                            }`} />
                                    </Link>
                                )
                            ))}
                        </div>

                        {/* Social / Contact (Optional, merged into right side) */}
                        <div className="hidden xl:flex items-center gap-6 border-l border-white/10 pl-10">
                            <div className="flex flex-col items-end">
                                <span className="text-[9px] text-white/40 tracking-[0.4em] uppercase mb-0.5">Call Us</span>
                                <span className="text-[16px] font-bold tracking-[0.1em] text-white">+971 123 456 7890</span>
                            </div>
                            <div className="flex items-center gap-4 text-white/50">
                                <Facebook size={16} className="hover:text-gold cursor-pointer transition-colors" />
                                <Instagram size={16} className="hover:text-gold cursor-pointer transition-colors" />
                            </div>
                        </div>

                        {/* Mobile Toggle */}
                        <button
                            suppressHydrationWarning
                            className="lg:hidden text-white ml-2"
                            onClick={() => setMobileOpen(!mobileOpen)}
                        >
                            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        className="fixed inset-0 top-[60px] bg-night/98 backdrop-blur-2xl z-[90] lg:hidden flex flex-col p-8 gap-6 overflow-y-auto"
                    >
                        {NAV_LINKS.map((link) => (
                            <div key={link.label} className="border-b border-white/5 pb-4">
                                <Link
                                    href={link.href}
                                    className="text-xl font-condensed tracking-widest text-white/90 hover:text-gold"
                                    onClick={() => !link.dropdown && setMobileOpen(false)}
                                >
                                    {link.label}
                                </Link>
                                {link.dropdown && (
                                    <div className="mt-4 flex flex-col gap-4 pl-4">
                                        {link.dropdown.map((item) => (
                                            <Link
                                                key={item.label}
                                                href={item.href}
                                                className="text-base font-condensed tracking-widest text-white/60 hover:text-gold flex items-center gap-3"
                                                onClick={() => setMobileOpen(false)}
                                            >
                                                <span className="text-gold">{item.icon}</span>
                                                {item.label}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
