"use client";

import React from "react";
import Image from "next/image";

export default function CustomerHowItWorksPage() {
    const steps = [
        {
            number: "01",
            title: "Customer Requests a Recovery",
            description: "When a vehicle breaks down or needs transporting, the customer enters location, vehicle details, and type of recovery required. Drivaq instantly searches for suitable recovery trucks nearby.",
            icon: "/Assets/location black.png"
        },
        {
            number: "02",
            title: "Drivaq Finds the Best Driver",
            description: "Our system matches the job with recovery drivers who match specific criteria: they have the right type of recovery truck, are close to the pickup, or are already travelling back empty. This allows Drivaq to respond much faster than traditional breakdown companies, avoiding long wait times.",
            icon: "/Assets/truck_icon.png"
        },
        {
            number: "03",
            title: "Driver Gets the Job",
            description: "Matched drivers receive the job and can accept it in seconds. Once accepted, the job is locked in and no longer shown to others. Drivers earn money from trips they would normally drive empty.",
            icon: "/Assets/blue_location.png"
        },
        {
            number: "04",
            title: "Live Tracking & Communication",
            description: "Customers can see the recovery truck in real time with an estimated arrival time. Drivers and customers can message or call each other securely through Drivaq.",
            icon: "/Assets/location black.png"
        },
        {
            number: "05",
            title: "Vehicle Recovered",
            description: "The driver collects and delivers the vehicle safely. Payment is handled automatically through Drivaq.",
            icon: "/Assets/truck_icon.png"
        }
    ];

    return (
        <div className="w-full space-y-12 pb-12">
            <div>
                <h1 className="text-3xl font-bold text-[#110028] dark:text-white mb-6">How Drivaq Works</h1>
                <p className="text-black dark:text-gray-300 text-base md:text-lg leading-relaxed max-w-4xl">
                    Drivaq connects people who need vehicle recovery with recovery drivers who are already on the road, especially those returning empty. Unlike traditional services like The AA or RAC, Drivaq is designed to be nationwide, using nearby drivers so customers don’t wait hours for help.
                </p>
            </div>

            {/* Steps Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {steps.map((step, index) => (
                    <div key={index} className="bg-white dark:bg-[#1e1e1e] p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col items-start gap-4 hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-blue-50 dark:bg-white/5 rounded-full flex items-center justify-center shrink-0">
                            <span className="text-[#5D7DF3] font-bold text-xl">{step.number}</span>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-[#110028] dark:text-white mb-2">{step.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Why Drivaq is Different */}
            <div className="bg-[#EBEFFE] dark:bg-[#1e1e1e] rounded-3xl p-8 md:p-10 border border-white/50 dark:border-gray-700">
                <div className="max-w-4xl">
                    <h2 className="text-2xl md:text-3xl font-bold text-[#110028] dark:text-white mb-4">Why Drivaq is Different</h2>
                    <p className="text-[#110028] dark:text-gray-300 text-lg mb-8 leading-relaxed">
                        Drivaq fills return journeys and uses nearby drivers instead of dispatching recovery trucks from miles away.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            "Faster recovery",
                            "Lower costs",
                            "Less wasted fuel",
                            "More earnings for drivers",
                            "Nationwide coverage"
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 bg-white dark:bg-black/20 p-4 rounded-xl border border-white/50 dark:border-white/5">
                                <div className="w-6 h-6 rounded-full bg-[#5D7DF3] flex items-center justify-center shrink-0">
                                    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <span className="text-[#110028] dark:text-white font-medium">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
