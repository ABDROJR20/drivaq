"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import {
    FaSearch,
    FaStar,
    FaMapMarkerAlt,
    FaRegClock,
    FaChevronDown,
    FaFilter
} from "react-icons/fa";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export default function JobSearch() {
    const [activeFilter, setActiveFilter] = useState<string | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalMessage, setModalMessage] = useState("");

    // Static jobs to match user request
    const [jobs, setJobs] = useState([
        {
            title: "Downtown to Airport",
            company: "Premium Rides Inc",
            distance: "12 miles",
            time: "35min",
            rating: "4.9",
            pickup: "123 Main Street, Downtown",
            dropoff: "International Airport",
            price: "£24.50",
            applicants: 3,
            reg: "44652",
            vehicleType: "Recovery Truck"
        },
        {
            title: "Downtown to Airport",
            company: "Premium Rides Inc",
            distance: "12 miles",
            time: "35min",
            rating: "4.9",
            pickup: "123 Main Street, Downtown",
            dropoff: "International Airport",
            price: "£24.50",
            applicants: 3,
            reg: "44652",
            vehicleType: "Recovery Truck"
        },
        {
            title: "Downtown to Airport",
            company: "Premium Rides Inc",
            distance: "12 miles",
            time: "35min",
            rating: "4.9",
            pickup: "123 Main Street, Downtown",
            dropoff: "International Airport",
            price: "£24.50",
            applicants: 3,
            reg: "44652",
            vehicleType: "Recovery Truck"
        },
        {
            title: "Downtown to Airport",
            company: "Premium Rides Inc",
            distance: "12 miles",
            time: "35min",
            rating: "4.9",
            pickup: "123 Main Street, Downtown",
            dropoff: "International Airport",
            price: "£24.50",
            applicants: 3,
            reg: "44652",
            vehicleType: "Recovery Truck"
        }
    ]);

    const handleAction = (action: 'accept' | 'reject', index: number = -1) => {
        if (index === -1) return;

        const job = jobs[index];
        if (!job) return;

        if (action === 'accept') {
            // Optimistic update - remove from local list immediately
            const newJobs = jobs.filter((_, i) => i !== index);
            setJobs(newJobs);

            // Save to localStorage
            const existingJobs = JSON.parse(localStorage.getItem('acceptedJobs') || '[]');
            // Add current date/status if needed
            const acceptedJob = { ...job, status: 'ACCEPTED', date: new Date().toISOString() };
            localStorage.setItem('acceptedJobs', JSON.stringify([...existingJobs, acceptedJob]));

            // Show modal immediately for better UX
            setModalMessage("You have accepted the job request.");
            setModalOpen(true);

        } else {
            const newJobs = jobs.filter((_, i) => i !== index);
            setJobs(newJobs);

            setModalMessage("You have rejected the job request.");
            setModalOpen(true);
        }
    };

    // Added a minimal helper for the active vs inactive color logic if needed, 
    // but hardcoding per user request for now.

    return (
        <>

            <h1 className="text-3xl font-bold text-[#110028] mb-6">Available Jobs</h1>


            {/* <div className="relative w-full mb-6">
                <input
                    type="text"
                    placeholder="Search by job title or company"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-none shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600"
                />
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
            </div> */}


            <div className="flex flex-wrap items-center gap-4 mb-8 relative">
                {/* All Jobs */}
                <button className="px-6 py-3 bg-[#5D7DF3]  text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm">
                    <FaFilter className="text-base" />
                    All Jobs
                </button>

                {/* Price Filter - Blue */}
                <div className="relative">
                    <button
                        onClick={() => setActiveFilter(activeFilter === "Price" ? null : "Price")}
                        className={`px-6 py-3 bg-[#877F93] text-white rounded-xl text-sm font-bold flex items-center gap-2 transition-colors shadow-sm`}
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
                            <div className="fixed sm:absolute top-[30%] sm:top-full left-4 right-4 sm:left-0 sm:right-auto sm:mt-2 sm:w-[340px] bg-white rounded-[30px] shadow-xl border-2 border-[#110028] overflow-hidden z-40">
                                <div className="bg-[#EBEFFF] p-5 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-[70px] h-[35px] border border-gray-500 rounded-xl flex items-center justify-center bg-transparent">
                                            <span className="text-sm text-[#110028]">Min</span>
                                        </div>
                                        <span className="text-sm font-medium text-[#110028]">Dollar</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-[70px] h-[35px] border border-gray-500 rounded-xl flex items-center justify-center bg-transparent">
                                            <span className="text-sm text-[#110028]">Max</span>
                                        </div>
                                        <span className="text-sm font-medium text-[#110028]">Dollar</span>
                                    </div>
                                </div>
                                <div className="p-6 pt-4 space-y-1 bg-white max-h-60 overflow-y-auto">
                                    {["100£", "1000£", "10000£", "100000£", "100000£"].map((price, i) => (
                                        <div key={i} className="text-xl font-medium text-[#110028] cursor-pointer hover:opacity-70 py-1">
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
                        className={`px-6 py-3 bg-[#88869b] text-white rounded-xl text-sm font-bold flex items-center gap-2 transition-colors shadow-sm`}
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
                <button className="px-6 py-3 bg-[#88869b] text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm">
                    Route
                    <FaChevronDown className="text-xs" />
                </button>
            </div>


            <p className="text-gray-500 font-bold mb-4">6 Jobs available</p>


            <div className="space-y-6">
                {
                    jobs.map((job, index) => (
                        <div key={index} className="bg-white p-6 rounded-3xl border border-[#110028] shadow-sm relative overflow-hidden">
                            {/* Header */}
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h3 className="text-2xl font-bold text-black">James</h3>
                                        <span className="bg-[#110028] text-white text-[10px] px-3 py-1 rounded-full font-bold whitespace-nowrap">
                                            in progress
                                        </span>
                                    </div>
                                    <p className="text-gray-400 text-xs">{job.title}</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-2xl font-bold text-[#110028]">{job.price}</p>
                                    <p className="text-xs text-gray-400 mb-1">{job.applicants} applicants</p>
                                    <div className="flex items-center justify-center gap-1 text-yellow-400 text-sm font-bold">
                                        <FaStar />
                                        <span>{job.rating}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Info Row */}
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-gray-400 text-[10px] md:text-xs mb-8">
                                <div className="flex items-center gap-1.5">
                                    <FaMapMarkerAlt className="text-lg" />
                                    <span>{job.distance}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <FaRegClock />
                                    <span>{job.time}</span>
                                </div>
                                <span>Reg: {job.reg}</span>
                                <span>vehicle type: {job.vehicleType}</span>
                            </div>

                            {/* Bottom Section */}
                            <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                                {/* Route Visual */}
                                <div className="relative pl-2 w-full md:w-auto">
                                    {/* Connecting Line */}
                                    <div className="absolute left-[17px] top-4 bottom-7 w-[1px] bg-gray-300" />

                                    {/* Pickup */}
                                    <div className="flex items-center gap-3 mb-4 relative z-10">
                                        <div className="w-5 flex justify-center flex-shrink-0">
                                            <FaMapMarkerAlt className="text-[#FF5F5F] text-lg" />
                                        </div>
                                        <p className="text-gray-400 text-[10px]">Pickup: {job.pickup}</p>
                                    </div>

                                    {/* Dropoff */}
                                    <div className="flex items-center gap-3 relative z-10">
                                        <div className="w-5 flex justify-center flex-shrink-0">
                                            <FaMapMarkerAlt className="text-[#FF5F5F] text-lg" />
                                        </div>
                                        <p className="text-gray-400 text-[10px]">Dropoff: {job.dropoff}</p>
                                    </div>
                                </div>

                                {/* Action Button */}
                                <div className="flex gap-4 w-full md:w-auto">
                                    <button
                                        onClick={() => handleAction('accept', index)}
                                        className="flex-1 md:flex-none w-full md:w-[120px] bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-2.5 px-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 text-sm"
                                    >
                                        Accept
                                    </button>
                                    <button
                                        onClick={() => handleAction('reject', index)}
                                        className="flex-1 md:flex-none w-full md:w-[120px] bg-white border border-[#5D7DF3] hover:bg-gray-50 text-[#110028] font-bold py-2.5 px-4 rounded-xl transition-all shadow-sm text-sm"
                                    >
                                        Reject
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>

            {/* Modal */}

            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-3xl p-8 w-full max-w-sm text-center shadow-2xl relative animate-in fade-in zoom-in duration-200">
                        <h3 className="text-xl font-bold text-[#110028] mb-4">Notification</h3>
                        <p className="text-gray-600 mb-8">{modalMessage}</p>
                        <button
                            onClick={() => setModalOpen(false)}
                            className="w-full bg-[#5D7DF3] text-white font-bold py-3 px-6 rounded-xl hover:bg-blue-600 transition-colors"
                        >
                            Close
                        </button>
                    </div>
                </div>

            )}

        </>
    );
}
