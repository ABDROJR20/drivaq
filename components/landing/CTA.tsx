import Image from "next/image";
import Link from "next/link";

const CTA = () => {
    return (
        <section className="py-20 relative overflow-hidden" style={{ background: "radial-gradient(360.36% 280.81% at 49.88% 50%, #110028 42.76%, #3C008E 100%)" }}>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                    NEED RECOVERY HELP RIGHT NOW?
                </h2>
                <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                    Call our team immediately or book online for fastest service
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <Link
                        href="tel:+44265532"
                        className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#5D7DF3] text-white font-bold text-lg hover:bg-[#4b66d1] transition-all shadow-lg"
                    >
                        <Image src="/Assets/phone.png" width={20} height={20} alt="Phone" className="brightness-0 invert" />
                        <div>
                            <span className="block text-xs font-normal opacity-80 text-left">Emergency Call</span>
                            <span>+44-265532</span>
                        </div>
                    </Link>

                    <Link
                        href="/customer/booking"
                        className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-white/20 bg-transparent text-white font-bold text-lg hover:bg-white/10 transition-all shadow-lg"
                    >
                        Book Online
                    </Link>
                </div>

                <p className="mt-6 text-sm text-gray-400">
                    Average response time: 15 minutes | Available 24/7 across the UK
                </p>
            </div>
        </section>
    );
};

export default CTA;
