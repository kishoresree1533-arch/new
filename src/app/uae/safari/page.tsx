import HeroSection from "@/components/hero/HeroSection";
import SafariContent from "@/components/pages/SafariContent";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Desert Safari | ATT Aerosafe Travel & Tourism",
    description: "Experience the authentic Arabian desert with our premium desert safari packages — dune bashing, camel rides, and desert camping.",
};

export default function DesertSafariPage() {
    return (
        <>
            <HeroSection
                titleSmall="ARABIAN"
                titleLarge="DESERT SAFARI"
                subtitle="Plunge into the heart of the Arabian desert — golden dunes, camel caravans, and starlit nights await."
                backgroundImage="https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=2000&q=90"
                searchType="tours"
                city="Dubai"
                weatherTemp={32}
                weatherCondition="Hot & Sunny"
            />
            <SafariContent />
        </>
    );
}
