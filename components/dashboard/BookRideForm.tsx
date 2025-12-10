"use client";

import { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import CustomDatePicker from "@/components/book-ride/CustomDatePicker";
import CustomSelect from "@/components/book-ride/CustomSelect";

export default function BookRideForm() {
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");

    // Generate time slots (every 30 mins)
    const timeOptions = Array.from({ length: 48 }, (_, i) => {
        const h = Math.floor(i / 2);
        const m = i % 2 === 0 ? "00" : "30";
        const label = `${h.toString().padStart(2, "0")}:${m}`;
        return { value: label, label: label };
    });

    return (
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-100 h-full">
            <h2 className="text-2xl font-bold text-[#110028] mb-6">Book Your Ride</h2>

            <form className="space-y-6">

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

                <div className="grid grid-cols-2 gap-4">
                    <CustomDatePicker
                        value={date}
                        onChange={setDate}
                        label="Date"
                    />
                    <CustomSelect
                        value={time}
                        onChange={(val) => setTime(val as string)}
                        options={timeOptions}
                        label="Time"
                        iconSrc="/Assets/timer.png"
                    />
                </div>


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
