"use client";

import React, { useState } from "react";
import { FaMapMarkerAlt, FaRegCalendarAlt, FaRegClock } from "react-icons/fa";
import { useJsApiLoader, Autocomplete, Libraries } from "@react-google-maps/api";

import CustomDatePicker from "@/components/book-ride/CustomDatePicker";
import CustomSelect from "@/components/book-ride/CustomSelect";

import { useRouter } from "next/navigation";
import { useUser } from "@/components/UserContext";
import { toast } from "react-hot-toast";

const libraries: Libraries = ["places"];

export default function AddNewRoutePage() {
    const router = useRouter();
    const { user } = useUser();
    const [loading, setLoading] = useState(false);

    // Autocomplete State
    const [fromAutocomplete, setFromAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
    const [toAutocomplete, setToAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);

    const [formData, setFormData] = useState({
        fromLocation: "",
        toLocation: "",
        startDate: "",
        endDate: "",
        time: "",
        tripType: ""
    });

    const { isLoaded } = useJsApiLoader({
        id: "google-map-script",
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!,
        libraries,
    });

    const timeOptions = Array.from({ length: 48 }).map((_, i) => {
        const h = Math.floor(i / 2);
        const m = i % 2 === 0 ? "00" : "30";
        const time = `${h.toString().padStart(2, "0")}:${m}`;
        return { value: time, label: time };
    });

    const tripTypeOptions = [
        { value: "One Way", label: "One Way" },
        { value: "Return Load", label: "Return Load" }
    ];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const onFromPlaceChanged = () => {
        if (fromAutocomplete) {
            const place = fromAutocomplete.getPlace();
            const address = place.formatted_address || place.name || "";
            setFormData(prev => ({ ...prev, fromLocation: address }));
        }
    };

    const onToPlaceChanged = () => {
        if (toAutocomplete) {
            const place = toAutocomplete.getPlace();
            const address = place.formatted_address || place.name || "";
            setFormData(prev => ({ ...prev, toLocation: address }));
        }
    };

    const handleSubmit = async () => {
        if (!user || !user.email) {
            toast.error("You must be logged in to add a route.");
            return;
        }
        console.log("Submitting route for user email:", user.email);

        const { fromLocation, toLocation, startDate, endDate, time, tripType } = formData;
        if (!fromLocation || !toLocation || !startDate || !endDate || !time || !tripType) {
            toast.error("Please fill in all fields.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch('/api/driver/routes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    driverEmail: user?.email, // Using email as identifier
                    ...formData
                }),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success("Route added successfully!");
                router.push("/driver/planned-routes");
            } else {
                toast.error(data.message || "Failed to add route");
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full">
            <h1 className="text-3xl font-bold text-[#110028] dark:text-white mb-8">Add New Route</h1>

            <div className="w-full text-black dark:text-gray-300 max-w-4xl space-y-8">

                {/* From / To Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* From */}
                    <div className="flex flex-col gap-2">
                        <label className="text-black dark:text-gray-300 font-bold text-lg">From</label>
                        <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10">
                                <FaMapMarkerAlt />
                            </div>
                            {isLoaded ? (
                                <Autocomplete
                                    onLoad={ref => setFromAutocomplete(ref)}
                                    onPlaceChanged={onFromPlaceChanged}
                                >
                                    <input
                                        type="text"
                                        name="fromLocation"
                                        value={formData.fromLocation}
                                        onChange={handleChange}
                                        placeholder="Enter your location"
                                        className="w-full bg-[#EBEFFF] dark:bg-gray-800/50 text-black dark:text-white border border-[#5D7DF3] dark:border-gray-700 rounded-xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 dark:placeholder-gray-500"
                                    />
                                </Autocomplete>
                            ) : (
                                <input
                                    type="text"
                                    placeholder="Loading Maps..."
                                    className="w-full bg-[#EBEFFF] dark:bg-gray-800/50 text-black dark:text-white border border-[#5D7DF3] dark:border-gray-700 rounded-xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 dark:placeholder-gray-500"
                                    disabled
                                />
                            )}
                        </div>
                    </div>

                    {/* To */}
                    <div className="flex flex-col gap-2">
                        <label className="text-black dark:text-gray-300 font-bold text-lg">To</label>
                        <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10">
                                <FaMapMarkerAlt />
                            </div>
                            {isLoaded ? (
                                <Autocomplete
                                    onLoad={ref => setToAutocomplete(ref)}
                                    onPlaceChanged={onToPlaceChanged}
                                >
                                    <input
                                        type="text"
                                        name="toLocation"
                                        value={formData.toLocation}
                                        onChange={handleChange}
                                        placeholder="Enter your location"
                                        className="w-full bg-[#EBEFFF] dark:bg-gray-800/50 text-black dark:text-white border border-[#5D7DF3] dark:border-gray-700 rounded-xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 dark:placeholder-gray-500"
                                    />
                                </Autocomplete>
                            ) : (
                                <input
                                    type="text"
                                    placeholder="Loading Maps..."
                                    className="w-full bg-[#EBEFFF] dark:bg-gray-800/50 text-black dark:text-white border border-[#5D7DF3] dark:border-gray-700 rounded-xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 dark:placeholder-gray-500"
                                    disabled
                                />
                            )}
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

                {/* Trip Type */}
                <div className="w-full">
                    <CustomSelect
                        label="Trip Type"
                        value={formData.tripType}
                        onChange={(value) => setFormData({ ...formData, tripType: value as string })}
                        options={tripTypeOptions}
                        // iconSrc="/Assets/map-icon.png" // Omitted as we don't know the asset
                        placeholder="Select Trip Type"
                    />
                </div>

                {/* Save Button */}
                <div className="flex justify-start pt-4">
                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="bg-[#5D7DF3] dark:bg-white text-white dark:text-[#5D7DF3] font-bold py-3 px-12 rounded-xl hover:bg-blue-600 dark:hover:bg-gray-200 transition-colors shadow-lg shadow-blue-600/20 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? "Saving..." : "Save Route"}
                    </button>
                </div>

            </div>
        </div>
    );
}
