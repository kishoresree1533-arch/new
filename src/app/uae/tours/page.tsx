import HeroSection from "@/components/hero/HeroSection";
import UAEToursMaster from "@/components/pages/UAEToursMaster";
import CTASection from "@/components/sections/CTASection";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "UAE Tours | ATT Aerosafe Travel & Tourism",
    description: "Discover the best UAE tours with ATT Aerosafe — Dubai, Abu Dhabi, Sharjah, and beyond.",
};

export default function UAEToursPage() {
    return (
        <>
            <HeroSection
                titleSmall="DISCOVER"
                titleLarge="UAE TOURS"
                subtitle="From the glittering towers of Dubai to the serene deserts of Abu Dhabi — discover every corner of the Emirates."
                backgroundImage="https://images.unsplash.com/photo-1546412414-8035e1776c9a?q=80&w=2000&auto=format&fit=crop"
                searchType="tours"
                city="Dubai"
                weatherTemp={28}
                weatherCondition="Clear"
            />
            <UAEToursMaster />
            <CTASection />
        </>
    );
}
