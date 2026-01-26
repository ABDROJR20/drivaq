"use client";

import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import Link from "next/link";

export default function CustomerFAQPage() {

    // Using string keys for sections/items tracking
    const [openKey, setOpenKey] = useState<string | null>("General-0");

    const faqSections = [
        {
            title: "General",
            items: [
                {
                    question: "What is Drivaq?",
                    answer: "Drivaq is a UK-based vehicle recovery platform that connects customers who need vehicle recovery with professional recovery drivers.\nOur main aim is to help drivers avoid driving back empty by finding suitable jobs on their return routes."
                },
                {
                    question: "Where does Drivaq operate?",
                    answer: "Drivaq operates across the UK, including England, Scotland, Wales, and Northern Ireland."
                }
            ]
        },
        {
            title: "For Customers",
            items: [
                {
                    question: "What services can I request on Drivaq?",
                    answer: "You can request vehicle recovery for:\n• Breakdown recovery\n• Non-runner vehicles\n• Accident damaged vehicles\n• Vehicles with no keys\n• Vehicles needing winching\n• Vehicles requiring specialist recovery trucks"
                },
                {
                    question: "What information do I need to provide when requesting recovery?",
                    answer: "To ensure the correct recovery vehicle is sent, you’ll be asked for:\n• Pickup and drop-off location (UK addresses)\n• Vehicle make, model, and registration\n• Type of breakdown or damage\n• Whether the vehicle has keys\n• Whether the vehicle can roll or needs winching/lifting\n• Any special requirements (low clearance, electric vehicle, etc.)"
                },
                {
                    question: "Can I track the recovery driver?",
                    answer: "Yes. Once a driver accepts your job, you’ll be able to see live tracking of the recovery vehicle and an estimated arrival time (ETA)."
                },
                {
                    question: "How do I pay?",
                    answer: "Payments are handled securely through the platform. You’ll see the price before confirming your request."
                }
            ]
        }
    ];

    const toggleFAQ = (key: string) => {
        setOpenKey(openKey === key ? null : key);
    };

    return (
        <div className="w-full pb-10">
            <h1 className="text-3xl font-bold text-[#110028] dark:text-white mb-8">FAQ</h1>

            <div className="w-full max-w-4xl space-y-8">
                {faqSections.map((section) => (
                    <div key={section.title} className="space-y-4">
                        <h2 className="text-xl font-bold text-[#110028] dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2">{section.title}</h2>
                        <div className="space-y-4">
                            {section.items.map((faq, index) => {
                                const key = `${section.title}-${index}`;
                                const isOpen = openKey === key;

                                return (
                                    <div key={key} className="flex flex-col">
                                        <div
                                            onClick={() => toggleFAQ(key)}
                                            className={`bg-white dark:bg-[#1e1e1e] rounded-xl p-5 flex items-center justify-between shadow-sm cursor-pointer border transition-all
                                                ${isOpen ? 'border-[#5D7DF3] ring-1 ring-[#5D7DF3]/20' : 'border-transparent dark:border-gray-700 hover:border-blue-100 dark:hover:border-gray-600'}
                                            `}
                                        >
                                            <span className={`font-bold text-sm md:text-base ${isOpen ? 'text-[#5D7DF3]' : 'text-[#110028] dark:text-gray-200'}`}>
                                                {faq.question}
                                            </span>
                                            {isOpen ? (
                                                <FaChevronUp className="text-[#5D7DF3] text-sm" />
                                            ) : (
                                                <FaChevronDown className="text-gray-400 text-sm" />
                                            )}
                                        </div>
                                        {isOpen && (
                                            <div className="px-5 py-4 text-[#110028]/70 dark:text-gray-400 text-sm leading-relaxed whitespace-pre-line bg-gray-50/50 dark:bg-[#2a2a2a] rounded-b-xl mx-1 -mt-1 border-x border-b border-gray-100 dark:border-gray-700">
                                                {faq.answer}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}

                <div className="pt-8 text-center text-gray-500 dark:text-gray-400 text-sm">
                    <p>For further help, visit the <Link href="/customer/contact" className="text-[#5D7DF3] hover:underline">Help & Support</Link> section on Drivaq.</p>
                </div>
            </div>
        </div>
    );
}
