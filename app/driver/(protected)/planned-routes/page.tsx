"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FaMapMarkerAlt, FaEdit, FaTrash, FaRegCalendarAlt, FaRegClock, FaRoute, FaPaperclip } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import { useUser } from "@/components/UserContext";
import { toast } from "react-hot-toast";
import CustomDatePicker from "@/components/book-ride/CustomDatePicker";
import CustomSelect from "@/components/book-ride/CustomSelect";
import { formatDateToUK } from "@/lib/dateUtils";

interface Route {
    _id: string;
    fromLocation: string;
    toLocation: string;
    startDate: string;
    endDate: string;
    time: string;
    tripType: string;
    status?: string;
}

export default function PlannedRoutesPage() {
    const { user } = useUser();
    const [routes, setRoutes] = useState<Route[]>([]);
    const [loading, setLoading] = useState(true);

    // Edit Modal State
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingRoute, setEditingRoute] = useState<Route | null>(null);
    const [updateLoading, setUpdateLoading] = useState(false);

    // Delete Modal State
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [routeToDelete, setRouteToDelete] = useState<string | null>(null);

    // Options for Selects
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

    const fetchRoutes = async () => {
        if (!user?.email) return;

        try {
            const res = await fetch(`/api/driver/routes?email=${user.email}`);
            const data = await res.json();
            if (res.ok) {
                setRoutes(data.routes);
            }
        } catch (error) {
            console.error("Failed to fetch routes", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRoutes();
    }, [user?.email]);

    const handleDelete = (id: string) => {
        setRouteToDelete(id);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (!routeToDelete) return;

        try {
            const res = await fetch(`/api/driver/routes/${routeToDelete}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                toast.success("Route deleted successfully");
                fetchRoutes();
                setIsDeleteModalOpen(false);
                setRouteToDelete(null);
            } else {
                toast.error("Failed to delete route");
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        }
    };

    const handleEditClick = (route: Route) => {
        // Format dates to YYYY-MM-DD for the input
        const formattedRoute = {
            ...route,
            startDate: route.startDate ? route.startDate.split('T')[0] : '',
            endDate: route.endDate ? route.endDate.split('T')[0] : ''
        };
        setEditingRoute(formattedRoute);
        setIsEditModalOpen(true);
    };

    const handleEditChange = (field: string, value: string) => {
        if (editingRoute) {
            setEditingRoute({ ...editingRoute, [field]: value });
        }
    };

    const handleUpdate = async () => {
        if (!editingRoute) return;

        const { fromLocation, toLocation, startDate, endDate, time, tripType } = editingRoute;
        if (!fromLocation || !toLocation || !startDate || !endDate || !time || !tripType) {
            toast.error("Please fill in all fields.");
            return;
        }

        setUpdateLoading(true);
        try {
            const res = await fetch(`/api/driver/routes/${editingRoute._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fromLocation, toLocation, startDate, endDate, time, tripType
                }),
            });

            if (res.ok) {
                toast.success("Route updated successfully!");
                setIsEditModalOpen(false);
                setEditingRoute(null);
                fetchRoutes(); // Refresh list
            } else {
                const data = await res.json();
                toast.error(data.message || "Failed to update route");
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        } finally {
            setUpdateLoading(false);
        }
    };

    // Helper to format date
    const formatDate = (dateString: string) => {
        if (!dateString) return "N/A";
        return formatDateToUK(dateString);
    };

    return (
        <div className="w-full relative">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <h1 className="text-3xl font-bold text-[#110028] dark:text-white">Planned Routes</h1>
                <Link href="/driver/planned-routes/add">
                    <button className="bg-[#5D7DF3] text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors shadow-lg">
                        Add Planned Routes
                    </button>
                </Link>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {loading ? (
                    <p className="text-gray-500 dark:text-gray-400">Loading routes...</p>
                ) : routes.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400">No planned routes found.</p>
                ) : (
                    routes.map((route) => (
                        <div key={route._id} className="bg-white dark:bg-[#1a1a1a] rounded-[32px] p-6 border border-blue-100 dark:border-gray-800 shadow-sm relative">
                            {/* Card Header */}
                            <div className="flex justify-between items-start mb-4 gap-4">
                                <div className="flex items-start gap-2 max-w-[70%]">
                                    <FaMapMarkerAlt className="text-[#110028] dark:text-white text-lg mt-1 shrink-0" />
                                    <h3 className="text-[#110028] dark:text-white font-bold text-lg wrap-break-word line-clamp-2 leading-tight">
                                        {route.fromLocation} to {route.toLocation}
                                    </h3>
                                </div>
                                <div className="flex gap-3 shrink-0">
                                    <button
                                        onClick={() => handleEditClick(route)}
                                        className="text-black dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-1"
                                    >
                                        <FaEdit size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(route._id)}
                                        className="text-black dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1"
                                    >
                                        <FaTrash size={18} />
                                    </button>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="space-y-3">
                                {/* Date */}
                                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                                    <FaRegCalendarAlt />
                                    <span>Start: {formatDate(route.startDate)}</span>
                                    <span className="mx-1"></span>
                                    <FaRegCalendarAlt />
                                    <span>End: {formatDate(route.endDate)}</span>
                                </div>

                                {/* Time */}
                                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                                    <FaRegClock />
                                    <span>{route.time}</span>
                                </div>

                                {/* Trip Type */}
                                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                                    <FaRoute />
                                    <span>Trip Type: {route.tripType}</span>
                                </div>

                                {/* Status */}
                                <div className="flex items-center gap-2 text-sm mt-2">
                                    <FaPaperclip className="text-gray-400" />
                                    <span className="text-gray-500 dark:text-gray-400">Status: </span>
                                    <span className="font-bold text-green-600 dark:text-green-400">
                                        Active
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Edit Modal */}
            {isEditModalOpen && editingRoute && (
                <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm">
                    <div className="flex min-h-full items-center justify-center p-4">
                        <div className="bg-white dark:bg-[#1a1a1a] rounded-[20px] p-6 md:p-8 w-full max-w-2xl relative shadow-2xl border border-gray-100 dark:border-gray-800">
                            <button
                                onClick={() => setIsEditModalOpen(false)}
                                className="absolute right-4 top-4 w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors z-10"
                            >
                                <FiX size={20} />
                            </button>

                            <h2 className="text-2xl font-bold text-[#110028] dark:text-white mb-6">Edit Route</h2>

                            <div className="space-y-6">
                                {/* From / To Row */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-black dark:text-gray-300 font-bold">From</label>
                                        <input
                                            type="text"
                                            value={editingRoute.fromLocation}
                                            onChange={(e) => handleEditChange('fromLocation', e.target.value)}
                                            className="w-full bg-[#EBEFFF] dark:bg-gray-800/50 text-black dark:text-white border border-[#5D7DF3] dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 dark:placeholder-gray-500"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-black dark:text-gray-300 font-bold">To</label>
                                        <input
                                            type="text"
                                            value={editingRoute.toLocation}
                                            onChange={(e) => handleEditChange('toLocation', e.target.value)}
                                            className="w-full bg-[#EBEFFF] dark:bg-gray-800/50 text-black dark:text-white border border-[#5D7DF3] dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 dark:placeholder-gray-500"
                                        />
                                    </div>
                                </div>

                                {/* Dates Row */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="w-full">
                                        <CustomDatePicker
                                            label="Start Date"
                                            value={editingRoute.startDate}
                                            onChange={(date) => handleEditChange('startDate', date)}
                                            iconSrc="/Assets/date-icon.png"
                                        />
                                    </div>
                                    <div className="w-full">
                                        <CustomDatePicker
                                            label="End Date"
                                            value={editingRoute.endDate}
                                            onChange={(date) => handleEditChange('endDate', date)}
                                            iconSrc="/Assets/date-icon.png"
                                        />
                                    </div>
                                </div>

                                {/* Time & Trip Type */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="w-full">
                                        <CustomSelect
                                            label="Time"
                                            value={editingRoute.time}
                                            onChange={(value) => handleEditChange('time', value as string)}
                                            options={timeOptions}
                                            iconSrc="/Assets/time-line.png"
                                            placeholder="Select time"
                                        />
                                    </div>
                                    <div className="w-full">
                                        <CustomSelect
                                            label="Trip Type"
                                            value={editingRoute.tripType}
                                            onChange={(value) => handleEditChange('tripType', value as string)}
                                            options={tripTypeOptions}
                                            placeholder="Select Trip Type"
                                        />
                                    </div>
                                </div>

                                {/* Update Button */}
                                <div className="flex justify-end pt-4">
                                    <button
                                        onClick={handleUpdate}
                                        disabled={updateLoading}
                                        className="bg-[#5D7DF3] dark:bg-white text-white dark:text-[#5D7DF3] font-bold py-3 px-8 rounded-xl hover:bg-blue-600 dark:hover:bg-gray-200 transition-colors shadow-lg shadow-blue-600/20 disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {updateLoading ? "Updating..." : "Update Route"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {isDeleteModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-[#1a1a1a] rounded-[20px] p-8 w-full max-w-md relative shadow-2xl text-center border border-gray-100 dark:border-gray-800">
                        <button
                            onClick={() => setIsDeleteModalOpen(false)}
                            className="absolute right-4 top-4 w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors z-10"
                        >
                            <FiX size={20} />
                        </button>

                        <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <FaTrash className="text-red-500 dark:text-red-400 text-2xl" />
                        </div>

                        <h2 className="text-2xl font-bold text-[#110028] dark:text-white mb-2">Delete Route?</h2>
                        <p className="text-gray-500 dark:text-gray-400 mb-8">
                            Are you sure you want to delete this planned route? This action cannot be undone.
                        </p>

                        <div className="flex gap-4 justify-center">
                            <button
                                onClick={() => setIsDeleteModalOpen(false)}
                                className="px-6 py-3 rounded-xl font-bold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex-1"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="px-6 py-3 rounded-xl font-bold text-white bg-red-500 hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30 flex-1"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
