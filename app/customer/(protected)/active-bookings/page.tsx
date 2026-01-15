"use client";

import { useState, useEffect } from "react";
import { useUser } from "@/components/UserContext";
import { FaMapMarkerAlt, FaStar, FaCar, FaClock } from "react-icons/fa";
import { BsChatDots } from "react-icons/bs";
import { useNotifications } from "@/components/NotificationProvider";
import Link from "next/link";

export default function ActiveBookingsPage() {
    const { user } = useUser();
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchActiveBookings = async () => {
            if (!user?.email) return;

            try {
                const res = await fetch(`/api/customer/active-bookings?email=${user.email}`);
                if (res.ok) {
                    const data = await res.json();
                    setJobs(data.jobs || []);
                }
            } catch (error) {
                console.error("Error fetching active bookings:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user?.email) {
            fetchActiveBookings();
            // Optional: Poll for updates
            const interval = setInterval(fetchActiveBookings, 10000);
            return () => clearInterval(interval);
        }
    }, [user?.email]);

    const { socket } = useNotifications();

    // Real-time Updates
    useEffect(() => {
        if (!socket) return;

        const handleUpdate = (notif: any) => {
            if (['job_accepted', 'job_started', 'job_completed', 'job_cancelled', 'job_update', 'driver_assigned'].includes(notif.type)) {
                console.log("[ActiveBookings] Real-time update received:", notif.type);
                // Define fetchActiveBookings inside or move it outside. 
                // Since it's inside the other useEffect, we can't call it directly. 
                // We should refactor fetching logic or duplicate it slightly/move it up.
                // Refactoring is cleaner.

                // Triggering a re-fetch manually
                if (user?.email) {
                    fetch(`/api/customer/active-bookings?email=${user.email}`)
                        .then(res => res.json())
                        .then(data => setJobs(data.jobs || []))
                        .catch(err => console.error(err));
                }
            }
        };

        socket.on('notification', handleUpdate);
        return () => {
            socket.off('notification', handleUpdate);
        };
    }, [socket, user?.email]);

    const getStatusColor = (status: string) => {
        switch (status) {
            case "ACCEPTED": return "bg-[#110028] text-white";
            case "IN_PROGRESS": return "bg-[#5D7DF3] text-white";
            case "ARRIVED": return "bg-purple-600 text-white";
            case "EN_ROUTE": return "bg-blue-500 text-white";
            case "AVAILABLE": return "bg-gray-400 text-white";
            default: return "bg-gray-200 text-gray-600";
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center p-12">
                <div className="w-12 h-12 border-4 border-[#5D7DF3] border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-[#110028] dark:text-gray-300 font-medium transition-colors">Loading active bookings...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-[#110028] dark:text-white">Active Bookings</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">Track your current recovery requests</p>
            </div>

            {jobs.length === 0 ? (
                <div className="bg-white dark:bg-[#1e1e1e] rounded-[32px] p-12 text-center shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center transition-colors">
                    <div className="w-20 h-20 bg-gray-50 dark:bg-[#2a2a2a] rounded-full flex items-center justify-center mb-6 text-gray-300 dark:text-gray-500 text-4xl">
                        <FaCar />
                    </div>
                    <h2 className="text-xl font-bold text-[#110028] dark:text-white mb-2">No Active Bookings</h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">You don't have any recovery jobs in progress right now.</p>
                    <Link href="/customer/booking" className="bg-[#5D7DF3] text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20">
                        Book Recovery
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                    {jobs.map((job) => (
                        <div key={job._id} className="bg-white dark:bg-[#1e1e1e] rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all relative overflow-hidden">
                            {/* Status Badge */}
                            <div className="flex justify-between items-start mb-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(job.status)}`}>
                                    {job.status.replace('_', ' ')}
                                </span>
                                <span className="font-bold text-lg text-[#110028] dark:text-white">£{job.price}</span>
                            </div>

                            {/* Driver Info or Pending State */}
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-[#2a2a2a] flex items-center justify-center overflow-hidden shrink-0 border border-gray-200 dark:border-gray-600">
                                    <span className="text-xl text-gray-400 font-bold">
                                        {job.driverName ? job.driverName.charAt(0).toUpperCase() : "?"}
                                    </span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#110028] dark:text-white text-lg">
                                        {job.driverName !== 'Pending Assignment' ? job.driverName : "Searching for Driver..."}
                                    </h3>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                        {job.vehicleType} • {job.distance || "0 miles"}
                                    </p>
                                </div>
                            </div>

                            {/* Locations */}
                            <div className="space-y-4 mb-6 relative pl-4 border-l-2 border-dashed border-gray-200 dark:border-gray-700 ml-2">
                                <div className="relative">
                                    <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-[#5D7DF3] ring-4 ring-white dark:ring-[#1e1e1e]"></div>
                                    <p className="text-xs text-gray-400 font-medium mb-0.5">PICKUP</p>
                                    <p className="text-sm font-bold text-[#110028] dark:text-white line-clamp-2" title={job.pickup}>{job.pickup}</p>
                                </div>
                                <div className="relative">
                                    <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-[#110028] dark:bg-white ring-4 ring-white dark:ring-[#1e1e1e]"></div>
                                    <p className="text-xs text-gray-400 font-medium mb-0.5">DROPOFF</p>
                                    <p className="text-sm font-bold text-[#110028] dark:text-white line-clamp-2" title={job.dropoff}>{job.dropoff}</p>
                                </div>
                            </div>

                            {/* Tracking Button */}
                            {(job.status === 'ACCEPTED' || job.status === 'EN_ROUTE' || job.status === 'ARRIVED' || job.status === 'IN_PROGRESS') ? (
                                <Link
                                    href={`/customer/track/${job._id}`}
                                    className="w-full bg-[#110028] dark:bg-white text-white dark:text-[#110028] font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-black dark:hover:bg-gray-200 transition-colors"
                                >
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                    Track Live Location
                                </Link>
                            ) : (
                                <div className="flex gap-2">
                                    <div className="flex-1 bg-gray-100 dark:bg-[#2a2a2a] text-gray-400 dark:text-gray-500 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed">
                                        <FaClock className="text-sm" />
                                        Waiting for Driver
                                    </div>
                                    <Link
                                        href={`/customer/booking?editJobId=${job._id}`}
                                        className="px-6 bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 font-bold rounded-xl flex items-center justify-center hover:bg-orange-200 dark:hover:bg-orange-900/40 transition-colors"
                                    >
                                        Edit
                                    </Link>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
