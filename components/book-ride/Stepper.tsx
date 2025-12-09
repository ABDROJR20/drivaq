import Image from "next/image";
import React from "react";

interface StepperProps {
    currentStep: number;
}

const steps = [
    { id: 1, label: "Location" },
    { id: 2, label: "Schedule" },
    { id: 3, label: "Ride Type" },
    { id: 4, label: "Confirm" },
];

export default function Stepper({ currentStep }: StepperProps) {
    return (
        <div className="flex items-center w-full max-w-4xl mx-auto mb-12">
            {steps.map((step, index) => {
                const isActive = step.id === currentStep;
                const isCompleted = step.id < currentStep;

                return (
                    <React.Fragment key={step.id}>
                        {/* Step Item */}
                        <div className="flex items-center gap-3 shrink-0">
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${isActive || isCompleted
                                    ? "bg-[#5D7DF3] text-white"
                                    : "bg-gray-500 text-white"
                                    }`}
                            >
                                {isCompleted ? (
                                    <div className="relative w-5 h-5">
                                        <Image
                                            src="/Assets/checkmark.png"
                                            alt="Completed"
                                            fill
                                            className="object-contain brightness-0 invert" // Making it white if it's black, or just standard if it's already white. Usually icons are black.
                                        />
                                    </div>
                                ) : (
                                    step.id
                                )}
                            </div>
                            <span className="text-sm font-bold text-[#110028]">
                                {step.label}
                            </span>
                        </div>

                        {/* Connecting Line (render if not the last item) */}
                        {index < steps.length - 1 && (
                            <div className={`h-[2px] flex-1 mx-4 ${isCompleted ? "bg-[#5D7DF3]" : "bg-gray-300"}`} />
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
}
