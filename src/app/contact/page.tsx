import HeroSection from "@/components/hero/HeroSection";
import ContactContent from "@/components/pages/ContactContent";
import CTASection from "@/components/sections/CTASection";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us | ATT Aerosafe Travel & Tourism",
    description: "Get in touch with ATT Aerosafe — our team is here to help you plan your perfect UAE trip.",
};

export default function ContactPage() {
    return (
        <>
            <HeroSection
                titleSmall="GET IN"
                titleLarge="TOUCH"
                subtitle="We're here to help you craft your next extraordinary journey. Reach out to our travel specialists today."
                backgroundImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=2000&q=90"
                searchType="tours"
                city="Dubai"
                weatherTemp={27}
                weatherCondition="Clear"
            />
            <ContactContent />
            <CTASection />
        </>
    );
}
