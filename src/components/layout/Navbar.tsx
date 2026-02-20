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

    // Body Scroll Lock
    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden";
            document.body.style.height = "100vh";
        } else {
            document.body.style.overflow = "";
            document.body.style.height = "";
        }
        return () => {
            document.body.style.overflow = "";
            document.body.style.height = "";
        };
    }, [mobileOpen]);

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
            className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${(scrolled || mobileOpen) ? "bg-black backdrop-blur-xl py-4 shadow-2xl border-b border-white/5" : "bg-transparent py-5"
                }`}
        >
            <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
                <div className="flex items-center justify-between">

                    {/* LEFT: Logo */}
                    <Link href="/" className="flex flex-col items-center flex-shrink-0">
                        <Image
                            src={logo}
                            alt="ATT Aerosafe Logo"
                            width={220}
                            height={70}
                            style={{ height: "auto" }}
                            className="h-auto w-[160px] md:w-[220px] brightness-0 invert object-contain"
                            priority
                        />
                    </Link>

                    {/* RIGHT: Navigation Links */}
                    <div className="flex items-center gap-10">
                        <div className="hidden lg:flex items-center gap-8 xl:gap-12 text-white font-black tracking-[0.25em] text-xs xl:text-[13px] uppercase">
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
                                            onClick={() => {
                                                if (pathname.startsWith("/uae")) {
                                                    window.scrollTo({ top: 0, behavior: "smooth" });
                                                }
                                                setUaeOpen(!uaeOpen);
                                            }}
                                            className={`flex items-center gap-2 transition-all duration-300 hover:text-gold ${pathname.startsWith("/uae") ? "text-gold" : "text-white/80"
                                                }`}
                                        >
                                            {link.label}
                                            <ChevronDown size={12} className={`transition-transform duration-300 ${uaeOpen ? 'rotate-180' : ''}`} />
                                            {pathname.startsWith("/uae") && (
                                                <motion.span layoutId="activeNav" className="absolute -bottom-1 left-0 w-full h-[2px] bg-gold" />
                                            )}
                                        </button>

                                        {/* Dropdown Menu */}
                                        <AnimatePresence>
                                            {uaeOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 15, scale: 0.98 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 15, scale: 0.98 }}
                                                    transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                                    className="absolute top-full -right-4 mt-4 w-64 bg-[#0a0a0a]/95 backdrop-blur-3xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-2"
                                                >
                                                    {link.dropdown.map((item) => (
                                                        <Link
                                                            key={item.label}
                                                            href={item.href}
                                                            onClick={() => {
                                                                setUaeOpen(false);
                                                                setMobileOpen(false);
                                                            }}
                                                            className="flex items-center gap-4 px-6 py-4 hover:bg-white/5 hover:text-gold transition-all duration-300 text-[10px] tracking-[0.2em] text-white/60 font-black rounded-xl"
                                                        >
                                                            <span className="text-gold/50">{item.icon}</span>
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
                                        onClick={(e) => {
                                            if (pathname === link.href) {
                                                e.preventDefault();
                                                window.scrollTo({ top: 0, behavior: "smooth" });
                                            }
                                            setMobileOpen(false);
                                        }}
                                        className={`hover:text-gold transition-all duration-300 relative group font-black ${pathname === link.href ? "text-gold" : "text-white/80"
                                            }`}
                                    >
                                        {link.label}
                                        {pathname === link.href ? (
                                            <motion.span layoutId="activeNav" className="absolute -bottom-1 left-0 w-full h-[2px] bg-gold" />
                                        ) : (
                                            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gold transition-all duration-300 group-hover:w-full" />
                                        )}
                                    </Link>
                                )
                            ))}
                        </div>

                        {/* Social / Contact */}
                        <div className="hidden xl:flex items-center gap-8 border-l border-white/10 pl-10">
                            <div className="flex flex-col items-end">
                                <span className="text-[8px] text-white/30 tracking-[0.5em] uppercase font-black">Secure Line</span>
                                <span className="text-[14px] font-black tracking-[0.1em] text-white underline decoration-gold/30 underline-offset-4">+971 55 355 0933</span>
                            </div>
                            <div className="flex items-center gap-5 text-white/40">
                                <Instagram size={18} className="hover:text-gold cursor-pointer transition-all hover:scale-110" />
                                <Facebook size={18} className="hover:text-gold cursor-pointer transition-all hover:scale-110" />
                            </div>
                        </div>

                        {/* Mobile Toggle */}
                        <button
                            suppressHydrationWarning
                            className="lg:hidden w-12 h-12 flex items-center justify-center text-white bg-white/5 rounded-full hover:bg-gold hover:text-night transition-all"
                            onClick={() => setMobileOpen(!mobileOpen)}
                        >
                            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 h-[100dvh] w-screen bg-black z-[200] lg:hidden overflow-y-auto overflow-x-hidden pt-0 selection:bg-gold/30"
                        style={{ overscrollBehaviorY: 'contain' }}
                    >
                        {/* Static Header for Mobile Menu */}
                        <div className="sticky top-0 z-[210] flex items-center justify-between p-6 bg-black/80 backdrop-blur-lg">
                            <Link href="/" onClick={() => setMobileOpen(false)}>
                                <Image
                                    src={logo}
                                    alt="Logo"
                                    width={140}
                                    height={40}
                                    className="brightness-0 invert object-contain"
                                />
                            </Link>
                            <button onClick={() => setMobileOpen(false)} className="text-white p-2 hover:text-gold transition-colors">
                                <X size={32} />
                            </button>
                        </div>

                        <div className="px-8 pb-32 space-y-10 mt-10">
                            {NAV_LINKS.map((link) => (
                                <div key={link.label} className="border-b border-white/10 pb-6">
                                    <Link
                                        href={link.href}
                                        className="text-2xl font-black tracking-widest text-white hover:text-gold transition-colors"
                                        onClick={() => {
                                            if (pathname === link.href) {
                                                window.scrollTo({ top: 0, behavior: "smooth" });
                                            }
                                            if (!link.dropdown) setMobileOpen(false);
                                        }}
                                    >
                                        {link.label}
                                    </Link>
                                    {link.dropdown && (
                                        <div className="mt-6 flex flex-col gap-5 pl-4 border-l border-gold/20">
                                            {link.dropdown.map((item) => (
                                                <Link
                                                    key={item.label}
                                                    href={item.href}
                                                    className="text-lg font-condensed tracking-widest text-white/60 hover:text-gold flex items-center gap-3 transition-colors"
                                                    onClick={() => setMobileOpen(false)}
                                                >
                                                    <span className="text-gold opacity-50">{item.icon}</span>
                                                    {item.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}

                            {/* Mobile Socials */}
                            <div className="mt-8 pt-10 flex flex-col gap-8 border-t border-white/10">
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-white/40 tracking-[0.4em] uppercase mb-2">Official Line</span>
                                    <span className="text-2xl font-bold tracking-[0.1em] text-gold">+971 123 456 7890</span>
                                </div>
                                <div className="flex items-center gap-8 text-white/50">
                                    <Facebook size={24} className="hover:text-gold transition-colors" />
                                    <Instagram size={24} className="hover:text-gold transition-colors" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
