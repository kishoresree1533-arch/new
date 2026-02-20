import HeroSection from "@/components/hero/HeroSection";
import ToursContent from "@/components/pages/ToursContent";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "UAE Tours | ATT Aerosafe Travel & Tourism",
    description: "Discover the best UAE tours with ATT Aerosafe — Dubai, Abu Dhabi, Sharjah, and beyond.",
};

export default function UAEToursPage() {
    return (
        <>
            <HeroSection
                titleSmall="EXPLORE"
                titleLarge="UAE TOURS"
                subtitle="From the glittering towers of Dubai to the serene deserts of Abu Dhabi — discover every corner of the Emirates."
                backgroundImage="https://images.unsplash.com/photo-1503891450247-ee5f8ec46dc3?auto=format&fit=crop&w=2000&q=90"
                searchType="tours"
                city="Dubai"
                weatherTemp={28}
                weatherCondition="Clear"
            />
            <ToursContent />
        </>
    );
}
