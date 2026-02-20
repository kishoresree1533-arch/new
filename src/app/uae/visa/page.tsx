import HeroSection from "@/components/hero/HeroSection";
import VisaContent from "@/components/pages/VisaContent";
import CTASection from "@/components/sections/CTASection";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "UAE Visa Services | ATT Aerosafe Travel & Tourism",
    description: "Fast, reliable UAE visa services — tourist visa, transit visa, and long-term residency assistance.",
};

export default function VisaPage() {
    return (
        <>
            <HeroSection
                titleSmall="VISA SERVICES"
                titleLarge="SEAMLESS GLOBAL ACCESS"
                subtitle="Explore our comprehensive range of logistics and visa solutions tailored for the elite traveler."
                backgroundImage="/assets/visa1.jpg"
                searchType="packages"
                city="Dubai"
                weatherTemp={27}
                weatherCondition="Clear"
            />
            <VisaContent />
        </>
    );
}
