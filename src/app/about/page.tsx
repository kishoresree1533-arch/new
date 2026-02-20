import HeroSection from "@/components/hero/HeroSection";
import { Metadata } from "next";
import Image from "next/image";
import { motion } from "framer-motion";
import AboutContent from "@/components/pages/AboutContent";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
    title: "About Us | ATT Aerosafe Travel & Tourism",
    description: "Learn about ATT Aerosafe — the UAE's leading premium travel and tourism company.",
};

export default function AboutPage() {
    return (
        <>
            <HeroSection
                titleSmall="OUR STORY"
                titleLarge="ABOUT US"
                subtitle="A legacy of extraordinary travel since 2016. Born in Dubai, crafted for the world."
                backgroundImage="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=2000&q=90"
                searchType="tours"
                city="Dubai"
                weatherTemp={29}
                weatherCondition="Sunny"
            />
            <AboutContent />
            <CTASection />
        </>
    );
}
