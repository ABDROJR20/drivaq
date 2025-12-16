"use client";

import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function FAQPage() {
    // State to track expanded items. Using an array to allow multiple or single, 
    // but typically accordions allow one or independent. 
    // Screenshot shows index 1 expanded. I'll stick to single expand for simplicity 
    // or independent. Let's do independent toggle.
    const [openIndex, setOpenIndex] = useState<number | null>(0); // Default first one open as per screenshot example?

    const faqs = [
        {
            question: "1. Lorem Ipsum is simply dummy text of the printing?",
            answer: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"
        },
        {
            question: "2. Lorem Ipsum is simply dummy text of the printing?",
            answer: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"
        },
        {
            question: "3. Lorem Ipsum is simply dummy text of the printing?",
            answer: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"
        },
        {
            question: "4. Lorem Ipsum is simply dummy text of the printing?",
            answer: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"
        },
        {
            question: "5. Lorem Ipsum is simply dummy text of the printing?",
            answer: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"
        },
        {
            question: "6. Lorem Ipsum is simply dummy text of the printing?",
            answer: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"
        },
        {
            question: "7. Lorem Ipsum is simply dummy text of the printing?",
            answer: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"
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
                            <div className="px-4 py-3 text-[#110028]/70 text-sm leading-relaxed">
                                {faq.answer}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
