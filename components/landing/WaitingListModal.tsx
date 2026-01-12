"use client";

import { useState } from "react";
import { X } from "lucide-react";

interface WaitingListModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const WaitingListModal = ({ isOpen, onClose }: WaitingListModalProps) => {
    if (!isOpen) return null;

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        location: "",
        role: "Driver"
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle submission logic here
        console.log("Form submitted:", formData);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="relative w-full max-w-md bg-[#E6E8FA] rounded-3xl p-8 shadow-2xl animate-enter">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-1 rounded-full hover:bg-black/5 transition-colors"
                >
                    <div className="bg-black text-white rounded-full p-0.5">
                        <X size={20} />
                    </div>
                </button>

                <h2 className="text-3xl font-bold text-[#110028] text-center mb-8">
                    Join The Waiting List
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                        <label className="block text-[#110028] text-base font-medium">Full Name</label>
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full px-4 py-3 rounded-xl border-2 border-[#5868FF]/30 bg-[#E6E9FF]/50 focus:border-[#5868FF] focus:outline-none transition-colors placeholder:text-gray-400 text-[#110028]"
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-[#110028] text-base font-medium">Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 rounded-xl border-2 border-[#5868FF]/30 bg-[#E6E9FF]/50 focus:border-[#5868FF] focus:outline-none transition-colors placeholder:text-gray-400 text-[#110028]"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-[#110028] text-base font-medium">Location</label>
                        <input
                            type="text"
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 rounded-xl border-2 border-[#5868FF]/30 bg-[#E6E9FF]/50 focus:border-[#5868FF] focus:outline-none transition-colors placeholder:text-gray-400 text-[#110028]"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="relative">
                            <select
                                className="w-full px-4 py-3 rounded-xl border-2 border-[#5868FF]/30 bg-[#E6E9FF]/50 focus:border-[#5868FF] focus:outline-none transition-colors text-[#110028] appearance-none cursor-pointer"
                                value={formData.role}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            >
                                <option value="Driver">Driver</option>
                                <option value="Customer">Customer</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1 1.5L6 6.5L11 1.5" stroke="#110028" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            className="w-full py-3.5 rounded-xl bg-[#5868FF] text-white font-bold text-lg hover:bg-[#4b59d9] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default WaitingListModal;
