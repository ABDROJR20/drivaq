"use client";

import { FaClock, FaCalendarAlt, FaStar, FaMapMarkerAlt } from "react-icons/fa";

interface DriverOnTheWayProps {
    driver: any;
    pickup: string;
    dropoff: string;
    fare: string;
    jobStatus: string;
    recoveryMethod?: string;
    date?: string;
    time?: string;
    vehicleType?: string;
    vehicleColor?: string;
    distance?: string;
    onChat?: () => void;
    onEdit?: () => void;
    onCancel?: () => void;
}

export default function DriverOnTheWay({ driver, pickup, dropoff, fare, jobStatus, recoveryMethod, date, time, vehicleType, vehicleColor, distance, onChat, onCancel, onEdit }: DriverOnTheWayProps) {

    const isAccepted = jobStatus === 'ACCEPTED' || jobStatus === 'IN_PROGRESS';
    const isCompleted = jobStatus === 'COMPLETED';

    const getStatusText = () => {
        if (isCompleted) return "COMPLETED";
        if (isAccepted) return "IN PROGRESS";
        return "PENDING";
    };

    const getStatusColor = () => {
        if (isCompleted) return "bg-[#110028] text-white";
        if (isAccepted) return "bg-[#5D7DF3] text-white";
        return "bg-gray-400 text-white";
    };

    // Format date specifically if it's an ISO string, otherwise just show it
    const formattedDate = date ? (date.includes('T') ? new Date(date).toLocaleDateString() : date) : new Date().toLocaleDateString();

    // Use provided time or current formatted time
    const displayTime = time || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <div className="w-full">
            <h2 className="text-xl md:text-2xl font-bold text-[#110028] dark:text-white mb-4">
                {isAccepted ? "Active Job" : "Job Status"}
            </h2>

            <div className="bg-white dark:bg-[#1e1e1e] border border-[#5D7DF3] dark:border-gray-700 rounded-2xl p-4 md:p-6 grid grid-cols-1 md:flex md:flex-row justify-between items-start md:items-center gap-6 shadow-sm transition-colors">

                {/* Left: Driver & Vehicle Info */}
                <div className="space-y-2 col-span-1 min-w-[200px]">
                    <h3 className="text-xl font-bold text-[#110028] dark:text-white">
                        {isAccepted ? (driver.name || "Driver Assigned") : "Searching for Driver..."}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm capitalize">
                        {isAccepted ? "Recovery Truck" : `${vehicleColor || ""} ${vehicleType || "Vehicle"}`}
                    </p>
                    <div className="flex items-start md:items-center gap-2 text-gray-400 text-sm">
                        <FaMapMarkerAlt className="shrink-0 mt-1 md:mt-0" />
                        <span className="line-clamp-2 md:truncate md:max-w-[200px]" title={pickup}>{pickup || "Unknown Location"}</span>
                    </div>
                </div>

                {/* Center: Trip Details */}
                <div className="space-y-2 min-w-[200px] w-full md:w-auto flex flex-col items-start gap-1">
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                        <FaClock className="text-gray-400" />
                        <span>{distance || "Pending..."}</span>
                    </div>
                    {recoveryMethod && (
                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                            <span className="font-bold text-[#5D7DF3]">Method:</span>
                            <span>{recoveryMethod}</span>
                        </div>
                    )}
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                        <FaCalendarAlt className="text-gray-400" />
                        <span>{formattedDate} {displayTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <FaStar
                                    key={star}
                                    className={`text-sm ${star <= Math.round(driver.rating || 0) ? "text-yellow-400" : "text-gray-300"}`}
                                />
                            ))}
                        </div>
                        {(driver.rating > 0) && (
                            <span className="text-xs font-bold text-gray-500">
                                {Number(driver.rating).toFixed(1)}
                            </span>
                        )}
                    </div>
                </div>

                {/* Right: Cost & Status */}
                <div className="flex flex-col items-end gap-2 col-span-1 ml-auto w-full md:w-auto">
                    <span className="text-gray-500 dark:text-gray-400 text-sm">Cost</span>
                    <span className="text-2xl font-bold text-[#110028] dark:text-white">£{fare || "85.00"}</span>
                    <span className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase ${getStatusColor()}`}>
                        {getStatusText()}
                    </span>
                    {isAccepted && onChat && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onChat();
                            }}
                            className="mt-2 px-4 py-2 rounded-lg bg-[#5D7DF3] text-white text-xs font-bold hover:bg-blue-600 transition-colors w-full md:w-auto"
                        >
                            Chat with Driver
                        </button>
                    )}

                    {onEdit && !isAccepted && !isCompleted && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onEdit();
                            }}
                            className="mt-2 px-4 py-2 rounded-lg bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 text-xs font-bold hover:bg-orange-200 dark:hover:bg-orange-900/60 transition-colors w-full md:w-auto"
                        >
                            Edit Booking
                        </button>
                    )}

                    {onCancel && !isCompleted && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onCancel();
                            }}
                            className="mt-2 px-4 py-2 rounded-lg bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 text-xs font-bold hover:bg-red-200 dark:hover:bg-red-900/60 transition-colors w-full md:w-auto"
                        >
                            Cancel Booking
                        </button>
                    )}
                </div>
            </div>
        </div >
    );
}
