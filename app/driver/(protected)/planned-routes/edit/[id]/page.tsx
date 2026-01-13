"use client";

import React, { useState, useEffect } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

import CustomDatePicker from "@/components/book-ride/CustomDatePicker";
import CustomSelect from "@/components/book-ride/CustomSelect";

import { useRouter, useParams } from "next/navigation";
import { useUser } from "@/components/UserContext";
import { toast } from "react-hot-toast";

export default function EditRoutePage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const { user } = useUser();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [formData, setFormData] = useState({
        fromLocation: "",
        toLocation: "",
        startDate: "",
        endDate: "",
        time: "",
        tripType: ""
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

    useEffect(() => {
        const fetchRoute = async () => {
            try {
                // Since our GET collection API filters by user email, we don't have a direct "GET single route by ID" 
                // that is public, but we can reuse the GET collection and filter or better: create a specific GET /api/driver/routes/[id] 
                // in the same file as PUT/DELETE if easy, OR just fetch all and find (client side) or fetch specifically.
                // Actually, I already created app/api/driver/routes/[id]/route.ts with PUT and DELETE.
                // I should add GET to that file to make this cleaner.
                // For now, let's assume I will add GET to api/driver/routes/[id]/route.ts

                // Oops, I didn't add GET to [id]/route.ts yet. 
                // I will add it in the next step. For now I will write the fetch code assuming it exists.
                const res = await fetch(`/api/driver/routes/${id}`);
                const data = await res.json();

                if (res.ok) {
                    setFormData({
                        fromLocation: data.route.fromLocation,
                        toLocation: data.route.toLocation,
                        startDate: data.route.startDate,
                        endDate: data.route.endDate,
                        time: data.route.time,
                        tripType: data.route.tripType
                    });
                } else {
                    toast.error("Failed to load route details");
                    router.push("/driver/planned-routes");
                }
            } catch (error) {
                console.error(error);
                toast.error("Error loading route");
            } finally {
                setFetching(false);
            }
        };

        if (id) {
            fetchRoute();
        }
    }, [id, router]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleUpdate = async () => {
        const { fromLocation, toLocation, startDate, endDate, time, tripType } = formData;
        if (!fromLocation || !toLocation || !startDate || !endDate || !time || !tripType) {
            toast.error("Please fill in all fields.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`/api/driver/routes/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success("Route updated successfully!");
                router.push("/driver/planned-routes");
            } else {
                toast.error(data.message || "Failed to update route");
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div className="p-8 text-center text-gray-500 dark:text-gray-400">Loading route details...</div>;

    return (
        <div className="w-full text-black dark:text-gray-300">
            <h1 className="text-3xl font-bold text-[#110028] dark:text-white mb-8">Edit Route</h1>

            <div className="w-full max-w-4xl space-y-8">

                {/* From / To Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* From */}
                    <div className="flex flex-col gap-2">
                        <label className="text-black dark:text-gray-300 font-bold text-lg">From</label>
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
                                className="w-full text-black dark:text-white bg-[#EBEFFF] dark:bg-gray-800/50 border border-[#5D7DF3] dark:border-gray-700 rounded-xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 dark:placeholder-gray-500"
                            />
                        </div>
                    </div>

                    {/* To */}
                    <div className="flex flex-col gap-2">
                        <label className="text-black dark:text-gray-300 font-bold text-lg">To</label>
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
                                className="w-full text-black dark:text-white bg-[#EBEFFF] dark:bg-gray-800/50 border border-[#5D7DF3] dark:border-gray-700 rounded-xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 dark:placeholder-gray-500"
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

                {/* Trip Type */}
                <div className="w-full">
                    <CustomSelect
                        label="Trip Type"
                        value={formData.tripType}
                        onChange={(value) => setFormData({ ...formData, tripType: value as string })}
                        options={tripTypeOptions}
                        placeholder="Select Trip Type"
                    />
                </div>

                {/* Save Button */}
                <div className="flex justify-start pt-4">
                    <button
                        onClick={handleUpdate}
                        disabled={loading}
                        className="bg-[#5D7DF3] dark:bg-white text-white dark:text-[#5D7DF3] font-bold py-3 px-12 rounded-xl hover:bg-blue-600 dark:hover:bg-gray-200 transition-colors shadow-lg shadow-blue-600/20 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? "Updating..." : "Update Route"}
                    </button>
                </div>

            </div>
        </div>
    );
}
