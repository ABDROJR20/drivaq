import Image from "next/image";

const HowItWorks = () => {
    const steps = [
        {
            number: "01",
            title: "Request Recovery",
            description: "Enter your location and vehicle details. Choose needed services immediately.",
            icon: "/Assets/location black.png"
        },
        {
            number: "02",
            title: "Get Matched",
            description: "We instantly notify nearby verified recovery drivers to pick up your job.",
            icon: "/Assets/truck_icon.png"
        },
        {
            number: "03",
            title: "Track & Pay",
            description: "Track your driver in real-time and pay securely through the app.",
            icon: "/Assets/blue_location.png"
        }
    ];

    return (
        <section id="how-it-works" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold text-[#110028] mb-4">HOW DRIVAQ WORKS</h2>
                    <p className="text-gray-600 text-lg">Getting you back on the road is simple</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="relative flex flex-col items-center text-center p-6 rounded-3xl border border-gray-100 shadow-lg bg-white">
                            <div className="text-6xl font-bold text-gray-100 absolute top-4 right-6">{step.number}</div>
                            <div className="w-16 h-16 bg-[#F4F6FF] rounded-full flex items-center justify-center mb-6 relative z-10">
                                <Image src={step.icon} width={32} height={32} alt={step.title} style={{ objectFit: 'contain' }} />
                            </div>
                            <h3 className="text-xl font-bold text-[#110028] mb-3 relative z-10">{step.title}</h3>
                            <p className="text-gray-500 relative z-10">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
