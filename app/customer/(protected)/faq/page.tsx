"use client";

import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function CustomerFAQPage() {
    // State to track expanded items. 
    const [openIndex, setOpenIndex] = useState<number | null>(0); // Default first one open

    const faqs = [
        {
            category: "General",
            question: "What is Drivaq?",
            answer: "Drivaq is a UK-based vehicle recovery platform that connects customers who need vehicle recovery with professional recovery drivers.\nOur main aim is to help drivers avoid driving back empty by finding suitable jobs on their return routes."
        },
        {
            category: "General",
            question: "Where does Drivaq operate?",
            answer: "Drivaq operates across the UK, including England, Scotland, Wales, and Northern Ireland."
        },
        {
            category: "For Customers",
            question: "What services can I request on Drivaq?",
            answer: "You can request vehicle recovery for:\n• Breakdown recovery\n• Non-runner vehicles\n• Accident damaged vehicles\n• Vehicles with no keys\n• Vehicles needing winching\n• Vehicles requiring specialist recovery trucks"
        },
        {
            category: "For Customers",
            question: "What information do I need to provide when requesting recovery?",
            answer: "To ensure the correct recovery vehicle is sent, you’ll be asked for:\n• Pickup and drop-off location (UK addresses)\n• Vehicle make, model, and registration\n• Type of breakdown or damage\n• Whether the vehicle has keys\n• Whether the vehicle can roll or needs winching/lifting\n• Any special requirements (low clearance, electric vehicle, etc.)"
        },
        {
            category: "For Customers",
            question: "Can I track the recovery driver?",
            answer: "Yes. Once a driver accepts your job, you’ll be able to see live tracking of the recovery vehicle and an estimated arrival time (ETA)."
        },
        {
            category: "For Customers",
            question: "How do I pay?",
            answer: "Payments are handled securely through the platform. You’ll see the price before confirming your request."
        }
    ];

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="w-full">
            <h1 className="text-3xl font-bold text-[#110028] mb-8">FAQ</h1>

            <div className="w-full max-w-4xl space-y-4">
                {faqs.map((faq, index) => (
                    <div key={index} className="flex flex-col">
                        {/* Question Header */}
                        <div
                            onClick={() => toggleFAQ(index)}
                            className="bg-white rounded-xl p-5 flex items-center justify-between shadow-sm cursor-pointer border border-transparent hover:border-blue-100 transition-colors"
                        >
                            <span className="text-[#110028] font-bold text-sm md:text-base">
                                {faq.question}
                            </span>
                            {openIndex === index ? (
                                <FaChevronUp className="text-black text-sm" />
                            ) : (
                                <FaChevronDown className="text-black text-sm" />
                            )}
                        </div>

                        {/* Answer Content */}
                        {openIndex === index && (
                            <div className="px-4 py-3 text-[#110028]/70 text-sm leading-relaxed whitespace-pre-line">
                                {faq.answer}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
