import HeroSection from "@/components/hero/HeroSection";
import UmrahContent from "@/components/pages/UmrahContent";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Umrah Packages | ATT Aerosafe Travel & Tourism",
    description: "Premium Umrah packages from the UAE — including flights, hotel accommodation, and guided spiritual tours.",
};

export default function UmrahPage() {
    return (
        <>
            <HeroSection
                titleSmall="SACRED"
                titleLarge="UMRAH"
                subtitle="Embark on a spiritual journey of a lifetime. Our Umrah packages are crafted with devotion and excellence."
                backgroundImage="https://images.unsplash.com/photo-1565031491910-e57fac031c41?auto=format&fit=crop&w=2000&q=90"
                searchType="packages"
                city="Makkah"
                weatherTemp={36}
                weatherCondition="Warm"
            />
            <UmrahContent />
        </>
    );
}
