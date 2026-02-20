"use client";
import { motion } from "framer-motion";
import { Hotel, Filter, Plane, Car, Star } from "lucide-react";

const icons = [Hotel, Filter, Plane, Car, Star];
const labels = ["Hotels", "Filter", "Flights", "Cars", "Tours"];

export default function SidebarPanel() {
    return (
        <motion.div
            className="sidebar-panel"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
        >
            {icons.map((Icon, i) => (
                <motion.button
                    key={labels[i]}
                    className={`sidebar-icon ${i === 0 ? "active" : ""}`}
                    title={labels[i]}
                    whileHover={{ scale: 1.15, x: 3 }}
                    whileTap={{ scale: 0.92 }}
                >
                    <Icon size={16} />
                </motion.button>
            ))}
        </motion.div>
    );
}
