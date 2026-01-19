import Image from "next/image";

const Services = () => {
    return (
        <section className="py-20 md:py-24 bg-[#E6E9FF] dark:bg-[#0a0a0a] transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">

                    {/* For Drivers Card */}
                    <div id="drivers" className="bg-[#110028] rounded-[20px] p-8 md:p-12 relative overflow-hidden flex flex-col h-full shadow-2xl min-h-auto md:min-h-[600px]">
                        {/* Watermark Icon */}
                        <div className="absolute top-0 right-0 w-32 h-32 md:w-36 md:h-36 lg:w-48 lg:h-48 opacity-30 md:opacity-30 lg:opacity-50 pointer-events-none">
                            <img
                                src="/Assets/mdi_truck-outline.svg"
                                alt=""
                                className="w-full h-full object-contain brightness-0 invert"
                            />
                        </div>

                        {/* Top Icon */}
                        <div className="w-16 h-16 bg-[#5D7DF3] rounded-full flex items-center justify-center mb-10 z-10 shrink-0">
                            <div className="relative w-10 h-10">
                                <img
                                    src="/Assets/truck_outline.png"
                                    alt="Driver Icon"
                                    className="w-full h-full object-contain "
                                />
                            </div>
                        </div>

                        <h3 className="text-3xl font-bold text-white mb-2 uppercase z-10">For Drivers</h3>
                        <p className="text-gray-300 mb-6 text-lg z-10 font-normal">
                            Drivaq helps you turn empty miles into income.
                        </p>

                        <div className="space-y-6 z-10 mt-4">
                            {[
                                { text: "Get paid for return journeys", icon: "/Assets/for drivers cart/material-symbols_paid.svg" },
                                { text: "Reduce fuel waste", icon: "/Assets/for drivers cart/bi_fuel-pump-fill.svg" },
                                { text: "Get jobs near your route", icon: "/Assets/for drivers cart/carbon_batch-job.svg" },
                                { text: "Work when you want", icon: "/Assets/for drivers cart/ix_work-case-filled.svg" },
                                { text: "No bidding, no phone chasing", icon: "/Assets/for drivers cart/mdi_phone-outline.svg" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="relative w-6 h-6 shrink-0">
                                        <Image src={item.icon} alt="" fill className="object-contain invert brightness-0" unoptimized />
                                    </div>
                                    <span className="text-gray-200 font-medium text-lg">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* For Customers Card */}
                    <div id="customers" className="bg-[#5868FF] rounded-[20px] p-8 md:p-12 relative overflow-hidden flex flex-col h-full shadow-2xl min-h-auto md:min-h-[700px]">
                        {/* Watermark Icon */}
                        <div className="absolute top-4 right-4 md:top-6 md:right-8 lg:top-[26px] lg:right-[40px] w-28 h-32 md:w-32 md:h-36 lg:w-[156px] lg:h-[185px] opacity-20 md:opacity-20 lg:opacity-25 pointer-events-none">
                            <Image
                                src="/Assets/blackcharm_shield-tick.svg"
                                alt=""
                                fill
                                className="object-contain invert"
                                unoptimized
                            />
                        </div>

                        {/* Top Icon */}
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-10 z-10 shrink-0">
                            <div className="relative w-10 h-10">
                                <Image
                                    src="/Assets/blackcharm_shield-tick.svg"
                                    alt="Customer Icon"
                                    fill
                                    className="object-contain brightness-0"
                                    unoptimized
                                />
                            </div>
                        </div>

                        <h3 className="text-3xl font-bold text-white mb-2 uppercase z-10">For Customers</h3>
                        <p className="text-white/90 mb-6 text-lg z-10 font-normal">
                            Drivaq finds recovery trucks that are already nearby or returning empty — so you get help faster and at a better price.
                        </p>

                        <div className="space-y-6 z-10 mt-4">
                            {[
                                { text: "Faster recovery", icon: "/Assets/for customer cart/carbon_power-virtual-server-disaster-recovery-automation.svg" },
                                { text: "Lower costs", icon: "/Assets/for customer cart/material-symbols_paid.svg" },
                                { text: "Verified UK drivers", icon: "/Assets/for customer cart/mdi_truck-outline.svg" },
                                { text: "Nationwide coverage", icon: "/Assets/for customer cart/mingcute_location-line.svg" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="relative w-6 h-6 shrink-0">
                                        <Image src={item.icon} alt="" fill className="object-contain transform scale-110" />
                                    </div>
                                    <span className="text-white font-medium text-lg">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Services;

