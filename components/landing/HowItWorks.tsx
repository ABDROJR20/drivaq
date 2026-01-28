import Image from "next/image";

const HowItWorks = () => {
    return (
        <>
            <section id="what-is-drivaq" className="py-20 md:py-24 bg-[#5D7DF3] dark:bg-[#050014] transition-colors duration-300">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col max-w-4xl mx-auto space-y-8">
                        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase text-center">
                            What is Drivaq
                        </h2>
                        <div className="space-y-6 text-white w-full max-w-5xl text-left font-normal">
                            <p className="text-lg md:text-xl leading-relaxe">
                                Drivaq connects stranded vehicles with recovery trucks that are already on the road — <br /> especially those returning empty after a job.
                            </p>
                            <p className="text-lg md:text-xl leading-relaxed">
                                Instead of wasting fuel and time driving back empty, drivers get paid for return trips, and <br />customers get faster, cheaper recovery.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3 Truck Images Grid */}
            <div className="w-full bg-[#E6E9FF] dark:bg-[#050014] transition-colors duration-300">
                <div className="grid grid-cols-1 md:grid-cols-3">
                    <div className="relative h-[300px] md:h-[500px] w-full">
                        <Image src="/Assets/truck1.png" alt="Recovery Truck 1" fill className="object-cover" />
                    </div>
                    <div className="relative h-[300px] md:h-[500px] w-full">
                        <Image src="/Assets/landing%20image.png" alt="Landing Image" fill className="object-cover" />
                    </div>
                    <div className="relative h-[300px] md:h-[500px] w-full">
                        <Image src="/Assets/truck3.png" alt="Recovery Truck 3" fill className="object-cover" />
                    </div>
                </div>
            </div>
        </>
    );
};

export default HowItWorks;
