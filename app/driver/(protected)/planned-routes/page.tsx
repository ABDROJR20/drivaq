"use client";

import React from "react";
import Link from "next/link";
import { FaMapMarkerAlt, FaEdit, FaTrash, FaRegCalendarAlt, FaRegClock, FaRoute, FaPaperclip } from "react-icons/fa";

interface Route {
    id: string;
    from: string;
    to: string;
    startDate: string;
    endDate: string;
    time: string;
    tripType: "Oneway" | "Return Load";
    status: "Active" | "Expired" | "Booked";
}

const mockRoutes: Route[] = [
    {
        id: "1",
        from: "London",
        to: "Birmingham",
        startDate: "12-12-2025",
        endDate: "01-01-2026",
        time: "03:00AM",
        tripType: "Oneway",
        status: "Active"
    },
    {
        id: "2",
        from: "London",
        to: "Birmingham",
        startDate: "12-12-2025",
        endDate: "01-01-2026",
        time: "03:00AM",
        tripType: "Return Load",
        status: "Expired"
    },
    {
        id: "3",
        from: "London",
        to: "Birmingham",
        startDate: "12-12-2025",
        endDate: "01-01-2026",
        time: "03:00AM",
        tripType: "Return Load",
        status: "Booked"
    },
    {
        id: "4",
        from: "London",
        to: "Birmingham",
        startDate: "12-12-2025",
        endDate: "01-01-2026",
        time: "03:00AM",
        tripType: "Oneway",
        status: "Expired"
    },
    {
        id: "5",
        from: "London",
        to: "Birmingham",
        startDate: "12-12-2025",
        endDate: "01-01-2026",
        time: "03:00AM",
        tripType: "Return Load",
        status: "Booked"
    },
    {
        id: "6",
        from: "London",
        to: "Birmingham",
        startDate: "12-12-2025",
        endDate: "01-01-2026",
        time: "03:00AM",
        tripType: "Oneway",
        status: "Active"
    }
];

export default function PlannedRoutesPage() {
    return (
        <div className="w-full">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <h1 className="text-3xl font-bold text-[#110028]">Planned Routes</h1>
                <Link href="/driver/planned-routes/add">
                    <button className="bg-[#5D7DF3] text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors shadow-lg">
                        Add Planned Routes
                    </button>
                </Link>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {mockRoutes.map((route) => (
                    <div key={route.id} className="bg-white rounded-[32px] p-6 border border-blue-100 shadow-sm relative">
                        {/* More Icons (Top Right) - Optional decoration if needed, strictly mock content usually */}

                        {/* Card Header */}
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-2">
                                <FaMapMarkerAlt className="text-[#110028] text-lg" />
                                <h3 className="text-[#110028] font-bold text-lg">
                                    {route.from} to {route.to}
                                </h3>
                            </div>
                            <div className="flex gap-3">
                                <button className="text-black hover:text-blue-600 transition-colors">
                                    <FaEdit size={18} />
                                </button>
                                <button className="text-black hover:text-red-500 transition-colors">
                                    <FaTrash size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Details */}
                        <div className="space-y-3">
                            {/* Date */}
                            <div className="flex items-center gap-2 text-gray-500 text-sm">
                                <FaRegCalendarAlt />
                                <span>Start Date: {route.startDate}</span>
                                <span className="mx-1"></span>
                                <FaRegCalendarAlt />
                                <span>End Date: {route.endDate}</span>
                            </div>

                            {/* Time */}
                            <div className="flex items-center gap-2 text-gray-500 text-sm">
                                <FaRegClock />
                                <span>{route.time}</span>
                            </div>

                            {/* Trip Type */}
                            <div className="flex items-center gap-2 text-gray-500 text-sm">
                                <FaRoute />
                                <span>Trip Type: {route.tripType}</span>
                            </div>

                            {/* Status */}
                            <div className="flex items-center gap-2 text-sm mt-2">
                                <FaPaperclip className="text-gray-400" />
                                <span className="text-gray-500">Status: </span>
                                <span className={`font-bold ${route.status === 'Active' ? 'text-green-600' :
                                    route.status === 'Booked' ? 'text-green-600' :
                                        'text-red-500'
                                    }`}>
                                    {route.status}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
