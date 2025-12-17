"use client";

import Image from "next/image";
import { useState } from "react";
import {
    FaThLarge,
    FaSearch,
    FaCar,
    FaSignOutAlt,
    FaStar,
    FaRegClock,
    FaMapMarkerAlt
} from "react-icons/fa";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export default function DriverDashboard() {
    const [activeTab, setActiveTab] = useState("dashboard");

    const stats = [
        { label: "Today's Earnings", value: "£148.75", icon: "/Assets/Label.png" },
        { label: "Active Jobs", value: "2", icon: "/Assets/active jobs.png" },
        { label: "Rating", value: "4.92", icon: "/Assets/file report.png" },
        { label: "Hours Online", value: "6.5h", icon: "/Assets/tabler_clock.png" },
    ];

    const activeJobs = [
        // ... kept for context, usage is below
    ];

    return (
        <>

            <h1 className="text-3xl font-bold text-[#110028] mb-8">Dashboard</h1>


            < div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12" >
                {
                    stats.map((stat, index) => (
                        <div key={index} className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-[linear-gradient(135deg,#6359E8_0%,#110028_100%)] flex items-center justify-center">
                                <Image
                                    src={stat.icon}
                                    alt={stat.label}
                                    width={19}
                                    height={19}
                                    className="object-contain w-[19.03px] h-[19.03px]"
                                />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-500">{stat.label}</p>
                                <p className="text-xl font-bold text-[#110028]">{stat.value}</p>
                            </div>
                        </div>
                    ))
                }
            </div >


            <div className="mb-20">
                <h2 className="text-2xl font-bold text-[#110028] mb-6">Active Jobs</h2>

                <div className="space-y-6">
                    {[1, 2, 3].map((job, index) => (
                        <div key={index} className="bg-white p-6 rounded-3xl border border-[#110028] shadow-sm relative overflow-hidden flex items-center justify-between">
                            {/* Left Content */}
                            <div className="flex-1">
                                <div className="mb-6">
                                    <h3 className="text-2xl font-bold text-black mb-1">James</h3>
                                    <p className="text-gray-400 text-xs">Downtown to Airport</p>
                                </div>

                                {/* Info Row */}
                                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-gray-400 text-[10px] md:text-xs mb-8">
                                    <div className="flex items-center gap-1.5">
                                        <FaMapMarkerAlt className="text-lg" />
                                        <span>12 miles</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <FaRegClock />
                                        <span>35min</span>
                                    </div>
                                    <span>Reg: 44652</span>
                                    <span>vehicle type: Recovery Truck</span>
                                </div>

                                {/* Route Visual */}
                                <div className="relative pl-2">
                                    {/* Connecting Line */}
                                    <div className="absolute left-[17px] top-4 bottom-7 w-[1px] bg-gray-300" />

                                    {/* Pickup */}
                                    <div className="flex items-center gap-3 mb-4 relative z-10">
                                        <div className="w-5 flex justify-center flex-shrink-0">
                                            <FaMapMarkerAlt className="text-[#FF5F5F] text-lg" />
                                        </div>
                                        <p className="text-gray-400 text-[10px]">Pickup: 123 Main Street, Downtown</p>
                                    </div>

                                    {/* Dropoff */}
                                    <div className="flex items-center gap-3 relative z-10">
                                        <div className="w-5 flex justify-center flex-shrink-0">
                                            <FaMapMarkerAlt className="text-[#FF5F5F] text-lg" />
                                        </div>
                                        <p className="text-gray-400 text-[10px]">Dropoff: International Airport</p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Content - Price & Rating */}
                            <div className="text-center pl-6">
                                <p className="text-2xl font-bold text-[#110028]">£24.50</p>
                                <div className="flex items-center justify-center gap-1 text-yellow-400 text-sm font-bold mt-1">
                                    <FaStar />
                                    <span>4.9</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </>
    );
}
