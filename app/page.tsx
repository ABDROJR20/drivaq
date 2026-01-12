import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import HowItWorks from "@/components/landing/HowItWorks";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

export default function Home() {
    return (
        <main className="min-h-screen bg-white dark:bg-[#0a0a0a] font-sans">
            <Navbar />
            <Hero />
            <Services />
            <HowItWorks />
            <WhyChooseUs />
            <CTA />
            <Footer />
        </main>
    );
}
