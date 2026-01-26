"use client";

import { useState } from "react";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import HowItWorks from "@/components/landing/HowItWorks";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";
import WaitingListModal from "@/components/landing/WaitingListModal";

export default function Home() {
    const [showWaitlist, setShowWaitlist] = useState(false);

    return (
        <main className="min-h-screen bg-[#E6E9FF] dark:bg-[#050014] font-sans transition-colors duration-300">
            <Navbar onOpenWaitlist={() => setShowWaitlist(true)} />
            <Hero onOpenWaitlist={() => setShowWaitlist(true)} />
            <HowItWorks />
            <Services />
            <WhyChooseUs />
            <CTA onOpenWaitlist={() => setShowWaitlist(true)} />
            <Footer />
            <WaitingListModal isOpen={showWaitlist} onClose={() => setShowWaitlist(false)} />
        </main>
    );
}
