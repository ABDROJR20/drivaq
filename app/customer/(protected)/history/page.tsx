"use client";

import { FaStar, FaMapMarkerAlt, FaCalendarAlt, FaClock } from "react-icons/fa";
import { useState, useEffect } from 'react';
import { useUser } from "@/components/UserContext";

export default function HistoryPage() {
    const { user } = useUser();
    const [rides, setRides] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            if (!user?.email) return;

            try {
                const res = await fetch(`/api/customer/history?email=${user.email}`);
                if (res.ok) {
                    const data = await res.json();
                    setRides(data.jobs || []);
                }
            } catch (error) {
                console.error("Error fetching history:", error);
            } finally {
                setIsLoading(false);
            }
        };

        if (user?.email) {
            fetchHistory();
        } else {
            // If user is not immediately available, we might want to wait a bit.
            const timer = setTimeout(() => setIsLoading(false), 2000);
            return () => clearTimeout(timer);
        }
    }, [user?.email]);

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center h-full min-h-[50vh]">
                <div className="w-12 h-12 border-4 border-[#5D7DF3] border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-[#110028] font-medium">Loading your history...</p>
            </div>
        );
    }

    if (rides.length === 0) {
        return (
            <div className="flex flex-col h-full flex-1">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-[#110028] mb-2">History</h1>
                    <p className="text-[#110028] font-medium text-sm">View your complete recovery history</p>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                    <p>No completed rides found.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full flex-1">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-[#110028] mb-2">History</h1>
                <p className="text-[#110028] font-medium text-sm">View your complete recovery history</p>
            </div>

            <div className="flex-1 space-y-4">
                {rides.map((ride) => (
                    <div
                        key={ride._id}
                        className="bg-white border border-[#5D7DF3] rounded-2xl p-3 md:p-6 grid grid-cols-2 md:flex md:flex-row justify-between items-start md:items-center gap-4 shadow-sm hover:shadow-md transition-shadow text-left"
                    >

                        <div className="space-y-1 col-span-1 order-1 md:order-none">
                            <h3 className="text-xl font-bold text-[#110028]">{ride.driverName || ride.driverEmail || "Driver"}</h3>
                            <p className="text-gray-500 text-sm">{ride.vehicleType || "Vehicle"}</p>
                            <div className="flex items-center gap-2 text-gray-400 text-sm">
                                <FaMapMarkerAlt />
                                <span className="truncate max-w-[150px]" title={ride.pickup}>{ride.pickup || "Unknown Location"}</span>
                            </div>
                        </div>


                        <div className="space-y-2 min-w-[200px] col-span-2 order-3 md:order-none w-full md:w-auto flex flex-row flex-wrap md:flex-col items-center justify-between md:justify-start md:items-start gap-2 md:gap-0">
                            <div className="flex items-center gap-2 text-gray-500 text-sm">
                                <FaClock className="text-gray-400" />
                                <span>{ride.distance || "N/A"}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-500 text-sm">
                                <FaCalendarAlt className="text-gray-400" />
                                <span>{new Date(ride.createdAt).toLocaleDateString()} {new Date(ride.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                            {ride.recoveryMethod && (
                                <div className="flex items-center gap-2 text-gray-500 text-sm w-full md:w-auto">
                                    <span className="font-bold text-[#5D7DF3]">Method:</span>
                                    <span>{ride.recoveryMethod}</span>
                                </div>
                            )}
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <FaStar
                                        key={star}
                                        className={`text-sm ${star <= (parseFloat(ride.rating) || 5) ? "text-yellow-400" : "text-gray-300"}`} // visual rating only
                                    />
                                ))}
                            </div>
                        </div>


                        <div className="flex flex-col items-end gap-2 col-span-1 order-2 md:order-none">
                            <span className="text-gray-500 text-sm">Cost</span>
                            <span className="text-2xl font-bold text-[#110028]">£{ride.price || "0.00"}</span>
                            <span className="px-4 py-1 rounded-full bg-[#110028] text-white text-xs font-bold whitespace-nowrap">
                                {ride.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

