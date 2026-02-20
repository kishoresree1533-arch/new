import HeroSection from "@/components/hero/HeroSection";
import UmrahMaster from "@/components/pages/UmrahMaster";
import CTASection from "@/components/sections/CTASection";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Umrah Packages | ATT Aerosafe Travel & Tourism",
    description: "Your Sacred Journey, Our Commitment. Explore our premium Umrah packages with bespoke spiritual journeys.",
};

export default function UmrahPage() {
    return (
        <>
            <HeroSection
                titleSmall={<span className="whitespace-nowrap">YOUR SACRED JOURNEY, OUR COMMITMENT</span>}
                titleLarge="UMRAH SERVICES"
                subtitle="Spiritual journey is not a package. It is a level of service where the soul's peace is the only priority."
                backgroundImage="https://images.unsplash.com/photo-1565031491910-e57fac031c41?auto=format&fit=crop&w=2000&q=90"
                searchType="packages"
                city="Makkah"
                weatherTemp={36}
                weatherCondition="Warm"
            />
            <UmrahMaster />
            <CTASection />
        </>
    );
}
