"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
    FaCheckCircle, 
    FaIdCard, 
    FaCar, 
    FaArrowRight, 
    FaTimes,
    FaUserCheck
} from "react-icons/fa";

interface DriverOnboardingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function DriverOnboardingModal({ isOpen, onClose }: DriverOnboardingModalProps) {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);

    if (!isOpen) return null;

    const steps = [
        {
            title: "Welcome to Drivaq!",
            description: "Join the fastest growing network of recovery drivers. We're excited to have you as a partner.",
            icon: <FaUserCheck className="text-6xl text-[#110028]" />,
            actionLabel: "Next",
            action: () => setCurrentStep(1),
        },
        {
            title: "Get Verified to Earn",
            description: "To prioritize safety and quality, we require a few documents before you can start accepting jobs.",
            content: (
                <div className="space-y-4 my-6 w-full max-w-sm">
                    <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                            <FaIdCard />
                        </div>
                        <p className="font-medium text-sm text-[#110028]">Upload Driver's License</p>
                    </div>
                    <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                            <FaCar />
                        </div>
                        <p className="font-medium text-sm text-[#110028]">Add Vehicle Details</p>
                    </div>
                    <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                            <FaCheckCircle />
                        </div>
                        <p className="font-medium text-sm text-[#110028]">Get Admin Approval</p>
                    </div>
                </div>
            ),
            actionLabel: "I'm Ready",
            action: () => setCurrentStep(2),
        },
        {
            title: "Let's Get Started",
            description: "Head over to the documents section to complete your profile.",
            icon: <FaArrowRight className="text-6xl text-[#110028]" />,
            actionLabel: "Upload Documents",
            action: () => router.push('/driver/documents'),
            secondaryLabel: "I'll do it later",
            secondaryAction: onClose
        }
    ];

    const currentSlide = steps[currentStep];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl relative animate-[fadeIn_0.3s_ease-out]">
                {/* Close Button (Optional if we want to force it, but best to allow exit) */}
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors z-10"
                >
                    <FaTimes />
                </button>

                {/* Progress Indicators */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 flex gap-2">
                    {steps.map((_, idx) => (
                        <div 
                            key={idx} 
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                                idx === currentStep ? "w-8 bg-[#110028]" : "w-2 bg-gray-200"
                            }`} 
                        />
                    ))}
                </div>

                <div className="p-8 pt-16 flex flex-col items-center text-center">
                    
                    {/* Icon / Visual */}
                    <div className="mb-6 relative">
                        {currentSlide.icon && (
                            <div className="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center mb-2 animate-[bounce_1s_infinite_ease-out_alternate]">
                                {currentSlide.icon}
                            </div>
                        )}
                        {currentSlide.content}
                    </div>

                    <h2 className="text-2xl font-bold text-[#110028] mb-3">
                        {currentSlide.title}
                    </h2>
                    
                    <p className="text-gray-500 mb-8 leading-relaxed max-w-xs">
                        {currentSlide.description}
                    </p>

                    <div className="w-full space-y-3">
                        <button
                            onClick={currentSlide.action}
                            className="w-full py-4 bg-[#110028] text-white rounded-xl font-bold text-lg hover:bg-opacity-90 active:scale-[0.98] transition-all shadow-lg shadow-purple-900/20"
                        >
                            {currentSlide.actionLabel}
                        </button>

                        {currentSlide.secondaryLabel && (
                            <button
                                onClick={currentSlide.secondaryAction}
                                className="w-full py-3 text-gray-400 font-medium hover:text-[#110028] transition-colors"
                            >
                                {currentSlide.secondaryLabel}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
