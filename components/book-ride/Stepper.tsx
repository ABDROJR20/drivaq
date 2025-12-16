import Image from "next/image";
import React from "react";


interface StepperProps {
    currentStep: number;
}

const steps = [
    { id: 1, label: "Location" },
    { id: 2, label: "Schedule" },
    { id: 3, label: "Details" },
    { id: 4, label: "Vehicle details" },
    { id: 5, label: "Choose Driver" },
    { id: 6, label: "Confirm" },
];

export default function Stepper({ currentStep }: StepperProps) {
    return (
        <div className="flex items-center w-full max-w-6xl mx-auto mb-6 md:mb-12 px-2 overflow-x-auto xl:overflow-visible no-scrollbar">
            {steps.map((step, index) => {
                const isActive = step.id === currentStep;
                const isCompleted = step.id < currentStep;

                return (
                    <React.Fragment key={step.id}>
                        {/* Step Item */}
                        <div className="flex items-center gap-2 shrink-0">
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${isActive || isCompleted
                                    ? "bg-[#5D7DF3] text-white"
                                    : "bg-[#8E8E93] text-white"
                                    }`}
                            >
                                {isCompleted ? <Image src="/Assets/checkmark.png" alt="✓" width={14} height={14} /> : step.id}
                            </div>
                            <span className="text-sm font-bold text-[#110028] whitespace-nowrap">
                                {step.label}
                            </span>
                        </div>

                        {index < steps.length - 1 && (
                            <div className="h-[2px] flex-1 min-w-[20px] mx-2 bg-[#8E8E93]" />
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
}
