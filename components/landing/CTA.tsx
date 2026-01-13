import { Phone } from "lucide-react";
import Link from "next/link";

const CTA = () => {
    return (
        <section
            className="py-16 md:py-24 text-center relative overflow-hidden w-full m-0"
            style={{ background: "radial-gradient(360.36% 280.81% at 49.88% 50%, #110028 42.76%, #3C008E 100%)" }}
        >
            <div className="relative z-10 space-y-10 w-full">
                <div className="px-4">
                    <h2 className="text-xl md:text-3xl lg:text-4xl font-black text-white tracking-widest uppercase whitespace-nowrap">
                        NEED RECOVERY HELP RIGHT NOW?
                    </h2>
                    <p className="mt-4 text-base md:text-xl text-white opacity-80">
                        Call our team immediately or book online for fastest service
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-5 justify-center items-center px-4 w-full">
                    <Link
                        href="tel:+44265532"
                        className="flex items-center justify-center gap-2 w-full max-w-[340px] md:w-[340px] h-[65px] rounded-xl bg-[#5263FF] text-white font-bold text-lg hover:bg-[#4352e6] transition-all shadow-xl"
                    >
                        <Phone className="w-5 h-5 fill-white" />
                        <span>Emergency Call: +44-265532</span>
                    </Link>

                    <Link
                        href="/customer/booking"
                        className="flex items-center justify-center w-full max-w-[340px] md:w-[340px] h-[65px] rounded-xl border-2 border-[#5263FF]/50 bg-[#0B001A] text-white font-bold text-lg hover:bg-white/5 transition-all shadow-xl"
                    >
                        Book Online
                    </Link>
                </div>

                <p className="text-xs md:text-sm text-white opacity-60">
                    Average response time: 15 minutes | Available 24/7 across the UK
                </p>
            </div>
        </section>
    );
};

export default CTA;
