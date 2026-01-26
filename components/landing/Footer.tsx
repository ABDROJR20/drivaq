import Image from "next/image";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="relative pt-32 md:pt-48 pb-12 md:pb-32 w-full overflow-hidden bg-[#4b66d1] dark:bg-[#050014] transition-colors duration-300">
            <div className="absolute inset-0 z-0">
                <Image
                    src="/Assets/blue_footer.png"
                    alt="Footer Background"
                    fill
                    className="object-cover object-top dark:opacity-10 transition-opacity duration-300"
                    priority
                />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-8">
                    {/* Left Side - Logo & Copyright */}
                    <div className="flex flex-col items-center md:items-start space-y-4">
                        <div className="relative w-48 h-12">
                            <Image
                                src="/Assets/drivaq_logo_black.png"
                                alt="Drivaq Logo"
                                fill
                                className="object-contain object-left block dark:hidden"
                            />
                            <Image
                                src="/Assets/Drivaq_Logo-White 1.png"
                                alt="Drivaq Logo"
                                fill
                                className="object-contain object-left hidden dark:block"
                            />
                        </div>
                        <p className="text-white text-xs md:text-sm font-light">
                            © 2026 Elite Recovery. All rights reserved.
                        </p>
                    </div>

                    {/* Middle Side - Legal Links */}
                    <div className="flex flex-col items-center md:items-start space-y-2 text-white">
                        <h3 className="text-lg md:text-xl font-bold mb-1">Legal</h3>
                        <Link href="/terms" className="text-base md:text-lg hover:text-white/80 transition-colors">
                            Terms & Conditions
                        </Link>
                        <Link href="/privacy-policy" className="text-base md:text-lg hover:text-white/80 transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/cookie-policy" className="text-base md:text-lg hover:text-white/80 transition-colors">
                            Cookie Policy
                        </Link>
                    </div>

                    {/* Right Side - Contact Info */}
                    <div className="flex flex-col items-center md:items-end space-y-2 text-white">
                        <h3 className="text-lg md:text-xl font-bold mb-1">Contact Us</h3>
                        <a href="tel:+44265532" className="text-base md:text-lg hover:text-white/80 transition-colors">
                            +44-265532
                        </a>
                        <a href="mailto:Info@Drivaq.Co.Uk" className="text-base md:text-lg hover:underline underline-offset-4 decoration-white/50">
                            Info@Drivaq.Co.Uk
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
