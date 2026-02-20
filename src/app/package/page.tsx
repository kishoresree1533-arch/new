import HeroSection from "@/components/hero/HeroSection";
import PackageContent from "@/components/pages/PackageContent";
import CTASection from "@/components/sections/CTASection";
import { Metadata } from "next";
import backgroundImage from "@/assets/hot airballon.jpg";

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
                backgroundImage={backgroundImage}
                searchType="packages"
                city="Dubai"
                weatherTemp={27}
                weatherCondition="Clear"
            />
            <PackageContent />
            <CTASection />
        </>
    );
}
