"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { GoogleMap, useJsApiLoader, Marker, DirectionsRenderer, Libraries, InfoWindow } from "@react-google-maps/api";
import { useParams, useRouter } from "next/navigation";
import { FaChevronLeft, FaPhone, FaCommentDots, FaClock, FaRoute, FaTruckLoading, FaCheckCircle, FaFlagCheckered, FaMapMarkerAlt, FaTimes } from "react-icons/fa";
import { useNotifications } from "@/components/NotificationProvider";
import Image from "next/image";

const libraries: Libraries = ["places"];

const mapContainerStyle = {
    width: "100%",
    height: "100%",
};

const STEPS = [
    { id: 'ACCEPTED', label: 'Accepted', icon: FaCheckCircle },
    { id: 'EN_ROUTE', label: 'En Route', icon: FaRoute },
    { id: 'ARRIVED', label: 'Arrived', icon: FaMapMarkerAlt },
    { id: 'IN_PROGRESS', label: 'Recovering', icon: FaTruckLoading },
    { id: 'COMPLETED', label: 'Finished', icon: FaFlagCheckered },
];

export default function CustomerTrackingPage() {
    const params = useParams();
    const id = params ? (params['id'] as string) : '';
    const router = useRouter();
    const { socket } = useNotifications();

    const [job, setJob] = useState<any>(null);
    const [driver, setDriver] = useState<any>(null);
    const [driverLocation, setDriverLocation] = useState<{ lat: number; lng: number; heading?: number } | null>(null);
    const [currentAddress, setCurrentAddress] = useState<string>("");
    const [loading, setLoading] = useState(true);
    const [directions, setDirections] = useState<any>(null);

    const { isLoaded } = useJsApiLoader({
        id: "google-map-script",
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!,
        libraries,
    });

    const handleCancel = async () => {
        if (!confirm("Are you sure you want to cancel this booking? This action cannot be undone.")) return;

        try {
            const res = await fetch(`/api/customer/booking?jobId=${id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                router.push('/customer/active-bookings');
            } else {
                const err = await res.json();
                alert(err.message || "Failed to cancel booking");
            }
        } catch (error) {
            console.error("Error cancelling:", error);
            alert("An error occurred while cancelling");
        }
    };

    const fetchJobDetails = useCallback(async () => {
        try {
            const res = await fetch(`/api/customer/jobs/${id}`);
            if (res.ok) {
                const data = await res.json();
                setJob(data.job);
                setDriver(data.driver);

                // If job is already completed, maybe redirect or show static view
                if (data.job.status === 'COMPLETED') {
                    // Optional: router.push('/customer/dashboard');
                }
            }
        } catch (error) {
            console.error("Failed to fetch job:", error);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchJobDetails();

        // Poll job details every 30 seconds for status updates
        const interval = setInterval(fetchJobDetails, 30000);
        return () => clearInterval(interval);
    }, [fetchJobDetails]);

    // Socket listeners for live tracking
    useEffect(() => {
        if (!socket || !id) return;

        socket.emit('join_job', id);

        socket.on('location_update', (data: any) => {
            console.log('[LiveTracking] Received location update:', data);
            setDriverLocation({ lat: data.lat, lng: data.lng, heading: data.heading });
        });

        // Also listen for job status updates via notification bridge
        socket.on('notification', (notif: any) => {
            if (notif.type === 'job_update' && notif.metadata?.jobId === id) {
                fetchJobDetails();
            }
        });

        return () => {
            socket.off('location_update');
        };
    }, [socket, id, fetchJobDetails]);

    const [eta, setEta] = useState<string>("");

    // Reverse Geocoding to get street name
    useEffect(() => {
        if (!driverLocation || !isLoaded || !window.google) return;

        const geocoder = new window.google.maps.Geocoder();
        geocoder.geocode({ location: driverLocation }, (results, status) => {
            if (status === "OK" && results?.[0]) {
                // Prefer 'route' (Street name) or fall back to first result
                // We split by comma to usually get just the street/area part
                const address = results[0].formatted_address.split(',')[0];
                setCurrentAddress(address);
            }
        });
    }, [driverLocation, isLoaded]);

    // Calculate directions between driver and pickup
    const calculateDirections = useCallback(() => {
        if (!job || !driverLocation || !window.google) return;

        // Only show directions if driver is en-route
        if (job.status !== 'EN_ROUTE') {
            if (directions) setDirections(null);
            setEta(""); // Clear ETA if not en-route
            return;
        }

        const directionsService = new window.google.maps.DirectionsService();
        directionsService.route(
            {
                origin: driverLocation,
                destination: job.pickupCoords || job.pickup,
                travelMode: window.google.maps.TravelMode.DRIVING,
            },
            (result, status) => {
                if (status === window.google.maps.DirectionsStatus.OK && result) {
                    setDirections(result);
                    // Extract duration
                    const route = result.routes[0];
                    if (route && route.legs && route.legs[0] && route.legs[0].duration) {
                        setEta(route.legs[0].duration.text);
                    }
                }
            }
        );
    }, [job, driverLocation, directions]);

    useEffect(() => {
        if (window.google) {
            calculateDirections();
        }
    }, [driverLocation, job?.status, calculateDirections]);

    const activeStepIndex = useMemo(() => {
        if (!job) return 0;
        return STEPS.findIndex(s => s.id === job.status);
    }, [job]);

    if (loading) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-white dark:bg-[#0a0a0a] transition-colors">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#5D7DF3]"></div>
            </div>
        );
    }

    if (!job) {
        return <div className="p-8 text-center text-red-500 dark:bg-[#0a0a0a] h-screen flex items-center justify-center">Job not found.</div>;
    }

    const center = driverLocation || job.pickupCoords || { lat: 53.4808, lng: -2.2426 };

    return (
        <div className="h-screen w-full flex flex-col bg-gray-50 dark:bg-[#0a0a0a] overflow-hidden font-sans transition-colors">
            {/* Header Removed - Handled by Main Layout Header */}

            {/* Map Area */}
            <div className="flex-1 relative">
                {isLoaded ? (
                    <GoogleMap
                        mapContainerStyle={mapContainerStyle}
                        center={center}
                        zoom={15}
                        options={{
                            disableDefaultUI: true,
                            styles: [
                                {
                                    featureType: "poi",
                                    elementType: "labels",
                                    stylers: [{ visibility: "off" }]
                                }
                            ]
                        }}
                    >
                        {/* Driver Marker */}
                        {driverLocation && (
                            <>
                                <Marker
                                    position={driverLocation}
                                    icon={{
                                        url: "https://maps.google.com/mapfiles/kml/shapes/truck.png", // Reliable online fallback
                                        scaledSize: new window.google.maps.Size(40, 40),
                                        rotation: driverLocation.heading || 0
                                    }}
                                />
                                {currentAddress && (
                                    <InfoWindow
                                        position={driverLocation}
                                        options={{
                                            disableAutoPan: true,
                                            pixelOffset: new window.google.maps.Size(0, -40)
                                        }}
                                    >
                                        <div className="text-[#110028] font-bold text-xs px-1">
                                            {currentAddress}
                                        </div>
                                    </InfoWindow>
                                )}
                            </>
                        )}

                        {/* Destination (Pickup or Dropoff) */}
                        {job.pickupCoords && (
                            <Marker
                                position={job.pickupCoords}
                                label="P"
                            />
                        )}

                        {directions && (
                            <DirectionsRenderer
                                directions={directions}
                                options={{
                                    preserveViewport: true,
                                    polylineOptions: {
                                        strokeColor: "#5D7DF3",
                                        strokeOpacity: 0.8,
                                        strokeWeight: 6
                                    },
                                    markerOptions: { visible: false }
                                }}
                            />
                        )}
                    </GoogleMap>
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-[#1a1a1a] text-gray-400">
                        Loading Map...
                    </div>
                )}
            </div>

            {/* Bottom Status Card */}
            <div className="bg-white dark:bg-[#1e1e1e] rounded-t-[40px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-8 max-w-lg mx-auto w-full relative z-20 border-t border-gray-50 dark:border-gray-800 transition-colors">
                <div className="w-12 h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full mx-auto mb-8"></div>

                {/* Driver Info */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-blue-50 dark:bg-[#2a2a2a] rounded-2xl relative overflow-hidden border border-blue-100 dark:border-gray-700">
                            {driver?.profileImage ? (
                                <Image src={driver.profileImage} alt="Driver" fill className="object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-[#5D7DF3] font-bold text-xl">
                                    {(driver?.name || "D")[0]}
                                </div>
                            )}
                        </div>
                        <div>
                            <h3 className="font-bold text-[#110028] dark:text-white text-lg leading-tight">{driver?.name || "Driver Assigned"}</h3>
                            <p className="text-sm text-gray-400 dark:text-gray-500 font-medium tracking-tight">
                                {driver?.vehicleDetails?.carModel || "Recovery Truck"} • {driver?.vehicleDetails?.regNumber || "UK-DRIVE"}
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <a
                            href={`tel:${driver?.phone}`}
                            className="w-12 h-12 bg-[#5D7DF3] text-white rounded-2xl flex items-center justify-center hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                        >
                            <FaPhone />
                        </a>
                        <button
                            onClick={() => router.push(`/customer/chat?jobId=${id}`)}
                            className="w-12 h-12 bg-[#110028] text-white rounded-2xl flex items-center justify-center hover:bg-black transition-all shadow-lg active:scale-95"
                        >
                            <FaCommentDots />
                        </button>
                        <button
                            onClick={handleCancel}
                            className="w-12 h-12 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-2xl flex items-center justify-center hover:bg-red-200 dark:hover:bg-red-900/50 transition-all shadow-lg active:scale-95"
                            title="Cancel Booking"
                        >
                            <FaTimes />
                        </button>
                    </div>
                </div>

                {/* Progress Timeline */}
                <div className="relative flex justify-between mb-8 pt-2">
                    <div className="absolute top-[18px] left-4 right-4 h-[2px] bg-gray-100 dark:bg-gray-800 z-0" />
                    {STEPS.map((step, index) => {
                        const isCompleted = index <= activeStepIndex;
                        const isActive = index === activeStepIndex;
                        return (
                            <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
                                <div className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all duration-500
                                    ${isCompleted ? 'bg-[#5D7DF3] border-[#5D7DF3] text-white shadow-lg' : 'bg-white dark:bg-[#2a2a2a] border-gray-100 dark:border-gray-700 text-gray-300 dark:text-gray-600'}`}>
                                    <step.icon className="text-xs" />
                                </div>
                                <p className={`text-[10px] font-bold ${isCompleted ? 'text-[#110028] dark:text-white' : 'text-gray-300 dark:text-gray-600'}`}>{step.label}</p>
                                {isActive && (
                                    <span className="absolute -top-1 w-2 h-2 bg-red-400 rounded-full animate-ping"></span>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Status Detail */}
                <div className="bg-gray-50 dark:bg-[#2a2a2a] rounded-3xl p-5 flex items-center justify-between border border-gray-100 dark:border-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white dark:bg-[#1e1e1e] rounded-xl shadow-sm flex items-center justify-center text-[#5D7DF3]">
                            <FaClock />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Estimated Arrival</p>
                            <p className="text-base font-bold text-[#110028] dark:text-white">{eta || (job.status === 'EN_ROUTE' ? "Calculating..." : "Pending Start")}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Total Price</p>
                        <p className="text-base font-bold text-[#110028] dark:text-white">£{job.price}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
