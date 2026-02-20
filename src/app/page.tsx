import HeroSection from "@/components/hero/HeroSection";
import Destinations from "@/components/sections/Destinations";
import ExperienceCarousel from "@/components/sections/ExperienceCarousel";
import EmiratesSection from "@/components/sections/EmiratesSection";
import BrandPhilosophy from "@/components/sections/BrandPhilosophy";
import ServicesShowcase from "@/components/sections/ServicesShowcase";
import FleetEfficiency from "@/components/sections/FleetEfficiency";
import Testimonials from "@/components/sections/Testimonials";
import CTASection from "@/components/sections/CTASection";

export default function HomePage() {
    return (
        <main className="relative">
            <HeroSection
                titleSmall="DISCOVER"
                titleLarge="the UAE"
                buttonText="DISCOVER MORE"
                subtitle="Experience the UAE like never before. Luxury tours, desert safaris, and unforgettable journeys await."
                backgroundImage="/assets/uae_luxury_hero.png"
                city="Dubai"
                weatherTemp={27}
                weatherCondition="Sunny"
            />
            <Destinations />
            <ExperienceCarousel />
            <EmiratesSection />
            <BrandPhilosophy />
            <ServicesShowcase />
            <FleetEfficiency />
            <Testimonials />
            <CTASection />
        </main>
    );
}
