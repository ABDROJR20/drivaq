"use client";

import Image from "next/image";
import { FaStar } from "react-icons/fa";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export default function ActiveRides() {
    const activeRides = [
        {
            name: "Sarah M.",
            rating: "4.9",
            price: "£28.50",
            time: "38 min",
            pickup: "123 Main St",
            dropoff: "Airport Terminal 2",
            distance: "24.5 km",
            status: "Online"
        },
        {
            name: "Sarah M.",
            rating: "4.9",
            price: "£28.50",
            time: "38 min",
            pickup: "123 Main St",
            dropoff: "Airport Terminal 2",
            distance: "24.5 km",
            status: "Online"
        }
    ];

    const incomingRequests = [
        {
            name: "Sarah M.",
            rating: "4.9",
            price: "£28.50",
            time: "38 min",
            pickup: "123 Main St",
            dropoff: "Airport Terminal 2",
            distance: "24.5 km"
        },
        {
            name: "Sarah M.",
            rating: "4.9",
            price: "£28.50",
            time: "38 min",
            pickup: "123 Main St",
            dropoff: "Airport Terminal 2",
            distance: "24.5 km"
        }
    ];

    return (
        <>
            {/* Page Title */}

            {/* Page Title */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-[#110028] mb-1">Active Rides & Requests</h1>
                <p className="text-gray-500 text-sm">Manage your current rides and incoming requests</p>
            </div>

            {/* Currently Active */}
            <div className="mb-12">
                <h2 className="text-2xl font-bold text-[#110028] mb-6">Currently Active ({activeRides.length})</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {activeRides.map((ride, index) => (
                        <div key={index} className="bg-white p-6 rounded-3xl border border-blue-200 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-[#110028]">{ride.name}</h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <div className="flex text-yellow-400 text-xs">
                                            {[...Array(5)].map((_, i) => (
                                                <FaStar key={i} className={i < 4 ? "" : "text-gray-300"} />
                                            ))}
                                        </div>
                                        <span className="text-yellow-400 text-xs font-bold">{ride.rating}</span>
                                    </div>
                                    <div className="flex items-center gap-1 mt-1">
                                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                        <span className="text-[10px] text-gray-500">{ride.status}</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-bold text-[#110028]">{ride.price}</p>
                                    <p className="text-xs text-gray-400">{ride.time}</p>
                                </div>
                            </div>

                            <div className="space-y-4 mb-6 relative">
                                {/* Vertical Line */}
                                <div className="absolute left-[9px] top-2 bottom-6 w-[2px] bg-gray-200 -z-10"></div>

                                <div className="flex items-start gap-3">
                                    <div className="relative w-5 h-5 flex-shrink-0 mt-0.5">
                                        <Image src="/Assets/location black.png" alt="Pickup" fill className="object-contain" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-[#110028]">Pickup</p>
                                        <p className="text-xs text-gray-500">{ride.pickup}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="relative w-5 h-5 flex-shrink-0 mt-0.5">
                                        <Image src="/Assets/location red.png" alt="Dropoff" fill className="object-contain" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-[#110028]">Dropoff</p>
                                        <p className="text-xs text-gray-500">{ride.dropoff}</p>
                                    </div>
                                </div>
                            </div>

                            <p className="text-xs text-gray-500 mb-6">{ride.distance}</p>

                            <div className="flex gap-4">
                                <button className="flex-1 bg-[#5D7DF3] text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-600 transition-colors">
                                    Complete
                                </button>
                                <button className="flex-1 bg-white text-[#110028] border border-[#110028] py-3 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors">
                                    Contact
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Incoming Requests */}
            <div>
                <h2 className="text-2xl font-bold text-[#110028] mb-6">Incoming Requests ({incomingRequests.length})</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {incomingRequests.map((request, index) => (
                        <div key={index} className="bg-white p-6 rounded-3xl border border-blue-200 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-[#110028]">{request.name}</h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <div className="flex text-yellow-400 text-xs">
                                            {[...Array(5)].map((_, i) => (
                                                <FaStar key={i} className={i < 4 ? "" : "text-gray-300"} />
                                            ))}
                                        </div>
                                        <span className="text-yellow-400 text-xs font-bold">{request.rating}</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-bold text-[#110028]">{request.price}</p>
                                    <p className="text-xs text-gray-400">{request.time}</p>
                                </div>
                            </div>

                            <div className="space-y-4 mb-6 relative">
                                {/* Vertical Line */}
                                <div className="absolute left-[9px] top-2 bottom-6 w-[2px] bg-gray-200 -z-10"></div>

                                <div className="flex items-start gap-3">
                                    <div className="relative w-5 h-5 flex-shrink-0 mt-0.5">
                                        <Image src="/Assets/location black.png" alt="Pickup" fill className="object-contain" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-[#110028]">Pickup</p>
                                        <p className="text-xs text-gray-500">{request.pickup}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="relative w-5 h-5 flex-shrink-0 mt-0.5">
                                        <Image src="/Assets/location red.png" alt="Dropoff" fill className="object-contain" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-[#110028]">Dropoff</p>
                                        <p className="text-xs text-gray-500">{request.dropoff}</p>
                                    </div>
                                </div>
                            </div>

                            <p className="text-xs text-gray-500 mb-6">{request.distance}</p>

                            <div className="flex gap-4">
                                <button className="flex-1 bg-[#5D7DF3] text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-600 transition-colors">
                                    Accept
                                </button>
                                <button className="flex-1 bg-white text-[#110028] border border-[#110028] py-3 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors">
                                    Decline
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </>
    );
}
