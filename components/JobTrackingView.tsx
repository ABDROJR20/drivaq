"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FaChevronLeft, FaCommentDots, FaMapMarkerAlt, FaCheckCircle, FaRoute, FaTruckLoading, FaFlagCheckered, FaPoundSign, FaExclamationTriangle } from "react-icons/fa";
import { GoogleMap, useJsApiLoader, Marker, Libraries } from "@react-google-maps/api";

const libraries: Libraries = ["places"];
import DriverChatInterface from "./DriverChatInterface";
import { useUser } from "./UserContext";
import { useNotifications } from "./NotificationProvider";

interface JobTrackingViewProps {
    job: any;
    onClose: () => void;
    onRefresh?: () => void;
}

const STEPS = [
    { id: 'ACCEPTED', label: 'Job Accepted', icon: FaCheckCircle },
    { id: 'EN_ROUTE', label: 'En Route', icon: FaRoute },
    { id: 'ARRIVED', label: 'Arrived', icon: FaMapMarkerAlt },
    { id: 'IN_PROGRESS', label: 'Recovery Started', icon: FaTruckLoading },
    { id: 'COMPLETED', label: 'Job Completed', icon: FaFlagCheckered },
];

export default function JobTrackingView({ job, onClose, onRefresh }: JobTrackingViewProps) {
    // Mock local state for UI demonstration since backend is not to be touched
    const [currentStatus, setCurrentStatus] = useState(job.status || 'ACCEPTED');
    const [showPriceModal, setShowPriceModal] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [newPrice, setNewPrice] = useState(job.price?.toString() || "");
    const [driverLocation, setDriverLocation] = useState<{ lat: number, lng: number } | null>(null);
    const { socket } = useNotifications();
    const { user } = useUser();

    const { isLoaded } = useJsApiLoader({
        id: "google-map-script",
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!,
        libraries,
    });

    const [gpsError, setGpsError] = useState<string | null>(null);

    // Live Tracking Logic
    useEffect(() => {
        if (!socket || !job?._id) return;

        // Join the job room primarily for chat/notifications, but good practice
        socket.emit('join_job', job._id);

        // Only track when en-route or in-progress
        const isTracking = currentStatus === 'EN_ROUTE' || currentStatus === 'IN_PROGRESS';

        if (!isTracking) return;

        console.log('[LiveTracking] Starting location updates for job:', job._id);
        setGpsError(null);

        let watchId: number;

        if ("geolocation" in navigator) {
            watchId = navigator.geolocation.watchPosition(
                (position) => {
                    const { latitude, longitude, heading } = position.coords;
                    console.log(`[LiveTracking] Update: ${latitude}, ${longitude}, Heading: ${heading}`);
                    setGpsError(null);
                    setDriverLocation({ lat: latitude, lng: longitude });

                    socket.emit('update_location', {
                        jobId: job._id,
                        lat: latitude,
                        lng: longitude,
                        heading: heading || 0
                    });
                },
                (error) => {
                    console.error('[LiveTracking] Error:', error);
                    let errMsg = "Unknown GPS error";
                    switch (error.code) {
                        case error.PERMISSION_DENIED: errMsg = "GPS Permission denied. Please enable location services."; break;
                        case error.POSITION_UNAVAILABLE: errMsg = "Location information is unavailable."; break;
                        case error.TIMEOUT: errMsg = "The request to get user location timed out."; break;
                    }
                    setGpsError(errMsg);
                },
                { enableHighAccuracy: true, maximumAge: 0, timeout: 5000 }
            );
        } else {
            setGpsError("Geolocation is not supported by this browser.");
        }

        return () => {
            if (watchId) navigator.geolocation.clearWatch(watchId);
            console.log('[LiveTracking] Stopped tracking for job:', job._id);
        };
    }, [currentStatus, socket, job?._id]);

    useEffect(() => {
        console.log('[JobTrackingView] Initialized with job:', job);
        console.log('[JobTrackingView] Current Status:', job.status);
        console.log('[JobTrackingView] Customer Email:', job.customerEmail);
    }, [job]);

    console.log(job);

    const [isChatOpen, setIsChatOpen] = useState(false);
    // Already declared at the top: const { user } = useUser();

    // Determine current step index
    const getCurrentStepIndex = () => {
        // Map common DB statuses to our steps
        if (currentStatus === 'ACCEPTED') return 0;
        if (currentStatus === 'EN_ROUTE') return 1;
        if (currentStatus === 'ARRIVED') return 2;
        if (currentStatus === 'IN_PROGRESS') return 3;
        if (currentStatus === 'COMPLETED') return 4;
        return 0;
    };

    const activeStepIndex = getCurrentStepIndex();

    const handleNextStep = async () => {
        if (activeStepIndex < STEPS.length - 1) {
            const nextStep = STEPS[activeStepIndex + 1];
            const nextStatus = nextStep.id;

            // Map frontend status ID to backend action
            let action = '';
            switch (nextStatus) {
                case 'EN_ROUTE': action = 'en_route'; break;
                case 'ARRIVED': action = 'arrived'; break;
                case 'IN_PROGRESS': action = 'start_recovery'; break;
                case 'COMPLETED': action = 'complete'; break;
            }

            if (!action) return;

            try {
                const response = await fetch(`/api/driver/jobs/${job._id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ action, driverEmail: user?.email })
                });

                if (response.ok) {
                    setCurrentStatus(nextStatus);
                    if (onRefresh) onRefresh();
                } else {
                    const error = await response.json();
                    alert(error.message || 'Failed to update status');
                }
            } catch (err) {
                console.error('Error updating step:', err);
                alert('An error occurred while updating status');
            }
        }
    };

    const getButtonText = () => {
        switch (currentStatus) {
            case 'ACCEPTED': return "Start Journey (En Route)";
            case 'EN_ROUTE': return "I Have Arrived";
            case 'ARRIVED': return "Start Recovery / Load Vehicle";
            case 'IN_PROGRESS': return "Complete Job";
            default: return "Job Completed";
        }
    };

    const handleCancelJob = async () => {
        // Confirmation is handled by modal now

        try {
            const response = await fetch(`/api/driver/jobs/${job._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'cancel', driverEmail: user?.email })
            });

            if (response.ok) {
                if (onRefresh) onRefresh();
                onClose();
            } else {
                const error = await response.json();
                alert(error.message || 'Failed to cancel job');
            }
        } catch (err) {
            console.error('Error cancelling job:', err);
        }
    };

    const handleUpdatePrice = async () => {
        try {
            const response = await fetch(`/api/driver/jobs/${job._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'update_price', price: newPrice, driverEmail: user?.email })
            });

            if (response.ok) {
                setShowPriceModal(false);
                // Optionally update local job object if possible, or just rely on the notification
                job.price = newPrice;
                if (onRefresh) onRefresh();
            } else {
                const error = await response.json();
                alert(error.message || 'Failed to update price');
            }
        } catch (err) {
            console.error('Error updating price:', err);
        }
    };

    if (isChatOpen) {
        return (
            <div className="h-full animate-in fade-in zoom-in duration-300">
                <DriverChatInterface
                    onClose={() => setIsChatOpen(false)}
                    job={job}
                    currentUserEmail={user?.email}
                />
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-[#1a1a1a] rounded-3xl h-full flex flex-col shadow-xl overflow-hidden border border-gray-100 dark:border-gray-800 font-sans relative">

            {/* Header */}
            <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between bg-white dark:bg-[#1a1a1a] z-10">
                <button
                    onClick={onClose}
                    className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                    <FaChevronLeft />
                </button>
                <div className="text-center">
                    <h2 className="text-lg font-bold text-[#110028] dark:text-white">Job Tracking</h2>
                    <p className="text-xs text-gray-400 dark:text-gray-500">Notifying Customer</p>
                </div>
                <button
                    onClick={() => setIsChatOpen(true)}
                    className="w-10 h-10 bg-[#5D7DF3]/10 rounded-full flex items-center justify-center text-[#5D7DF3] hover:bg-[#5D7DF3]/20 transition-colors"
                >
                    <FaCommentDots />
                </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden w-full">
                {gpsError && (
                    <div className="mx-4 mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl flex items-center gap-3 animate-in slide-in-from-top-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shrink-0" />
                        <p className="text-xs font-bold text-red-600 dark:text-red-400">{gpsError}</p>
                    </div>
                )}
                {/* Live Map Area */}
                <div className="w-full h-64 bg-gray-100 relative mb-6 overflow-hidden">
                    {isLoaded ? (
                        <GoogleMap
                            mapContainerStyle={{ width: '100%', height: '100%' }}
                            center={driverLocation || job.pickupCoords || { lat: 53.4808, lng: -2.2426 }}
                            zoom={15}
                            options={{
                                disableDefaultUI: true,
                                zoomControl: true,
                            }}
                        >
                            {driverLocation && (
                                <Marker
                                    position={driverLocation}
                                    icon={{
                                        url: "/Assets/truck-icon.png",
                                        scaledSize: new window.google.maps.Size(32, 32)
                                    }}
                                />
                            )}
                            {job.pickupCoords && (
                                <Marker position={job.pickupCoords} label="P" />
                            )}
                        </GoogleMap>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                            Loading Map...
                        </div>
                    )}
                    <div className="absolute top-4 right-4 z-10">
                        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-4 py-2 rounded-2xl text-[10px] font-bold text-[#110028] dark:text-white flex items-center gap-2 shadow-xl border border-blue-100 dark:border-gray-800">
                            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                            Sharing Live Location
                        </div>
                    </div>
                </div>

                {/* Customer Info Card */}
                <div className="mx-6 mb-8 p-6 bg-white dark:bg-gray-800/20 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-xl font-bold text-[#110028] dark:text-white">{job.customerName || "Customer Name"}</h3>
                            <p className="text-sm text-gray-400 dark:text-gray-500">{job.vehicleType || "Vehicle"} • {job.reg || "REG123"}</p>
                        </div>
                        <div className="text-right">
                            <div className="text-lg font-bold text-[#110028] dark:text-white">£{job.price}</div>
                            <button
                                onClick={() => setShowPriceModal(true)}
                                className="text-[10px] text-[#5D7DF3] font-bold underline cursor-pointer hover:text-blue-700"
                            >
                                Update Price
                            </button>
                        </div>
                    </div>

                    {/* Route */}
                    <div className="space-y-4 relative pl-2">
                        <div className="absolute left-[7px] top-2 bottom-6 w-[2px] bg-gray-100 dark:bg-gray-800"></div>
                        <div className="flex items-start gap-4 relative z-10">
                            <div className="w-4 h-4 rounded-full bg-white dark:bg-gray-900 border-4 border-[#5D7DF3] shrink-0"></div>
                            <div>
                                <p className="text-xs text-gray-400 dark:text-gray-500 uppercase font-bold tracking-wider">Pickup</p>
                                <p className="text-sm font-bold text-[#110028] dark:text-white">{job.pickup}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 relative z-10">
                            <div className="w-4 h-4 rounded-full bg-white dark:bg-gray-900 border-4 border-[#FF5F5F] shrink-0"></div>
                            <div>
                                <p className="text-xs text-gray-400 dark:text-gray-500 uppercase font-bold tracking-wider">Dropoff</p>
                                <p className="text-sm font-bold text-[#110028] dark:text-white">{job.dropoff}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Timeline Progress */}
                <div className="mx-6 mb-6">
                    <h3 className="text-lg font-bold text-[#110028] dark:text-white mb-6">Status Update</h3>
                    <div className="relative flex justify-between items-start pt-2">
                        {/* Connecting Line */}
                        <div className="absolute top-[22px] left-4 right-4 h-[2px] bg-gray-100 dark:bg-gray-800 z-0" />

                        {STEPS.map((step, index) => {
                            const isCompleted = index <= activeStepIndex;
                            const isActive = index === activeStepIndex;

                            return (
                                <div key={step.id} className={`relative z-10 flex flex-col items-center gap-2 w-20 shrink-0 ${isActive ? 'scale-110 transition-transform' : isCompleted ? 'opacity-100' : 'opacity-50'}`}>
                                    <div className={`w-11 h-11 rounded-full flex items-center justify-center border-[3px] shadow-sm transition-all duration-300
                                        ${isCompleted ? 'bg-[#5D7DF3] border-[#5D7DF3] text-white' : 'bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 text-gray-300 dark:text-gray-600'}`}>
                                        <step.icon className="text-sm" />
                                    </div>

                                    <div className="text-center px-1">
                                        <p className={`text-[9px] font-bold leading-tight ${isCompleted ? 'text-[#110028] dark:text-white' : 'text-gray-400 dark:text-gray-500'}`}>
                                            {step.label}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-6 bg-white dark:bg-[#1a1a1a] border-t border-gray-100 dark:border-gray-800 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] z-20">
                {currentStatus !== 'COMPLETED' ? (
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={handleNextStep}
                            className="w-full py-4 bg-[#110028] dark:bg-white text-white dark:text-[#110028] rounded-2xl font-bold hover:bg-gray-900 dark:hover:bg-gray-200 transition-colors shadow-lg flex items-center justify-center gap-3 text-sm md:text-base group"
                        >
                            <span>{getButtonText()}</span>
                            <FaChevronLeft className="rotate-180 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <button
                            onClick={() => setShowCancelModal(true)}
                            className="text-red-500 text-xs font-bold py-2 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                            Cancel Job
                        </button>
                    </div>
                ) : (
                    <div className="text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-500/10 text-green-500 rounded-full mb-4">
                            <FaCheckCircle className="text-3xl" />
                        </div>
                        <h3 className="text-xl font-bold text-[#110028] dark:text-white mb-2">Job Completed!</h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">The customer has been notified.</p>
                        <button onClick={onClose} className="w-full py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            Back to Dashboard
                        </button>
                    </div>
                )}
            </div>

            {/* Price Update Modal */}
            {showPriceModal && (
                <div className="absolute inset-0 z-50 bg-black/60 flex items-center justify-center p-6 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-[#1a1a1a] rounded-3xl p-6 w-full max-w-xs shadow-2xl border border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-3 mb-4 text-[#110028] dark:text-white">
                            <div className="w-10 h-10 bg-blue-50 dark:bg-blue-500/10 rounded-full flex items-center justify-center text-[#5D7DF3]">
                                <FaPoundSign />
                            </div>
                            <h3 className="font-bold text-lg">Update Price</h3>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Change the price if extra charges apply (e.g. waiting time, extra mileage).</p>

                        <div className="relative mb-6">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">£</span>
                            <input
                                type="number"
                                value={newPrice}
                                onChange={(e) => setNewPrice(e.target.value)}
                                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl py-3 pl-8 pr-4 text-xl font-bold text-[#110028] dark:text-white focus:outline-none focus:border-[#5D7DF3]"
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowPriceModal(false)}
                                className="flex-1 py-3 text-gray-500 dark:text-gray-400 font-bold hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-colors text-sm"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleUpdatePrice}
                                className="flex-1 py-3 bg-[#5D7DF3] text-white font-bold rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 text-sm"
                            >
                                Update
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Cancel Confirmation Modal */}
            {showCancelModal && (
                <div className="absolute inset-0 z-50 bg-black/60 flex items-center justify-center p-6 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-[#1a1a1a] rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-gray-100 dark:border-gray-800 animate-in zoom-in-95 duration-200">
                        <div className="flex flex-col items-center text-center mb-6">
                            <div className="w-16 h-16 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-full flex items-center justify-center text-2xl mb-4">
                                <FaExclamationTriangle />
                            </div>
                            <h3 className="text-xl font-bold text-[#110028] dark:text-white mb-2">Cancel Job?</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">
                                Are you sure you want to cancel this job? This action cannot be undone and may affect your completion rate.
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowCancelModal(false)}
                                className="flex-1 py-3.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                            >
                                Keep Job
                            </button>
                            <button
                                onClick={() => {
                                    handleCancelJob();
                                    setShowCancelModal(false);
                                }}
                                className="flex-1 py-3.5 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20"
                            >
                                Yes, Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
