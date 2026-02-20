import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/utils/SmoothScroll";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
    title: "ATT Aerosafe Travel & Tourism | UAE's Premium Travel Experience",
    description:
        "Discover the UAE with ATT Aerosafe — premium desert safaris, UAE city tours, Umrah packages, luxury fleet, and visa services. Your gateway to extraordinary experiences.",
    keywords:
        "UAE tours, Dubai travel, desert safari, Umrah packages, Abu Dhabi tours, luxury travel UAE, visa services",
    openGraph: {
        title: "ATT Aerosafe Travel & Tourism",
        description: "Premium UAE-based tours, safaris, Umrah, fleet & visa services.",
        url: "https://attaerosafe.com",
        siteName: "ATT Aerosafe Travel & Tourism",
        locale: "en_AE",
        type: "website",
    },
};

import LoadingScreen from "@/components/layout/LoadingScreen";

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="antialiased">
                <LoadingScreen />
                <SmoothScroll />
                <Toaster position="top-center" />
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
