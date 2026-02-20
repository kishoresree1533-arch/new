"use client";
import DesertSafariSection from "../sections/DesertSafari";
import CTASection from "../sections/CTASection";

export default function SafariContent() {
    return (
        <>
            <div className="py-12 bg-night">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
                    <p className="text-white/60 max-w-2xl text-lg mb-12">
                        Experience the essence of Arabia with our expertly curated desert safari adventures. From the adrenaline of dune bashing to the tranquility of a star-lit desert camp, we offer the most authentic and luxurious safari experiences in the UAE.
                    </p>
                </div>
            </div>
            <DesertSafariSection />
            <CTASection />
        </>
    );
}
