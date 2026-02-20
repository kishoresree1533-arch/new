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
                titleSmall="INTERNATIONAL"
                titleLarge="PULSE OF THE GLOBE"
                subtitle="From the ancient footprints of Turkey to the wild frontiers of Georgia — we bridge the gap between imagination and itinerary."
                backgroundImage="/assets/uae_luxury_hero.png"
                searchType="tours"
                city="Global"
                weatherTemp={24}
                weatherCondition="Adventurous"
            />
            <InternationalContent />
            <CTASection />
        </>
    );
}
