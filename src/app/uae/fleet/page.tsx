import HeroSection from "@/components/hero/HeroSection";
import FleetContent from "@/components/pages/FleetContent";
import CTASection from "@/components/sections/CTASection";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Luxury Fleet | ATT Aerosafe Travel & Tourism",
    description: "Hire the UAE's finest luxury vehicles — Rolls-Royce, Bentley, Mercedes, and more. Travel in ultimate style.",
};

export default function FleetPage() {
    return (
        <>
            <HeroSection
                titleSmall="TRAVEL IN"
                titleLarge="LUXURY FLEET"
                subtitle="Command the roads of the UAE in our exclusive collection of ultra-luxury vehicles."
                backgroundImage="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=2000&q=90"
                searchType="tours"
                city="Dubai"
                weatherTemp={27}
                weatherCondition="Clear"
            />
            <FleetContent />
            <CTASection />
        </>
    );
}
