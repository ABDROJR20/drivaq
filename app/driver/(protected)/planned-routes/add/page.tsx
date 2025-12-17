"use client";

import React, { useState } from "react";
import { FaMapMarkerAlt, FaRegCalendarAlt, FaRegClock } from "react-icons/fa";

import CustomDatePicker from "@/components/book-ride/CustomDatePicker";
import CustomSelect from "@/components/book-ride/CustomSelect";

export default function AddNewRoutePage() {
    const [formData, setFormData] = useState({
        fromLocation: "",
        toLocation: "",
        startDate: "",
        endDate: "",
        time: "",
        returnLoad: null as boolean | null
    });

    const timeOptions = Array.from({ length: 48 }).map((_, i) => {
        const h = Math.floor(i / 2);
        const m = i % 2 === 0 ? "00" : "30";
        const time = `${h.toString().padStart(2, "0")}:${m}`;
        return { value: time, label: time };
    });


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="w-full">
            <h1 className="text-3xl font-bold text-[#110028] mb-8">Add New Route</h1>

            <div className="w-full max-w-4xl space-y-8">

                {/* From / To Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* From */}
                    <div className="flex flex-col gap-2">
                        <label className="text-black font-bold text-lg">From</label>
                        <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <FaMapMarkerAlt />
                            </div>
                            <input
                                type="text"
                                name="fromLocation"
                                value={formData.fromLocation}
                                onChange={handleChange}
                                placeholder="Enter your location"
                                className="w-full bg-[#EBEFFF] border border-[#5D7DF3] rounded-xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                            />
                        </div>
                    </div>

                    {/* To */}
                    <div className="flex flex-col gap-2">
                        <label className="text-black font-bold text-lg">To</label>
                        <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <FaMapMarkerAlt />
                            </div>
                            <input
                                type="text"
                                name="toLocation"
                                value={formData.toLocation}
                                onChange={handleChange}
                                placeholder="Enter your location"
                                className="w-full bg-[#EBEFFF] border border-[#5D7DF3] rounded-xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                            />
                        </div>
                    </div>
                </div>

                {/* Dates Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Start Date */}
                    <div className="w-full">
                        <CustomDatePicker
                            label="Start Date"
                            value={formData.startDate}
                            onChange={(date) => setFormData({ ...formData, startDate: date })}
                            iconSrc="/Assets/date-icon.png"
                        />
                    </div>
                    {/* End Date */}
                    <div className="w-full">
                        <CustomDatePicker
                            label="End Date"
                            value={formData.endDate}
                            onChange={(date) => setFormData({ ...formData, endDate: date })}
                            iconSrc="/Assets/date-icon.png"
                        />
                    </div>
                </div>

                {/* Time Row */}
                <div className="w-full">
                    <CustomSelect
                        label="Time"
                        value={formData.time}
                        onChange={(value) => setFormData({ ...formData, time: value as string })}
                        options={timeOptions}
                        iconSrc="/Assets/time-line.png"
                        placeholder="Select time"
                    />
                </div>

                {/* Return Loads Question */}
                <div className="flex flex-col gap-4">
                    <label className="text-black font-bold text-lg">Are you looking for Return Loads?</label>
                    <div className="flex gap-4">
                        <button
                            onClick={() => setFormData({ ...formData, returnLoad: true })}
                            className={`px-8 py-2 rounded-lg font-bold border transition-colors ${formData.returnLoad === true
                                ? "bg-[#5D7DF3] text-white border-[#5D7DF3]"
                                : "bg-[#EBEFFF] text-black border-[#5D7DF3] hover:bg-blue-100"
                                }`}
                        >
                            Yes
                        </button>
                        <button
                            onClick={() => setFormData({ ...formData, returnLoad: false })}
                            className={`px-8 py-2 rounded-lg font-bold border transition-colors ${formData.returnLoad === false
                                ? "bg-[#5D7DF3] text-white border-[#5D7DF3]"
                                : "bg-[#EBEFFF] text-black border-[#5D7DF3] hover:bg-blue-100"
                                }`}
                        >
                            No
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
