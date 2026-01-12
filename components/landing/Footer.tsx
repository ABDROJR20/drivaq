import Image from "next/image";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="text-white pt-20 pb-10 relative overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Image
                    src="/Assets/blue_footer.png"
                    alt="Footer Background"
                    fill
                    className="object-cover"
                    priority
                />
            </div>
            {/* Curve at top? Maybe CSS clip-path if desired. Let's keep it simple or use the 'wave' from the provided images explanation if I had them. */}

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
                    <div className="flex flex-col items-center md:items-start">
                        <div className="relative w-48 h-16 mb-6">
                            <Image
                                src="/Assets/drivaq_logo_black.png"
                                alt="Drivaq Logo"
                                fill
                                className="object-contain object-left"
                            />
                        </div>
                        <p className="text-white/80 text-sm max-w-xs text-center md:text-left">
                            © 2026 Elite Recovery. All rights reserved.
                        </p>
                    </div>

                    <div className="text-center md:text-right space-y-4">
                        <h3 className="text-xl font-bold">Contact Us</h3>
                        <div className="flex flex-col md:items-end gap-2 text-white/90">
                            <a href="tel:+44265532" className="text-2xl font-bold hover:text-white transition-colors">+44-265532</a>
                            <a href="mailto:Info@Drivaq.Co.Uk" className="text-lg hover:underline decoration-white/50 underline-offset-4">Info@Drivaq.Co.Uk</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
