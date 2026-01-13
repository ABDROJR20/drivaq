import Image from "next/image";
import Link from "next/link";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#110028] dark:bg-[#050014] pt-20 pb-60 transition-colors duration-300">
            {/* Background Effects - Visible in both modes */}
            <div className="absolute inset-0 z-0 block">
                <Image
                    src="/Assets/Background.png"
                    alt="Background Pattern"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#13022D]/20 to-[#3C008E]/55"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <div className="text-left space-y-2">
                    <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-[#E6E9FF] text-[#110028] text-sm font-bold animate-enter">
                        <Image
                            src="/Assets/exclamation.png"
                            width={20}
                            height={20}
                            alt="alert"
                            className="object-contain"
                            style={{ filter: "invert(19%) sepia(90%) saturate(6361%) hue-rotate(357deg) brightness(98%) contrast(116%)" }}
                        />
                        <span>24/7 Emergency Recovery Available</span>
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight transition-colors">
                        <span className="block text-nowrap">FAST & RELIABLE</span>
                        <span className="block text-nowrap">VEHICLE RECOVERY</span>
                    </h1>

                    <p className="text-lg text-gray-300 max-w-xl leading-relaxed transition-colors">
                        Stranded on the roadside? Get professional recovery assistance across the UK within minutes. Available around the clock.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 pt-4 mb-12">
                        <Link
                            href="tel:+44265532"
                            className="flex items-center justify-center gap-2 px-4 py-2 w-full sm:w-[320px] rounded-xl bg-[#5D7DF3] text-white font-bold text-base hover:bg-[#4b66d1] transition-all whitespace-nowrap"
                        >
                            <Image src="/Assets/phone.png" width={20} height={20} alt="Phone" className="brightness-0 invert" />
                            Emergency Call: +44-265532
                        </Link>

                        <Link
                            href="/customer/booking"
                            className="flex items-center justify-center gap-2 px-4 py-2 w-full sm:w-[320px] rounded-xl border border-[#5868FF] bg-transparent text-white font-bold text-base hover:bg-[#5868FF]/10 transition-all shadow-lg shadow-blue-500/20"
                        >
                            Book Online
                        </Link>
                    </div>


                </div>

                <div className="relative h-[350px] lg:h-[320px] w-full animate-enter delay-100 -mt-8 lg:-mt-10 ml-10 lg:ml-20">
                    <Image
                        src="/Assets/truck.png"
                        alt="Recovery Truck"
                        fill
                        className="object-contain drop-shadow-2xl"
                        priority
                    />
                </div>
            </div>

            <div className="absolute bottom-12 left-0 right-0 z-20 max-w-5xl mx-auto px-6 grid grid-cols-3 gap-8">
                <div className="flex flex-col items-center text-center gap-0">
                    <div className="w-10 h-10 relative">
                        <Image src="/Assets/blue_time.png" fill alt="24/7" className="object-contain" />
                    </div>
                    <h3 className="text-white font-bold text-base mt-2 transition-colors">24/7 Available</h3>
                    <p className="text-white text-xs text-nowrap mt-1 opacity-70 transition-colors">Round the clock service</p>
                </div>
                <div className="flex flex-col items-center text-center gap-0">
                    <div className="w-10 h-10 relative">
                        <Image src="/Assets/blue_lightning.png" fill alt="Fast" className="object-contain" />
                    </div>
                    <h3 className="text-white font-bold text-base mt-2 transition-colors">Fast Response</h3>
                    <p className="text-white text-xs text-nowrap mt-1 opacity-70 transition-colors">Average 30 min arrival</p>
                </div>
                <div className="flex flex-col items-center text-center gap-0">
                    <div className="w-10 h-10 relative">
                        <Image src="/Assets/blue_location.png" fill alt="UK Wide" className="object-contain" />
                    </div>
                    <h3 className="text-white font-bold text-base mt-2 transition-colors">UK Wide</h3>
                    <p className="text-white text-xs text-nowrap mt-1 opacity-70 transition-colors">Coverage across the country</p>
                </div>
            </div>


        </section >

    );
};

export default Hero;
