"use client";

import Image from "next/image";
import { useState } from "react";
import {
    FaSearch,
    FaStar,
    FaMapMarkerAlt,
    FaClock,
    FaUser,
    FaChevronDown,
    FaChevronRight
} from "react-icons/fa";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export default function JobSearch() {
    const [activeFilter, setActiveFilter] = useState<string | null>(null);

    const jobs = [
        {
            title: "Downtown to Airport",
            company: "Premium Rides Inc",
            distance: "1.2 miles",
            time: "35min",
            rating: "4.9",
            pickup: "123 Main Street, Downtown",
            dropoff: "International Airport",
            price: "£24.50",
            applicants: 3
        },
        {
            title: "Downtown to Airport",
            company: "Premium Rides Inc",
            distance: "1.2 miles",
            time: "35min",
            rating: "4.9",
            pickup: "123 Main Street, Downtown",
            dropoff: "International Airport",
            price: "£24.50",
            applicants: 3
        },
        {
            title: "Downtown to Airport",
            company: "Premium Rides Inc",
            distance: "1.2 miles",
            time: "35min",
            rating: "4.9",
            pickup: "123 Main Street, Downtown",
            dropoff: "International Airport",
            price: "£24.50",
            applicants: 3
        },
        {
            title: "Downtown to Airport",
            company: "Premium Rides Inc",
            distance: "1.2 miles",
            time: "35min",
            rating: "4.9",
            pickup: "123 Main Street, Downtown",
            dropoff: "International Airport",
            price: "£24.50",
            applicants: 3
        }
    ];

    return (
        <>

            < h1 className="text-3xl font-bold text-[#110028] mb-6" > Available Jobs</h1 >


            < div className="relative w-full mb-6" >
                <input
                    type="text"
                    placeholder="Search by job title or company"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-none shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600"
                />
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
            </div >


            <div className="flex flex-wrap items-center gap-4 mb-8 relative">
                <button className="px-6 py-2 bg-[#5D7DF3] text-white rounded-lg text-sm font-medium flex items-center gap-2">
                    <Image src="/Assets/mage_dashboard-fill.png" alt="" width={14} height={14} className="brightness-0 invert" />
                    All Jobs
                </button>

                {/* Price Filter */}
                <div className="relative">
                    <button
                        onClick={() => setActiveFilter(activeFilter === "Price" ? null : "Price")}
                        className={`px-6 py-2 ${activeFilter === "Price" ? "bg-[#110028]" : "bg-[#8E8E93]"} text-white rounded-lg text-sm font-medium flex items-center gap-2 transition-colors`}
                    >
                        Price
                        <FaChevronDown className={`text-xs transition-transform ${activeFilter === "Price" ? "rotate-180" : ""}`} />
                    </button>

                    {activeFilter === "Price" && (
                        <>
                            {/* Mobile Overlay */}
                            <div
                                className="fixed inset-0 bg-black/20 z-30 sm:hidden"
                                onClick={() => setActiveFilter(null)}
                            />
                            {/* Dropdown */}
                            <div className="fixed sm:absolute top-[30%] sm:top-full left-4 right-4 sm:left-0 sm:right-auto sm:mt-2 sm:w-[300px] bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-40">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="flex-1 bg-[#E0E7FF] rounded-lg p-2">
                                        <p className="text-xs text-center mb-1 text-[#110028]">Min</p>
                                        <p className="text-xs text-center text-gray-500">Dollar</p>
                                    </div>
                                    <div className="flex-1 bg-[#E0E7FF] rounded-lg p-2">
                                        <p className="text-xs text-center mb-1 text-[#110028]">Max</p>
                                        <p className="text-xs text-center text-gray-500">Dollar</p>
                                    </div>
                                </div>
                                <div className="space-y-2 max-h-48 overflow-y-auto">
                                    {["100£", "1000£", "10000£", "100000£", "100000£"].map((price, i) => (
                                        <div key={i} className="px-2 py-1 hover:bg-gray-50 rounded cursor-pointer text-[#110028] text-lg font-medium">
                                            {price}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Location Filter */}
                <div className="relative">
                    <button
                        onClick={() => setActiveFilter(activeFilter === "Location" ? null : "Location")}
                        className={`px-6 py-2 ${activeFilter === "Location" ? "bg-[#110028]" : "bg-[#8E8E93]"} text-white rounded-lg text-sm font-medium flex items-center gap-2 transition-colors`}
                    >
                        Location
                        <FaChevronDown className={`text-xs transition-transform ${activeFilter === "Location" ? "rotate-180" : ""}`} />
                    </button>

                    {activeFilter === "Location" && (
                        <>
                            {/* Mobile Overlay */}
                            <div
                                className="fixed inset-0 bg-black/20 z-30 sm:hidden"
                                onClick={() => setActiveFilter(null)}
                            />
                            {/* Dropdown */}
                            <div className="fixed sm:absolute top-[30%] sm:top-full left-4 right-4 sm:left-0 sm:right-auto sm:mt-2 sm:w-[300px] bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-40">
                                <div className="p-3 bg-[#E0E7FF] flex items-center gap-2 border-b border-gray-100">
                                    <FaSearch className="text-[#110028] text-lg" />
                                    <input
                                        type="text"
                                        placeholder="Search location..."
                                        className="bg-transparent border-none outline-none text-[#110028] text-sm w-full placeholder-[#110028]/50"
                                        autoFocus
                                    />
                                </div>
                                <div className="max-h-48 overflow-y-auto p-2">
                                    {[1, 2, 3, 4, 5].map((_, i) => (
                                        <div key={i} className="px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer text-[#110028]">
                                            Manchester, UK
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Route Filter */}
                <button className="px-6 py-2 bg-[#8E8E93] text-white rounded-lg text-sm font-medium flex items-center gap-2">
                    Route
                    <FaChevronDown className="text-xs" />
                </button>
            </div >


            < p className="text-gray-500 font-medium mb-4" > 6 Jobs available</p >


            < div className="space-y-4" >
                {
                    jobs.map((job, index) => (
                        <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <div className="flex flex-col md:flex-row justify-between items-start gap-6">

                                {/* Left Content */}
                                <div className="flex-1 w-full">
                                    <div className="flex items-center gap-3 mb-1">
                                        <h3 className="text-xl font-bold text-black">{job.title}</h3>
                                        <span className="bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase whitespace-nowrap flex-shrink-0">
                                            In Progress
                                        </span>
                                    </div>
                                    <p className="text-gray-400 text-sm mb-4">{job.company}</p>

                                    {/* Stats */}
                                    <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-gray-400 text-sm mb-6">
                                        <div className="flex items-center gap-2">
                                            <FaMapMarkerAlt />
                                            <span>{job.distance}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <FaClock />
                                            <span>{job.time}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <FaUser />
                                            <span>passenger</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-yellow-400 font-bold">
                                            <FaStar />
                                            <span>{job.rating}</span>
                                        </div>
                                    </div>


                                    <div className="relative pl-4 border-l-2 border-dotted border-gray-300 space-y-6 ml-1">
                                        <div className="relative">
                                            <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-red-500 border-2 border-white shadow-sm"></div>
                                            <p className="text-xs text-gray-400">Pickup: {job.pickup}</p>
                                        </div>
                                        <div className="relative">
                                            <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-red-500 border-2 border-white shadow-sm"></div>
                                            <p className="text-xs text-gray-400">Dropoff: {job.dropoff}</p>
                                        </div>
                                    </div>
                                </div>


                                {/* Right Content */}
                                <div className="flex flex-row items-center justify-between w-full md:flex-col md:w-auto md:h-full gap-4 md:gap-8">
                                    <div className="text-left md:text-right">
                                        <p className="text-2xl font-bold text-[#110028]">{job.price}</p>
                                        <p className="text-xs text-gray-400">{job.applicants} applicants</p>
                                    </div>

                                    <button className="bg-[#5D7DF3] text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-blue-600 transition-colors">
                                        Apply Now
                                        <FaChevronRight className="text-xs" />
                                    </button>
                                </div>

                            </div>
                        </div>
                    ))
                }
            </div >

        </>
    );
}
