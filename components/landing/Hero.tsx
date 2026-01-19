import Image from "next/image";
import Link from "next/link";

interface HeroProps {
    onOpenWaitlist: () => void;
}

const Hero = ({ onOpenWaitlist }: HeroProps) => {
    return (
        <section className="relative min-h-[85vh] md:min-h-[800px] xl:min-h-screen flex flex-col justify-center overflow-hidden bg-[#110028] dark:bg-[#050014] pt-24 pb-12 lg:pt-32 lg:pb-32 transition-colors duration-300">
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

            <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col xl:grid xl:grid-cols-2 gap-8 xl:gap-12 items-center flex-grow">
                {/* Text Content */}
                <div className="flex flex-col items-center xl:items-start text-center xl:text-left space-y-6 w-full xl:mb-0">

                    <div className="space-y-4 w-full">
                        <h1
                            className="text-white uppercase leading-none tracking-normal"
                            style={{
                                fontFamily: '"Segoe UI", sans-serif',
                                fontWeight: 700,
                                fontSize: 'clamp(32px, 8vw, 64px)'
                            }}
                        >
                            <span className="block">STOP DRIVING</span>
                            <span className="block">BACK EMPTY</span>
                        </h1>

                        <p className="text-lg sm:text-xl text-white font-normal max-w-xl mx-auto xl:mx-0 leading-relaxed">
                            Drivaq matches recovery drivers with nearby vehicle <br /> recovery jobs — so every return journey makes money.
                        </p>
                    </div>

                    {/* Launch Pill */}
                    <div className="w-auto xl:w-fit bg-[#E6E9FF] rounded-[12px] py-2 px-6 text-[#110028] text-xs sm:text-base font-bold shadow-lg animate-enter text-center self-center xl:self-start whitespace-nowrap font-normal">
                        Launching soon across the UK. Join the waiting list for early access.
                    </div>

                    {/* Join Waiting List Scroll Button */}
                    {/* Buttons Group */}
                    <div className="flex flex-col items-center w-full max-w-xl gap-6 self-center xl:self-start mt-6">
                        {/* Join Waiting List Scroll Button */}
                        <button
                            onClick={() => document.getElementById("waiting-list")?.scrollIntoView({ behavior: "smooth" })}
                            className="w-full sm:w-auto min-w-[320px] px-8 py-4 rounded-xl bg-[#5868FF] text-white font-bold text-xl hover:bg-[#4b59d9] transition-all shadow-lg hover:shadow-xl active:scale-95 cursor-pointer text-center"
                        >
                            Join the Waiting List
                        </button>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 w-full">
                            <Link
                                href="/driver/auth/sign-up"
                                className="flex-1 py-3 rounded-xl border-2 border-[#5868FF]/50 bg-black/20 text-white font-bold text-lg hover:bg-[#5868FF]/10 transition-all shadow-lg hover:shadow-xl active:scale-95 cursor-pointer whitespace-nowrap text-center flex items-center justify-center"
                            >
                                I am a Driver
                            </Link>

                            <Link
                                href="/customer/auth/sign-up"
                                className="flex-1 py-3 rounded-xl border-2 border-[#5868FF]/50 bg-black/20 text-white font-bold text-lg hover:bg-[#5868FF]/10 transition-all shadow-lg hover:shadow-xl active:scale-95 cursor-pointer whitespace-nowrap text-center flex items-center justify-center"
                            >
                                I am a Customer
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Truck Image */}
                <div className="relative w-full h-[280px] sm:h-[350px] xl:h-[450px] animate-enter delay-100 mt-6 xl:mt-0 xl:justify-self-end xl:translate-x-24">
                    <Image
                        src="/Assets/truck.png"
                        alt="Recovery Truck"
                        fill
                        className="object-contain object-center xl:object-right drop-shadow-2xl"
                        priority
                    />
                </div>
            </div>
            {/* Stats removed as per new pre-launch focus */}
        </section>

    );
};

export default Hero;
