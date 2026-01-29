"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";

interface CTAProps {
    onOpenWaitlist?: () => void;
}

const CTA = ({ onOpenWaitlist }: CTAProps) => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        location: "",
        role: "Driver"
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        console.log("Form submitted:", formData);
        setIsSubmitted(true);
    };

    return (
        <section id="waiting-list" className="pt-20 md:pt-24 pb-0 -mb-24 md:-mb-32 transition-colors duration-300 relative z-20">
            {/* Top half background to match previous section */}
            <div className="absolute inset-x-0 top-0 h-1/2 bg-[#E6E9FF] dark:bg-[#050014] -z-10 transition-colors duration-300" />

            <div className="container mx-auto px-6">
                <div
                    className="max-w-2xl mx-auto rounded-[32px] p-8 md:p-12 shadow-2xl relative overflow-hidden min-h-auto md:min-h-[700px] flex flex-col justify-center"
                    style={{ background: "radial-gradient(360.36% 280.81% at 49.88% 50%, #110028 42.76%, #3C008E 100%)" }}
                >
                    {isSubmitted ? (
                        <div className="text-center py-16 space-y-6 animate-enter">
                            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Check className="w-10 h-10 text-green-400" />
                            </div>
                            <div className="space-y-4">
                                <h2 className="text-3xl font-bold text-white">You're on the list!</h2>
                                <p className="text-gray-300 text-lg max-w-md mx-auto">
                                    Thanks for joining. We'll notify you when Drivaq launches in your area.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <>
                            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-10">
                                Join The Waiting List
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="block text-gray-200 text-base font-medium">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Full Name"
                                        className="w-full px-4 py-3 rounded-lg border border-[#5868FF]/50 bg-[#050014]/40 focus:border-[#5868FF] focus:bg-[#050014]/60 focus:outline-none transition-all placeholder:text-gray-500 text-white dark-autofill"
                                        value={formData.fullName}
                                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-gray-200 text-base font-medium">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="Enter your email"
                                        className="w-full px-4 py-3 rounded-lg border border-[#5868FF]/50 bg-[#050014]/40 focus:border-[#5868FF] focus:bg-[#050014]/60 focus:outline-none transition-all placeholder:text-gray-500 text-white dark-autofill"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-gray-200 text-base font-medium">City or Postcode</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="eg. Uk"
                                        className="w-full px-4 py-3 rounded-lg border border-[#5868FF]/50 bg-[#050014]/40 focus:border-[#5868FF] focus:bg-[#050014]/60 focus:outline-none transition-all placeholder:text-gray-500 text-white dark-autofill"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-gray-200 text-base font-medium">I am a</label>
                                    <div className="relative w-full">
                                        <CustomDropdown
                                            value={formData.role}
                                            options={["Driver", "Customer"]}
                                            onChange={(val) => setFormData({ ...formData, role: val })}
                                        />
                                    </div>
                                </div>

                                <div className="pt-6 flex justify-center">
                                    <button
                                        type="submit"
                                        className="w-full md:w-auto min-w-[200px] py-3.5 rounded-xl bg-[#5868FF] text-white font-bold text-lg hover:bg-[#4b59d9] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                                    >
                                        Join the Waiting List
                                    </button>
                                </div>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
};

export default CTA;

const CustomDropdown = ({ value, options, onChange }: { value: string; options: string[]; onChange: (val: string) => void }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-4 py-3 rounded-lg border border-[#5868FF]/50 bg-[#050014]/40 focus:border-[#5868FF] focus:bg-[#050014]/60 transition-all text-white flex justify-between items-center text-left"
            >
                <span className="truncate">{value}</span>
                <ChevronDown size={20} className={`text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
            </button>

            {isOpen && (
                <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
                    <div className="absolute top-full left-0 right-0 mt-1 bg-[#110028] border border-[#5868FF]/50 rounded-lg shadow-xl z-20 overflow-hidden">
                        {options.map((option) => (
                            <button
                                key={option}
                                type="button"
                                onClick={() => {
                                    onChange(option);
                                    setIsOpen(false);
                                }}
                                className={`w-full px-4 py-3 text-left transition-colors hover:bg-[#5868FF]/20 text-white ${value === option ? "bg-[#5868FF]/30 font-medium" : ""}`}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};
