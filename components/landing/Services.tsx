import Image from "next/image";
import { CheckCircle } from "lucide-react";

const Services = () => {
    const services = [
        {
            title: "Breakdown Recovery",
            description: "Quick response to breakdowns anywhere in the UK. We'll transport your vehicle safely to your chosen destination.",
            icon: "/Assets/truck_icon.png",
            features: ["All vehicle types", "Secure transport"]
        },
        {
            title: "Accident Recovery",
            description: "Professional handling of accident-damaged vehicles. We work with insurers to get your vehicle recovered.",
            icon: "/Assets/exclamation.png",
            features: ["Insurance approved", "Storage facilities"]
        },
        {
            title: "Vehicle Transport",
            description: "Planned transport for classic cars, auction buys, or dealer transfers. Fully insured and uniform service.",
            icon: "/Assets/premium car.png",
            features: ["Nationwide delivery", "Scheduled timing"]
        },
        {
            title: "Roadside Assistance",
            description: "Simple fixes like jump starts, wheel changes, and fuel delivery to get you moving without a tow.",
            icon: "/Assets/ui_setting.png", // Assuming this is a tool/gear icon? Or use 'uil_setting.png'
            features: ["Jump starts", "Wheel changes"]
        }
    ];

    return (
        <section id="services" className="py-24 bg-[#EBEFFE] dark:bg-[#0a0a0a] transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-5xl font-bold text-[#110028] dark:text-white mb-4">OUR RECOVERY SERVICES</h2>
                    <p className="text-black dark:text-gray-300 text-lg">Professional vehicle recovery and roadside assistance across the United Kingdom</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {services.map((service, index) => (
                        <div key={index} className="group relative rounded-3xl p-8 overflow-hidden hover:-translate-y-2 transition-transform duration-300 shadow-xl" style={{ background: "radial-gradient(360.36% 280.81% at 49.88% 50%, #110028 42.76%, #3C008E 100%)" }}>


                            <div className="relative z-10 flex flex-col h-full">
                                <div className="w-14 h-14 bg-[#5D7DF3] rounded-full flex items-center justify-center mb-6 shadow-lg shadow-[#5D7DF3]/30">
                                    <Image src={service.title.includes("Transport") ? "/Assets/premium car.png" : "/Assets/truck_icon.png"} width={28} height={28} alt={service.title} className="brightness-0 invert" />
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                                <p className="text-gray-400 mb-6 flex-grow">{service.description}</p>

                                <div className="space-y-2">
                                    {service.features.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-3 text-sm text-white">
                                            <CheckCircle className="w-5 h-5 text-green-500" />
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-20 w-full relative h-[300px] md:h-[600px]">
                <Image
                    src="/Assets/tow-truck.png"
                    alt="Vehicle Recovery in Action"
                    fill
                    className="object-cover"
                />
            </div>
        </section>
    );
};

export default Services;

