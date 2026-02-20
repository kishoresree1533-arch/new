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
                titleSmall="FLEET"
                titleLarge="LUXURY COMFORT"
                subtitle="UAE Tours • Desert Safari • Fleet • Visa"
                backgroundImage="/assets/fleet1.jpg"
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
