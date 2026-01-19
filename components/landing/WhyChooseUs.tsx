import Image from "next/image";

const WhyChooseUs = () => {
    return (
        <section className="py-20 md:py-24 bg-[#E6E9FF] dark:bg-[#050014] transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="max-w-5xl mx-auto text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-[#110028] dark:text-white mb-4 tracking-tight uppercase">
                        EARLY ACCESS BENEFITS
                    </h2>
                    <p className="text-[#110028] dark:text-gray-300 text-lg md:text-xl opacity-90">
                        Join the Drivaq waiting list to get:
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
                    {[
                        <>Priority Access When We <br /> Launch In Your Area</>,
                        <>Early Driver Onboarding.</>,
                        <>First Access To Return-Load <br /> Recovery Jobs</>,
                        <>Better Pricing Before Public <br /> Launch</>
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="p-8 md:p-10 rounded-[32px] shadow-xl flex flex-col justify-between min-h-[220px] md:min-h-[240px] group hover:scale-[1.02] transition-transform duration-300"
                            style={{ background: "radial-gradient(360.36% 280.81% at 49.88% 50%, #110028 42.76%, #3C008E 100%)" }}
                        >
                            <div className="w-14 h-14 bg-[#5868FF] rounded-full flex items-center justify-center mb-6">
                                <div className="rounded-full w-8 h-8 flex items-center justify-center">
                                    <div className="relative w-8 h-8">
                                        <Image
                                            src="/Assets/charm_circle-tick.svg"
                                            fill
                                            alt="Check"
                                            className="object-contain brightness-0 invert"
                                            unoptimized
                                        />
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-white leading-tight min-h-[64px]">
                                {item}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
