"use client";

import React from "react";
import {
    FaMobileAlt,
    FaSearchLocation,
    FaTruck,
    FaMapMarkedAlt,
    FaCheckCircle,
    FaLeaf,
    FaMoneyBillWave,
    FaBolt
} from "react-icons/fa";

export default function HowItWorksPage() {
    const steps = [
        {
            id: 1,
            title: "Customer Requests a Recovery",
            description: "When a vehicle breaks down or needs transporting, the customer enters details to find help.",
            icon: <FaMobileAlt className="text-2xl text-white" />,
            points: [
                "Location",
                "Vehicle details",
                "Type of recovery required"
            ],
            footer: "Drivaq instantly searches for suitable recovery trucks nearby."
        },
        {
            id: 2,
            title: "Drivaq Finds the Best Driver",
            description: "Our system matches the job with recovery drivers based on capability and proximity.",
            icon: <FaSearchLocation className="text-2xl text-white" />,
            points: [
                "Have the right type of recovery truck",
                "Are close to the pickup",
                "Or are already travelling back empty"
            ],
            footer: "This allows Drivaq to respond much faster than traditional breakdown companies, avoiding the typical 4–6 hour wait."
        },
        {
            id: 3,
            title: "Driver Gets the Job",
            description: "Matched drivers receive the job and can accept it instantly.",
            icon: <FaTruck className="text-2xl text-white" />,
            points: [
                "Accept jobs in seconds",
                "Job is locked to you once accepted",
                "Earn money from return trips"
            ]
        },
        {
            id: 4,
            title: "Live Tracking & Communication",
            description: "Stay connected with the customer throughout the process.",
            icon: <FaMapMarkedAlt className="text-2xl text-white" />,
            points: [
                "Real-time truck tracking for customers",
                "Secure in-app messaging and calling",
                "Estimated arrival time updates"
            ]
        },
        {
            id: 5,
            title: "Vehicle Recovered",
            description: "Complete the job and get paid automatically.",
            icon: <FaCheckCircle className="text-2xl text-white" />,
            points: [
                "Safe collection and delivery",
                "Automatic payment processing",
                "Hassle-free experience"
            ]
        }
    ];

    const benefits = [
        { name: "Faster recovery", icon: <FaBolt /> },
        { name: "Lower costs", icon: <FaMoneyBillWave /> },
        { name: "Less wasted fuel", icon: <FaLeaf /> },
        { name: "More earnings for drivers", icon: <FaMoneyBillWave /> },
        { name: "Nationwide coverage", icon: <FaMapMarkedAlt /> },
    ];

    return (
        <div className="w-full max-w-5xl mx-auto pb-12">
            <h1 className="text-3xl lg:text-4xl font-bold text-[#110028] dark:text-white mb-6">How Drivaq Works</h1>

            <div className="bg-white dark:bg-[#1e1e1e] rounded-3xl p-6 lg:p-10 shadow-sm border border-gray-100 dark:border-gray-800 mb-10">
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl">
                    Drivaq connects people who need vehicle recovery with recovery drivers who are already on the road—especially those returning empty. Unlike traditional services like The AA or RAC, Drivaq is designed to be nationwide, using nearby drivers so customers don’t wait hours for help.
                </p>
            </div>

            <div className="space-y-6">
                {steps.map((step) => (
                    <div key={step.id} className="flex flex-col md:flex-row gap-6 bg-white dark:bg-[#1e1e1e] p-6 lg:p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 transition-all hover:shadow-md">
                        <div className="flex-shrink-0">
                            <div className="w-14 h-14 rounded-2xl bg-[#5D7DF3] flex items-center justify-center shadow-lg shadow-blue-500/30">
                                {step.icon}
                            </div>
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                                <span className="text-xs font-bold uppercase tracking-wider text-[#5D7DF3] bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-md">Step {step.id}</span>
                                <h3 className="text-xl font-bold text-[#110028] dark:text-white">{step.title}</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">{step.description}</p>

                            {step.points && (
                                <ul className="space-y-2 mb-4">
                                    {step.points.map((point, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#5D7DF3] flex-shrink-0" />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {step.footer && (
                                <p className="text-sm font-medium text-[#110028] dark:text-gray-200 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                                    {step.footer}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12 bg-[#110028] dark:bg-black rounded-3xl p-8 lg:p-12 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#5D7DF3] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 opacity-10 rounded-full blur-3xl -ml-32 -mb-32"></div>

                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8 relative z-10">Why Drivaq is Different</h2>
                <p className="text-gray-300 max-w-2xl mx-auto mb-10 relative z-10">
                    Drivaq fills return journeys and uses nearby drivers instead of dispatching recovery trucks from miles away.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
                    {benefits.map((benefit, idx) => (
                        <div key={idx} className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-4 flex items-center gap-3 text-white">
                            <span className="text-[#5D7DF3] text-xl">{benefit.icon}</span>
                            <span className="font-semibold">{benefit.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
