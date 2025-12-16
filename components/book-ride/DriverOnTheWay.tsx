"use client";

import Image from "next/image";
import { FaClock, FaPhoneAlt, FaMapMarkerAlt, FaTimes, FaCheck } from "react-icons/fa";
import { useState, useEffect } from "react";

interface DriverOnTheWayProps {
    driver: any;
    pickup: string;
    dropoff: string;
    fare: string;
}

export default function DriverOnTheWay({ driver, pickup, dropoff, fare }: DriverOnTheWayProps) {
    const [isCompleted, setIsCompleted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsCompleted(true);
        }, 10000); // 10 seconds

        return () => clearTimeout(timer);
    }, []);

    if (!driver) return null;

    if (isCompleted) {
        return (
            <div className="flex flex-col h-full relative">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-[#110028]">Recovery has been Completed</h1>
                </div>
                <div className="flex flex-col md:flex-row gap-8 flex-1 min-h-0">
                    {/* Left Card */}
                    <div className="w-full md:w-[400px] border border-[#5D7DF3] rounded-3xl p-8 bg-[#EBEFFF]/50 flex flex-col gap-6 shrink-0 h-full overflow-y-auto">
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-bold text-[#110028]">Distance Town:</span>
                                <span className="text-lg text-[#110028]">4km</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-bold text-[#110028]">Duration:</span>
                                <span className="text-lg text-[#110028]">4hours 30minutes</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-bold text-[#110028]">Cost:</span>
                                <span className="text-lg text-[#110028]">£{fare}</span>
                            </div>
                        </div>

                        <div className="flex-1 flex flex-col gap-2">
                            <label className="text-lg font-bold text-[#110028]">Recovery Review:</label>
                            <textarea
                                placeholder="write a review...."
                                className="w-full h-40 md:h-full p-4 rounded-xl border border-[#5D7DF3] bg-[#E0E7FF]/50 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                            />
                        </div>
                    </div>

                    {/* Right Map */}
                    <div className="flex-1 bg-[#5D7DF3]/20 rounded-3xl overflow-hidden relative min-h-[300px] border border-[#5D7DF3]">
                        <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=London&zoom=13&size=600x600&maptype=roadmap&sensor=false')] bg-cover bg-center opacity-50 grayscale mix-blend-multiply"></div>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <FaMapMarkerAlt className="text-6xl text-black drop-shadow-lg mb-2" />
                            <span className="text-3xl font-bold text-black drop-shadow-md">Arrived</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full relative">
            <div className="mb-6 flex justify-between items-start">
                <h1 className="text-3xl font-bold text-[#110028]">Active Recovery Status</h1>

                {/* Toast Notification */}
                <div className="bg-[#110028] text-white px-6 py-4 rounded-2xl flex items-center gap-4 shadow-xl z-20 max-w-sm animate-fade-in-down">
                    <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center shrink-0">
                        <FaCheck className="text-white text-sm" />
                    </div>
                    <span className="font-medium text-sm md:text-base">Your driver has accept this job</span>
                    <button className="text-white hover:text-gray-300 ml-2"><FaTimes /></button>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 flex-1 min-h-0">
                {/* Left Card */}
                <div className="w-full md:w-[400px] border border-[#5D7DF3] rounded-3xl p-8 bg-[#EBEFFF]/50 flex flex-col gap-8 shrink-0 overflow-y-auto">
                    <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-full overflow-hidden relative shrink-0">
                            <Image src={driver.image} alt={driver.name} fill className="object-cover" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-[#110028]">{driver.name}</h2>
                            <p className="text-[#110028] font-bold text-sm">Vehicle: <span className="font-normal">Recovery truck</span></p>
                            <p className="text-[#110028] font-bold text-sm">Vehicle Reg No: <span className="font-normal">442545</span></p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <FaPhoneAlt className="text-[#110028]" />
                                <span className="text-xl font-bold text-[#110028]">Phone Number</span>
                            </div>
                            <p className="pl-8 text-[#110028] font-medium">{driver.phone || "+44-265532"}</p>
                        </div>

                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <FaMapMarkerAlt className="text-[#110028]" />
                                <span className="text-xl font-bold text-[#110028]">Pickup</span>
                            </div>
                            <p className="pl-8 text-[#110028] font-medium break-words">{pickup}</p>
                        </div>

                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <FaMapMarkerAlt className="text-red-600" />
                                <span className="text-xl font-bold text-[#110028]">Dropoff</span>
                            </div>
                            <p className="pl-8 text-[#110028] font-medium break-words">{dropoff}</p>
                        </div>

                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <FaClock className="text-[#110028]" />
                                <span className="text-xl font-bold text-[#110028]">ETA countdown</span>
                            </div>
                            <p className="pl-8 text-[#110028] font-medium">4hour 30minutes</p>
                        </div>
                    </div>
                </div>

                {/* Right Map */}
                <div className="flex-1 bg-[#5D7DF3]/20 rounded-3xl overflow-hidden relative min-h-[300px] border border-[#5D7DF3]">
                    {/* Placeholder for Map - In a real app, Google Maps would go here */}
                    <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=London&zoom=13&size=600x600&maptype=roadmap&sensor=false')] bg-cover bg-center opacity-50 grayscale mix-blend-multiply"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <FaMapMarkerAlt className="text-6xl text-black drop-shadow-lg mb-2" />
                        <span className="text-3xl font-bold text-black drop-shadow-md">Live Map View</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
