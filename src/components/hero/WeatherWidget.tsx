"use client";
import { motion } from "framer-motion";
import { CloudLightning, MapPin } from "lucide-react";

interface WeatherWidgetProps {
    city?: string;
    temp?: number;
    condition?: string;
}

export default function WeatherWidget({
    city = "DUBAI",
    temp = 27,
    condition = "CLEAR"
}: WeatherWidgetProps) {
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    }).toUpperCase();

    return (
        <motion.div
            className="flex flex-col items-end gap-2 text-white drop-shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
        >
            {/* Top row with icon and temp */}
            <div className="flex items-center gap-4">
                <motion.div
                    animate={{
                        y: [0, -4, 0],
                        opacity: [0.8, 1, 0.8]
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    <CloudLightning size={48} className="text-white/90" strokeWidth={1} />
                </motion.div>
                <div className="flex flex-col items-end">
                    <span className="font-display text-[42px] leading-none font-bold">{temp}°C</span>
                    <span className="font-condensed tracking-[0.2em] text-[13px] uppercase text-white/70">{condition}</span>
                </div>
            </div>

            {/* Bottom row with location and date */}
            <div className="flex flex-col items-end gap-1 mt-2">
                <div className="flex items-center gap-2">
                    <MapPin size={12} className="text-gold" />
                    <span className="font-condensed tracking-[0.2em] text-[11px] uppercase font-bold text-white/90">{city}, UAE</span>
                </div>
                <span className="font-condensed tracking-[0.2em] text-[10px] uppercase text-white/50">{formattedDate}</span>
            </div>
        </motion.div>
    );
}
