const CheckIcon = () => (
    <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 text-[#110028] dark:text-white"
    >
        <circle
            cx="16"
            cy="16"
            r="12.5"
            stroke="currentColor"
            strokeWidth="2.5"
        />
        <path
            d="M10 16.5L14 20.5L22 11"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const WhyChooseUs = () => {
    return (
        <section className="py-24 bg-[#EBEFFE] dark:bg-[#0a0a0a] transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl">
                    <div className="space-y-10">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-black text-[#110028] dark:text-white mb-6 tracking-tight uppercase">
                                WHY CHOOSE ELITE RECOVERY
                            </h2>
                            <p className="text-[#110028] dark:text-gray-300 text-lg md:text-xl leading-relaxed max-w-3xl opacity-90">
                                We&apos;re committed to providing the fastest, most professional recovery service in the UK with your safety and peace of mind as our priority.
                            </p>
                        </div>

                        <div className="space-y-5">
                            {[
                                "Professional certified operators",
                                "Professional certified operators",
                                "Professional certified operators",
                                "Professional certified operators"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-5 group">
                                    <CheckIcon />
                                    <span className="text-xl md:text-2xl font-semibold text-[#110028] dark:text-white tracking-tight">
                                        {item}
                                    </span>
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
