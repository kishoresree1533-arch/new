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
        <main className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
            <div className="snap-start h-screen">
                <HeroSection
                    titleSmall="DISCOVER"
                    titleLarge="DUBAI"
                    subtitle="Experience the UAE like never before. Luxury tours, desert safaris, and unforgettable journeys await."
                    backgroundImage="https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=2000&q=90"
                    searchType="hotels"
                    city="Dubai"
                    weatherTemp={27}
                    weatherCondition="Sunny"
                />
            </div>
            <div className="snap-start"><Destinations /></div>
            <div className="snap-start"><ExperienceCarousel /></div>
            <div className="snap-start"><EmiratesSection /></div>
            <div className="snap-start"><BrandPhilosophy /></div>
            <ServicesShowcase />
            <div className="snap-start"><FleetEfficiency /></div>
            <div className="snap-start"><Testimonials /></div>
            <div className="snap-start"><CTASection /></div>
        </main>
    );
}
