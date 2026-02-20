"use client";
import { useEffect } from "react";

export default function SmoothScroll() {
    useEffect(() => {
        // Only apply if supported
        if (typeof window !== "undefined") {
            const html = document.documentElement;
            html.style.scrollBehavior = "smooth";
        }
    }, []);

    return null;
}
