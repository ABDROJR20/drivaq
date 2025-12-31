"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FaStar, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import { useUser } from "@/components/UserContext";
import { useDriverSearch } from "@/components/DriverSearchContext";

export default function HistoryPage() {
    const { user } = useUser();
    const { searchTerm } = useDriverSearch();
    const [historyJobs, setHistoryJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchHistory = async () => {
        if (!user || !user.email) return;

        try {
            const res = await fetch(`/api/driver/jobs?email=${encodeURIComponent(user.email)}`);
            const data = await res.json();

            if (res.ok && data.jobs) {
                // Filter for history statuses
                const history = data.jobs.filter((job: any) =>
                    ['COMPLETED', 'CANCELLED', 'DECLINED'].includes(job.status)
                );
                setHistoryJobs(history);
            }
        } catch (error) {
            console.error("Failed to fetch history:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, [user]);

    // Filter Logic
    const filteredHistory = historyJobs.filter(job => {
        if (!searchTerm) return true;
        const lowerTerm = searchTerm.toLowerCase().trim();
        if (!lowerTerm) return true;

        const priceStr = job.price ? job.price.toString() : '';
        const displayPrice = `£${priceStr}`;

        // Use fallbacks consistent with UI rendering
        const title = (job.title || "Recovery Job").toLowerCase();
        const customerName = (job.customerName || "Customer").toLowerCase();
        const company = (job.company || "").toLowerCase();
        const pickup = (job.pickup || "").toLowerCase();
        const dropoff = (job.dropoff || "").toLowerCase();
        const vehicleType = (job.vehicleType || "").toLowerCase();
        const reg = (job.reg || "").toLowerCase();
        const status = (job.status || "").toLowerCase().replace('_', ' ');
        // Additional fields
        const time = (job.time || "").toLowerCase();
        const distance = (job.distance || "").toLowerCase();
        const email = (job.customerEmail || "").toLowerCase();

        return (
            title.includes(lowerTerm) ||
            company.includes(lowerTerm) ||
            customerName.includes(lowerTerm) ||
            pickup.includes(lowerTerm) ||
            dropoff.includes(lowerTerm) ||
            vehicleType.includes(lowerTerm) ||
            reg.includes(lowerTerm) ||
            status.includes(lowerTerm) ||
            priceStr.toLowerCase().includes(lowerTerm) ||
            displayPrice.toLowerCase().includes(lowerTerm) ||
            time.includes(lowerTerm) ||
            distance.includes(lowerTerm) ||
            email.includes(lowerTerm)
        );
    });

    if (loading) {
        return <div className="p-8 text-center text-[#110028]">Loading history...</div>;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-[#110028] mb-6">History</h1>

            {filteredHistory.length === 0 ? (
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm min-h-[400px] flex items-center justify-center">
                    <p className="text-gray-500">
                        {searchTerm ? "No history matches your search." : "No history available yet."}
                    </p>
                </div>
            ) : (
                <div className="space-y-6">
                    {filteredHistory.map((job, index) => (
                        <div key={job._id || index} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm opacity-80 hover:opacity-100 transition-opacity">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-[#110028]">{job.customerName || "Customer"}</h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${job.status === 'COMPLETED' ? 'bg-green-100 text-green-600' :
                                            job.status === 'CANCELLED' ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
                                            }`}>
                                            {job.status}
                                        </span>
                                        <span className="text-xs text-gray-400">{job.title}</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-xl font-bold text-[#110028]">£{job.price}</p>
                                    <div className="flex items-center justify-end gap-1 text-gray-400 text-xs mt-1">
                                        <FaCalendarAlt />
                                        <span>{job.date || "N/A"}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3 relative">
                                <div className="absolute left-[9px] top-2 bottom-5 w-[1px] bg-gray-200 -z-10"></div>
                                <div className="flex items-start gap-3">
                                    <div className="w-5 flex justify-center mt-0.5"><FaMapMarkerAlt className="text-gray-400 text-sm" /></div>
                                    <p className="text-xs text-gray-500">{job.pickup}</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-5 flex justify-center mt-0.5"><FaMapMarkerAlt className="text-gray-400 text-sm" /></div>
                                    <p className="text-xs text-gray-500">{job.dropoff}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
