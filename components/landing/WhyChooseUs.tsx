import Image from "next/image";

const WhyChooseUs = () => {
    return (
        <section className="py-24 bg-[#EBEFFE]">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="relative h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                        <Image
                            src="/Assets/truck.png"
                            alt="Our Fleet"
                            fill
                            className="object-cover object-center bg-[#110028]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#110028] to-transparent opacity-60"></div>
                    </div>

                    <div className="space-y-8">
                        <div>
                            <h2 className="text-4xl font-bold text-[#110028] mb-4">WHY CHOOSE ELITE RECOVERY</h2>
                            <p className="text-gray-600 text-lg">We're committed to providing the fastest, most professional recovery service in the UK with your safety and peace of mind as our priority.</p>
                        </div>

                        <div className="space-y-6">
                            {[
                                "Professional certified operators",
                                "Average 30-minute response time",
                                "Transparent pricing with no hidden fees",
                                "Real-time tracking of your recovery vehicle"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                    <div className="w-8 h-8 rounded-full bg-[#5D7DF3]/10 flex items-center justify-center flex-shrink-0">
                                        <Image src="/Assets/checkmark.png" width={14} height={14} alt="check" />
                                    </div>
                                    <span className="font-semibold text-[#110028]">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
