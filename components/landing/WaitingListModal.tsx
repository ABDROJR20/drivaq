"use client";

import { useState } from "react";
import { X, Check } from "lucide-react";

interface WaitingListModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const WaitingListModal = ({ isOpen, onClose }: WaitingListModalProps) => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        location: "",
        role: "Driver"
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        console.log("Form submitted:", formData);
        setIsSubmitted(true);
    };

    return (
        <div className="fixed inset-0 z-100 overflow-y-auto bg-black/60 backdrop-blur-sm">
            <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
                <div
                    className="relative w-full max-w-md rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl animate-enter my-auto"
                    style={{ background: "radial-gradient(360.36% 280.81% at 49.88% 50%, #110028 42.76%, #3C008E 100%)" }}
                >
                    <button
                        onClick={onClose}
                        className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1 rounded-full hover:bg-white/10 transition-colors z-10"
                    >
                        <div className="bg-white/20 text-white rounded-full p-0.5">
                            <X size={18} className="sm:w-5 sm:h-5" />
                        </div>
                    </button>

                    {isSubmitted ? (
                        <div className="text-center py-8 space-y-6">
                            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Check className="w-10 h-10 text-green-400" strokeWidth={3} />
                            </div>
                            <div className="space-y-2">
                                <h2 className="text-3xl font-bold text-white">You’re on the list!</h2>
                                <p className="text-gray-300 text-lg">
                                    We’ll notify you when Drivaq launches in your area.
                                </p>
                            </div>
                            <button
                                onClick={onClose}
                                className="w-full py-3.5 rounded-xl bg-[#5868FF] text-white font-bold text-lg hover:bg-[#4b59d9] transition-all shadow-lg"
                            >
                                Close
                            </button>
                        </div>
                    ) : (
                        <>
                            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-6 sm:mb-8">
                                Join The Waiting List
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                                <div className="space-y-1.5 sm:space-y-2">
                                    <label className="block text-gray-200 text-sm sm:text-base font-medium">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Full Name"
                                        className="w-full px-4 py-2.5 sm:py-3 rounded-xl border-2 border-[#5868FF]/50 bg-[#050014]/40 focus:border-[#5868FF] focus:bg-[#050014]/60 focus:outline-none transition-all placeholder:text-gray-500 text-white text-sm sm:text-base"
                                        value={formData.fullName}
                                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-1.5 sm:space-y-2">
                                    <label className="block text-gray-200 text-sm sm:text-base font-medium">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="Enter your email"
                                        className="w-full px-4 py-2.5 sm:py-3 rounded-xl border-2 border-[#5868FF]/50 bg-[#050014]/40 focus:border-[#5868FF] focus:bg-[#050014]/60 focus:outline-none transition-all placeholder:text-gray-500 text-white text-sm sm:text-base"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-1.5 sm:space-y-2">
                                    <label className="block text-gray-200 text-sm sm:text-base font-medium">City or Postcode</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Manchester or M1"
                                        className="w-full px-4 py-2.5 sm:py-3 rounded-xl border-2 border-[#5868FF]/50 bg-[#050014]/40 focus:border-[#5868FF] focus:bg-[#050014]/60 focus:outline-none transition-all placeholder:text-gray-500 text-white text-sm sm:text-base"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-1.5 sm:space-y-2">
                                    <label className="block text-gray-200 text-sm sm:text-base font-medium">I am a</label>
                                    <div className="relative">
                                        <select
                                            className="w-full px-4 py-2.5 sm:py-3 rounded-xl border-2 border-[#5868FF]/50 bg-[#050014]/40 focus:border-[#5868FF] focus:bg-[#050014]/60 focus:outline-none transition-all text-white appearance-none cursor-pointer text-sm sm:text-base"
                                            value={formData.role}
                                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                        >
                                            <option value="Driver">Driver</option>
                                            <option value="Customer">Customer</option>
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                            <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1 1.5L6 6.5L11 1.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-2 sm:pt-4">
                                    <button
                                        type="submit"
                                        className="w-full py-3 sm:py-3.5 rounded-xl bg-[#5868FF] text-white font-bold text-base sm:text-lg hover:bg-[#4b59d9] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                                    >
                                        Join Waiting List
                                    </button>
                                </div>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};



export default WaitingListModal;
