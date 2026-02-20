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
                titleSmall="HASSLE-FREE"
                titleLarge="UAE VISA"
                subtitle="Swift, secure UAE visa assistance — tourist, transit, and long-term visas processed with care."
                backgroundImage="https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?auto=format&fit=crop&w=2000&q=90"
                searchType="packages"
                city="Dubai"
                weatherTemp={27}
                weatherCondition="Clear"
            />
            <VisaContent />
            <CTASection />
        </>
    );
}
