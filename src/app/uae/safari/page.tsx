import HeroSection from "@/components/hero/HeroSection";
import SafariMaster from "@/components/pages/SafariMaster";
import CTASection from "@/components/sections/CTASection";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Desert Safari | ATT Aerosafe Travel & Tourism",
    description: "Experience the authentic Arabian desert with our premium desert safari packages — dune bashing, camel rides, and desert camping.",
};

export default function DesertSafariPage() {
    return (
        <>
            <HeroSection
                titleSmall="THE SOUL OF SANDS"
                titleLarge="DESERT SAFARI"
                subtitle="Experience the raw beauty of the Arabian desert — where high-speed dunes meet the absolute stillness of a starlit night."
                backgroundImage="https://images.unsplash.com/photo-1542401886-65d6c60db27b?auto=format&fit=crop&w=2000&q=90"
                searchType="tours"
                city="Dubai"
                weatherTemp={34}
                weatherCondition="Golden Hour"
            />
            <SafariMaster />
            <CTASection />
        </>
    );
}
