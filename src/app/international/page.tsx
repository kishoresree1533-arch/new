import HeroSection from "@/components/hero/HeroSection";
import InternationalContent from "@/components/pages/InternationalContent";
import CTASection from "@/components/sections/CTASection";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "International Tours | ATT Aerosafe Travel & Tourism",
    description: "Explore the world with ATT Aerosafe — premium international tour packages to Europe, Asia, Americas, and beyond.",
};

export default function InternationalPage() {
    return (
        <>
            <HeroSection
                titleSmall="EXPLORE"
                titleLarge="THE WORLD"
                subtitle="Beyond the UAE — extraordinary international journeys crafted for the discerning traveler."
                backgroundImage="https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=2000&q=90"
                searchType="tours"
                city="Dubai"
                weatherTemp={27}
                weatherCondition="Clear"
            />
            <InternationalContent />
            <CTASection />
        </>
    );
}
