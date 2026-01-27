"use client";

import { FaStar, FaMapMarkerAlt, FaCalendarAlt, FaClock } from "react-icons/fa";
import { useState, useEffect } from 'react';
import { useUser } from "@/components/UserContext";
import { useCustomerSearch } from "@/components/CustomerSearchContext";
import { formatDateToUK } from "@/lib/dateUtils";

export default function HistoryPage() {
    const { user } = useUser();
    const searchContext = useCustomerSearch();
    const searchTerm = searchContext?.searchTerm || "";
    const [rides, setRides] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [dateFilter, setDateFilter] = useState("All");

    // Rating Modal State
    const [selectedRide, setSelectedRide] = useState<any | null>(null);
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [feedback, setFeedback] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Filter Logic
    const filteredRides = rides.filter(ride => {
        // Search Term Filter
        const matchesSearch = (() => {
            if (!searchTerm) return true;
            const lowerSearch = searchTerm.toLowerCase();
            return (
                (ride.driverName && ride.driverName.toLowerCase().includes(lowerSearch)) ||
                (ride.pickup && ride.pickup.toLowerCase().includes(lowerSearch)) ||
                (ride.vehicleType && ride.vehicleType.toLowerCase().includes(lowerSearch)) ||
                (ride.status && ride.status.toLowerCase().includes(lowerSearch))
            );
        })();

        // Date Filter
        const matchesDate = (() => {
            if (dateFilter === "All") return true;

            const rideDate = new Date(ride.createdAt);
            const now = new Date();
            // Reset time part for accurate day comparison for 'Today'
            const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            const rideDateStart = new Date(rideDate.getFullYear(), rideDate.getMonth(), rideDate.getDate());

            if (dateFilter === "Today") {
                return rideDateStart.getTime() === todayStart.getTime();
            }

            const diffTime = Math.abs(now.getTime() - rideDate.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (dateFilter === "Weekly") {
                return diffDays <= 7;
            }
            if (dateFilter === "Monthly") {
                return diffDays <= 30;
            }
            if (dateFilter === "Yearly") {
                return diffDays <= 365;
            }
            return true;
        })();

        return matchesSearch && matchesDate;
    });

    const submitRating = async () => {
        if (!selectedRide || rating === 0) return;

        setIsSubmitting(true);
        try {
            const res = await fetch('/api/customer/rate-driver', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    jobId: selectedRide._id,
                    rating,
                    feedback
                })
            });

            if (res.ok) {
                // Update local state to reflect rating immediately
                setRides(prev => prev.map(r => r._id === selectedRide._id ? { ...r, customerRating: rating } : r));
                setSelectedRide(null);
                setRating(0);
                setFeedback("");
            } else {
                console.error("Failed to submit rating");
            }
        } catch (error) {
            console.error("Error submitting rating:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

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
                <p className="text-[#110028] dark:text-gray-300 font-medium transition-colors">Loading your history...</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full flex-1 relative">
            <div className="mb-6">
                <h1 className="text-4xl font-bold text-[#110028] dark:text-white mb-2">History</h1>
                <p className="text-[#110028] dark:text-gray-400 font-medium text-sm mb-4">View your complete recovery history</p>

                {/* Date Filter Pills */}
                <div className="flex flex-wrap gap-2">
                    {["All", "Today", "Weekly", "Monthly", "Yearly"].map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setDateFilter(filter)}
                            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${dateFilter === filter
                                ? "bg-[#110028] dark:bg-white text-white dark:text-[#110028] shadow-md"
                                : "bg-white dark:bg-[#1e1e1e] text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/10"
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {filteredRides.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                    <p>No rides found matching your filters.</p>
                </div>
            ) : (
                <div className="flex-1 space-y-4 pb-10">
                    {filteredRides.map((ride) => (
                        <div
                            key={ride._id}
                            className="bg-white dark:bg-[#1e1e1e] border border-[#5D7DF3] dark:border-gray-700 rounded-2xl p-3 md:p-6 grid grid-cols-2 md:flex md:flex-row justify-between items-start md:items-center gap-4 shadow-sm hover:shadow-md transition-all text-left"
                        >
                            <div className="space-y-1 col-span-1 order-1 md:order-none">
                                <h3 className="text-xl font-bold text-[#110028] dark:text-white">{ride.driverName || ride.driverEmail || "Driver"}</h3>
                                <p className="text-gray-500 dark:text-gray-400 text-sm">{ride.vehicleType || "Vehicle"}</p>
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
                                    <span>{formatDateToUK(ride.createdAt)} {new Date(ride.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                {ride.recoveryMethod && (
                                    <div className="flex items-center gap-2 text-gray-500 text-sm w-full md:w-auto">
                                        <span className="font-bold text-[#5D7DF3]">Method:</span>
                                        <span>{ride.recoveryMethod}</span>
                                    </div>
                                )}
                            </div>

                            {/* Rating Section - moved to separate check for better layout control/consistency if needed but kept logic */}
                            <div className="flex flex-col items-end gap-2 col-span-1 order-2 md:order-none">
                                <span className="text-gray-500 dark:text-gray-400 text-sm">Cost</span>
                                <span className="text-2xl font-bold text-[#110028] dark:text-white">£{ride.price || "0.00"}</span>
                                <div className="flex flex-col items-end gap-1">
                                    <span className="px-4 py-1 rounded-full bg-[#110028] dark:bg-[#5D7DF3] text-white text-xs font-bold whitespace-nowrap">
                                        {ride.status}
                                    </span>
                                    <div className="mt-1">
                                        {ride.customerRating ? (
                                            <div className="flex gap-1" title={`You rated: ${ride.customerRating}`}>
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <FaStar
                                                        key={star}
                                                        className={`text-xs ${star <= ride.customerRating ? "text-yellow-400" : "text-gray-300"}`}
                                                    />
                                                ))}
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => setSelectedRide(ride)}
                                                className="text-[10px] font-bold text-[#5D7DF3] border border-[#5D7DF3] px-3 py-1 rounded-full hover:bg-blue-50 transition-colors"
                                            >
                                                Rate Driver
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Rating Modal */}
            {selectedRide && (
                <div className="fixed inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-[#1e1e1e] rounded-[20px] p-6 w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
                        <h2 className="text-2xl font-bold text-[#110028] dark:text-white mb-1">Rate Driver</h2>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">How was your experience with {selectedRide.driverName}?</p>

                        <div className="flex justify-center gap-2 mb-6">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(0)}
                                    onClick={() => setRating(star)}
                                    className="focus:outline-none transition-transform hover:scale-110"
                                >
                                    <FaStar
                                        className={`text-3xl ${(hoverRating || rating) >= star ? "text-yellow-400" : "text-gray-200"}`}
                                    />
                                </button>
                            ))}
                        </div>

                        <textarea
                            className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl mb-6 text-sm text-black dark:text-white focus:ring-2 focus:ring-[#5D7DF3] focus:border-transparent outline-none resize-none bg-gray-50 dark:bg-[#2a2a2a]"
                            placeholder="Write a review (optional)..."
                            rows={3}
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                        />

                        <div className="flex gap-3">
                            <button
                                onClick={() => { setSelectedRide(null); setRating(0); setFeedback(""); }}
                                className="flex-1 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-bold hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={submitRating}
                                disabled={rating === 0 || isSubmitting}
                                className="flex-1 py-3 rounded-xl bg-[#110028] text-white font-bold hover:bg-opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Submitting..." : "Submit Review"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

