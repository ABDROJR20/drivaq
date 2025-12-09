"use client";

import Image from "next/image";
import { useState } from "react";
import {
    FaThLarge,
    FaSearch,
    FaCar,
    FaSignOutAlt,
    FaStar,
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
        {
            title: "Downtown to Airport",
            status: "In progress",
            statusColor: "bg-green-500",
            from: "123 Main St, Downtown",
            to: "International Airport",
            distance: "1.2 miles",
            passenger: "John D.",
            price: "£24.50",
            rating: "4.9"
        },
        {
            title: "Downtown to Airport",
            status: "Accepted",
            statusColor: "bg-black",
            from: "123 Main St, Downtown",
            to: "International Airport",
            distance: "1.2 miles",
            passenger: "John D.",
            price: "£24.50",
            rating: "4.9"
        },
        {
            title: "Downtown to Airport",
            status: "In progress",
            statusColor: "bg-green-500",
            from: "123 Main St, Downtown",
            to: "International Airport",
            distance: "1.2 miles",
            passenger: "John D.",
            price: "£24.50",
            rating: "4.9"
        },
        {
            title: "Downtown to Airport",
            status: "Accepted",
            statusColor: "bg-black",
            from: "123 Main St, Downtown",
            to: "International Airport",
            distance: "1.2 miles",
            passenger: "John D.",
            price: "£24.50",
            rating: "4.9"
        },
        {
            title: "Downtown to Airport",
            statusColor: "bg-green-500",
            from: "123 Main St, Downtown",
            to: "International Airport",
            distance: "1.2 miles",
            passenger: "John D.",
            price: "£24.50",
            rating: "4.9"
        }
    ];

    return (
        <>
            {/* Dashboard Title */}
            <h1 className="text-3xl font-bold text-[#110028] mb-8">Dashboard</h1>

            {/* Stats Grid */}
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

            {/* Active Jobs */}
            < div >
                <h2 className="text-2xl font-bold text-[#110028] mb-6">Active Jobs</h2>

                <div className="space-y-4">
                    {activeJobs.map((job, index) => (
                        <div key={index} className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-3">
                                    <h3 className="text-lg font-bold text-black">{job.title}</h3>
                                    <span className={`${job.statusColor} text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase`}>
                                        {job.status}
                                    </span>
                                </div>
                                <div className="text-right">
                                    <p className="text-xl font-bold text-[#110028]">{job.price}</p>
                                    <div className="flex items-center justify-end gap-1 text-yellow-400 text-xs font-bold">
                                        <FaStar />
                                        <span>{job.rating}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start gap-2 text-gray-400 text-xs mb-2">
                                <FaMapMarkerAlt className="mt-0.5" />
                                <span>{job.from} &rarr; {job.to}</span>
                            </div>

                            <p className="text-gray-400 text-xs pl-5">
                                {job.distance} • Passenger: {job.passenger}
                            </p>
                        </div>
                    ))}
                </div>
            </div >

        </>
    );
}
