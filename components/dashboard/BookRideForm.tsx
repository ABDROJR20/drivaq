"use client";

import { FaMapMarkerAlt, FaCalendarAlt, FaClock } from "react-icons/fa";

export default function BookRideForm() {
    return (
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-100 h-full">
            <h2 className="text-2xl font-bold text-[#110028] mb-6">Book Your Ride</h2>

            <form className="space-y-6">
                {/* Pickup Location */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#110028]">Pickup Location</label>
                    <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                            <FaMapMarkerAlt />
                        </div>
                        <input
                            type="text"
                            placeholder="Enter your pickup location"
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder-gray-400 text-gray-700"
                        />
                    </div>
                </div>

                {/* Dropoff Location */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#110028]">Dropoff Location</label>
                    <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-red-400">
                            <FaMapMarkerAlt />
                        </div>
                        <input
                            type="text"
                            placeholder="Enter your dropoff location"
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder-gray-400 text-gray-700"
                        />
                    </div>
                </div>

                {/* Date and Time */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-[#110028]">Date</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="mm/dd/yy"
                                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder-gray-400 text-gray-700"
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                                <FaCalendarAlt />
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-[#110028]">Time</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="-- : --"
                                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder-gray-400 text-gray-700"
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                                <FaClock />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    type="button"
                    className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 mt-4"
                >
                    Find a Rider
                </button>
            </form>
        </div>
    );
}
