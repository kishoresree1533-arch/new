import HeroSection from "@/components/hero/HeroSection";
import PackageContent from "@/components/pages/PackageContent";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Tour Packages | ATT Aerosafe Travel & Tourism",
    description: "Browse our premium UAE tour packages — from budget-friendly day trips to ultra-luxury multi-day experiences.",
};

export default function PackagePage() {
    return (
        <>
            <HeroSection
                titleSmall="PREMIUM"
                titleLarge="PACKAGES"
                subtitle="Handcrafted UAE tour packages for every style — from adventurous desert escapes to luxurious city breaks."
                backgroundImage="https://images.unsplash.com/photo-1570125585534-c85e03aac37a?auto=format&fit=crop&w=2000&q=90"
                searchType="packages"
                city="Dubai"
                weatherTemp={27}
                weatherCondition="Clear"
            />
            <PackageContent />
        </>
    );
}
