"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const CookieBanner = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check if user has already accepted cookies
        const cookieConsent = localStorage.getItem("cookieConsent");
        if (!cookieConsent) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem("cookieConsent", "true");
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#110028] text-white p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] border-t border-gray-700">
            <div className="container mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm sm:text-base text-gray-300">
                    <p>
                        We use cookies to improve your experience. By using our site, you agree to our{" "}
                        <Link href="/cookie-policy" className="text-[#5868FF] hover:underline">
                            Cookie Policy
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy-policy" className="text-[#5868FF] hover:underline">
                            Privacy Policy
                        </Link>.
                    </p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={handleAccept}
                        className="px-6 py-2 bg-[#5868FF] hover:bg-[#4b59d9] text-white rounded-lg font-semibold transition-colors text-sm whitespace-nowrap"
                    >
                        I Agree
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CookieBanner;
