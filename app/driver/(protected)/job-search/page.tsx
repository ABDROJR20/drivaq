"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import {
    FaSearch,
    FaStar,
    FaMapMarkerAlt,
    FaRegClock,
    FaChevronDown,
    FaFilter,
    FaIdCard,
    FaArrowRight,
    FaPoundSign
} from "react-icons/fa";
import { HiCurrencyPound } from "react-icons/hi2";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { useUser } from "@/components/UserContext";
import { useDriverSearch } from "@/components/DriverSearchContext";
import { useNotifications } from "@/components/NotificationProvider";
import { useStatus } from "@/components/StatusContext";
import JobTrackingView from "@/components/JobTrackingView";
import { useJsApiLoader, Autocomplete } from "@react-google-maps/api";
import DriverMap from "@/components/DriverMap";

const libraries: any[] = ["places"];

export default function JobSearch() {
    const [activeFilter, setActiveFilter] = useState<string | null>(null);
    const [minPrice, setMinPrice] = useState<string>("");
    const [maxPrice, setMaxPrice] = useState<string>("");

    const [tempMin, setTempMin] = useState<string>("");
    const [tempMax, setTempMax] = useState<string>("");

    const [locationSearch, setLocationSearch] = useState<string>("");
    const [locationInput, setLocationInput] = useState<string>("");

    const [routeSearch, setRouteSearch] = useState<string>("");
    const [routeInput, setRouteInput] = useState<string>("");

    const [modalOpen, setModalOpen] = useState(false);
    const [modalMessage, setModalMessage] = useState("");

    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isVerified, setIsVerified] = useState(true);
    const [hasUploadedDocuments, setHasUploadedDocuments] = useState(false);

    const { searchTerm } = useDriverSearch();
    const { socket } = useNotifications();
    const { isOnline } = useStatus();

    // Listen for Real-time Job Updates (Taken/Cancelled)
    useEffect(() => {
        if (!socket) return;

        const handleNotification = (notif: any) => {
            if (notif.type === 'job_taken' || notif.type === 'job_cancelled_admin') {
                const jobId = notif.metadata?.jobId;
                if (jobId) {
                    console.log(`[JobSearch] Real-time removal of job: ${jobId}`);
                    setJobs(prev => prev.filter(j => j._id !== jobId));
                }
            }
            if (notif.type === 'new_job' || notif.type === 'job_update') {
                console.log(`[JobSearch] Job update/new job received! Refreshing list...`);
                // Add a small delay to ensure DB consistency if it takes a ms to commit
                setTimeout(() => fetchJobs(true), 500);
            }
        };

        socket.on('notification', handleNotification);

        return () => {
            socket.off('notification', handleNotification);
        };
    }, [socket]);

    const filterRef = useRef<HTMLDivElement>(null);

    // Close filters when clicking outside, but ignore Google Maps suggestions
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (activeFilter && filterRef.current && !filterRef.current.contains(event.target as Node)) {
                // Check if click was on a Google Maps suggestion (pac-item) or container
                const target = event.target as HTMLElement;
                if (target.closest('.pac-container') || target.closest('.pac-item')) {
                    return;
                }
                setActiveFilter(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [activeFilter]);

    // Google Maps Autocomplete State
    const [locationAutocomplete, setLocationAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
    const [routeAutocomplete, setRouteAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);


    // Load Google Maps Script
    const { isLoaded } = useJsApiLoader({
        id: "google-map-script",
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!,
        libraries,
    });

    const [radius, setRadius] = useState(500);
    const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

    // Get User Location
    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    });
                },
                (error) => console.log("Location error:", error)
            );
        }
    }, []);

    const { user } = useUser();

    const fetchJobs = async (silent = false) => {
        if (!user || !user.email) return;

        try {
            if (!silent) setLoading(true);
            let url = `/api/driver/jobs?email=${encodeURIComponent(user.email)}`;

            if (minPrice) url += `&minPrice=${encodeURIComponent(minPrice)}`;
            if (maxPrice) url += `&maxPrice=${encodeURIComponent(maxPrice)}`;
            if (locationSearch) url += `&location=${encodeURIComponent(locationSearch)}`;
            if (routeSearch) url += `&route=${encodeURIComponent(routeSearch)}`;

            const res = await fetch(url);
            if (res.ok) {
                const data = await res.json();
                if (data.isVerified === false) {
                    setIsVerified(false);
                    setHasUploadedDocuments(!!data.hasUploadedDocuments);
                    setJobs([]);
                } else {
                    setIsVerified(true);
                    setJobs(data.jobs || []);
                }
            }
        } catch (error) {
            if (!silent) {
                console.error("Failed to fetch jobs", error);
            }
        } finally {
            if (!silent) setLoading(false);
        }
    };

    // Initial load and filter changes
    useEffect(() => {
        fetchJobs();
    }, [minPrice, maxPrice, locationSearch, routeSearch, user]);

    // Polling for new jobs every 5 seconds
    useEffect(() => {
        if (!user) return;
        const interval = setInterval(() => {
            fetchJobs(true);
        }, 5000);
        return () => clearInterval(interval);
    }, [user, minPrice, maxPrice, locationSearch, routeSearch]);

    const handleAction = async (action: 'accept' | 'decline', job: any) => {
        if (!job) return;

        try {
            const payload: any = { action };
            if (user && user.email) {
                payload.driverEmail = user.email;
            } else {
                alert("You must be logged in to perform this action.");
                return;
            }

            const res = await fetch(`/api/driver/jobs/${job._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                setModalMessage(action === 'accept' ? "You have accepted the job request." : "You have declined the job request.");
                setModalOpen(true);
                fetchJobs(); // Refresh list
            } else {
                const err = await res.json();
                alert(`Failed to ${action}: ${err.message}`);
            }
        } catch (error) {
            console.error(`Error performing ${action}:`, error);
        }
    };

    const clearAllFilters = () => {
        setMinPrice('');
        setMaxPrice('');
        setLocationSearch('');
        setLocationInput('');
        setRouteSearch('');
        setRouteInput('');
        setActiveFilter(null);
    };

    // Reset filters when the component mounts ensuring fresh state on navigation
    useEffect(() => {
        clearAllFilters();
    }, []);

    const [selectedTrackingJobId, setSelectedTrackingJobId] = useState<string | null>(null);

    const isAllJobsActive = !minPrice && !maxPrice && !locationSearch && !routeSearch;

    // Filter jobs based on global search term AND radius
    const filteredJobs = !isOnline ? [] : jobs.filter(job => {
        // 1. Search Terms Filter
        let matchesSearch = true;
        if (searchTerm) {
            const searchTerms = searchTerm.toLowerCase().trim().split(/\s+/).filter(Boolean);
            if (searchTerms.length > 0) {
                const priceStr = job.price ? job.price.toString() : '';
                const searchableText = [
                    job.title || "Recovery Job",
                    job.customerName || "Customer",
                    job.company || "",
                    job.pickup || "",
                    job.dropoff || "",
                    job.vehicleType || "",
                    job.reg || "",
                    priceStr,
                    `£${priceStr}`,
                    job.time || "",
                    job.distance || "",
                    job.customerEmail || "",
                    job.status || "",
                    job.rating || "New"
                ].join(" ").toLowerCase();

                matchesSearch = searchTerms.every(term => searchableText.includes(term));
            }
        }

        // 2. Radius Filter
        // Only apply radius filter if NO manual location/route search is active
        let matchesRadius = true;
        if (!locationSearch && !routeSearch) {
            if (userLocation && job.pickupCoords) {
                const R = 3963; // Radius of Earth in Miles
                const dLat = (job.pickupCoords.lat - userLocation.lat) * Math.PI / 180;
                const dLon = (job.pickupCoords.lng - userLocation.lng) * Math.PI / 180;
                const a =
                    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                    Math.cos(userLocation.lat * Math.PI / 180) * Math.cos(job.pickupCoords.lat * Math.PI / 180) *
                    Math.sin(dLon / 2) * Math.sin(dLon / 2);
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
                const distance = R * c;

                if (distance > radius) matchesRadius = false;
            }
        }

        return matchesSearch && matchesRadius;
    });

    if (selectedTrackingJobId) {
        return (
            <div className="h-[85vh] animate-in fade-in slide-in-from-right-8 duration-300">
                <JobTrackingView
                    onClose={() => setSelectedTrackingJobId(null)}
                    job={jobs.find(j => j._id === selectedTrackingJobId)}
                />
            </div>
        );
    }

    return (
        <>
            {!isVerified ? (
                // CHECK IF PROFILE IS COMPLETE (DOCS + VEHICLE)
                ((hasUploadedDocuments) && (user?.vehicleDetails?.regNumber || user?.vehicleDetails?.carModel)) ? (
                    <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-[#1e1e1e] rounded-3xl border border-yellow-200 dark:border-yellow-900/50 shadow-sm text-center transition-colors">
                        <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full flex items-center justify-center text-3xl mb-4">
                            !
                        </div>
                        <h2 className="text-2xl font-bold text-[#110028] dark:text-white mb-2">Account Under Review</h2>
                        <p className="text-gray-600 dark:text-gray-300 max-w-md">
                            Your profile is currently being reviewed. You will not be able to see or accept jobs until your account is verified.
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">Typical review time: 24-48 hours.</p>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-[#1e1e1e] rounded-3xl border border-blue-200 dark:border-blue-900/50 shadow-sm text-center transition-colors">
                        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-[#5D7DF3] dark:text-blue-400 rounded-full flex items-center justify-center text-3xl mb-4">
                            <FaIdCard />
                        </div>
                        <h2 className="text-2xl font-bold text-[#110028] dark:text-white mb-2">Action Required</h2>
                        <p className="text-gray-600 dark:text-gray-300 max-w-md mb-6">
                            Please upload your documents and vehicle details to verify your account and start accepting jobs.
                        </p>
                        <div className="flex flex-col items-center gap-2">
                            <Link
                                href="/driver/documents"
                                className="inline-flex items-center gap-2 bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-xl transition-colors w-full justify-center"
                            >
                                Upload Documents <FaArrowRight />
                            </Link>
                            <Link
                                href="/driver/vehicle"
                                className="inline-flex items-center gap-2 bg-white dark:bg-transparent text-[#5D7DF3] dark:text-white border border-[#5D7DF3] dark:border-white font-bold py-3 px-6 rounded-xl hover:bg-blue-50 dark:hover:bg-white/10 transition-colors w-full justify-center"
                            >
                                Add Vehicle Details <FaArrowRight />
                            </Link>
                        </div>
                    </div>
                )
            ) : (
                <>
                    <h1 className="text-3xl font-bold text-[#110028] dark:text-white mb-6">Available Jobs</h1>

                    {/* Online Status Screen - Map View */}
                    {isOnline && (
                        <div className="mb-12 animate-in fade-in slide-in-from-top-4 duration-500">
                            <div className="bg-[#110028] dark:bg-green-900/20 rounded-3xl p-1 overflow-hidden shadow-2xl border border-[#5D7DF3] relative">
                                {/* Status Header */}
                                <div className="absolute top-4 left-4 z-10 bg-white/90 dark:bg-black/80 backdrop-blur-md px-4 py-2 rounded-xl border border-green-500 flex items-center gap-3 shadow-lg">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]" />
                                    <span className="font-bold text-[#110028] dark:text-green-400 text-sm">You are now online</span>
                                </div>

                                {/* Map View */}
                                <div className="rounded-[20px] overflow-hidden relative h-[400px]">
                                    <DriverMap
                                        jobs={filteredJobs}
                                        radius={radius}
                                        externalIsLoaded={isLoaded}
                                        onLocateMe={() => {
                                            setRadius(30); // Reset to local radius
                                            setLocationSearch(''); // Clear manual search
                                            setRouteSearch('');
                                            // You might also want to scroll to top or show feedback
                                        }}
                                    />

                                    {/* Overlay Info */}
                                    <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-[#110028]/90 backdrop-blur-md p-4 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xl flex justify-between items-center">
                                        <div>
                                            <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</p>
                                            <p className="text-sm font-bold text-[#110028] dark:text-white">Scanning area for jobs...</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Radius</p>
                                            <select
                                                value={radius}
                                                onChange={(e) => setRadius(Number(e.target.value))}
                                                className="bg-transparent font-bold text-[#110028] dark:text-white text-sm outline-none cursor-pointer"
                                            >
                                                <option value={10}>10 Miles</option>
                                                <option value={30}>30 Miles</option>
                                                <option value={50}>50 Miles</option>
                                                <option value={100}>100 Miles</option>
                                                <option value={500}>Nationwide</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="flex flex-wrap items-center gap-4 mb-8 relative" ref={filterRef}>
                        {/* All Jobs */}
                        <button
                            onClick={clearAllFilters}
                            className={`px-6 py-3 ${isAllJobsActive ? 'bg-[#5D7DF3] text-white' : 'bg-[#88869b] dark:bg-gray-700 text-white'} rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm transition-colors`}
                        >
                            <FaFilter className="text-base" />
                            All Jobs
                        </button>

                        {/* Price Filter */}
                        <div className="relative">
                            <button
                                onClick={() => {
                                    if (activeFilter !== "Price") {
                                        setTempMin(minPrice);
                                        setTempMax(maxPrice);
                                        setActiveFilter("Price");
                                    } else {
                                        setActiveFilter(null);
                                    }
                                }}
                                className={`px-6 py-3 ${minPrice || maxPrice ? 'bg-[#5D7DF3] text-white' : 'bg-[#877F93] dark:bg-gray-700 text-white'} rounded-xl text-sm font-bold flex items-center gap-2 transition-colors shadow-sm`}
                            >
                                {minPrice || maxPrice ? (minPrice && maxPrice ? `${minPrice}-${maxPrice}` : (minPrice ? `> ${minPrice}` : `< ${maxPrice}`)) : "Price"}
                                <FaChevronDown className={`text-xs transition-transform ${activeFilter === "Price" ? "rotate-180" : ""}`} />
                            </button>

                            {activeFilter === "Price" && (
                                <>
                                    <div className="fixed inset-0 bg-black/20 z-30 sm:hidden" onClick={() => setActiveFilter(null)} />
                                    <div className="fixed sm:absolute top-[30%] sm:top-full left-4 right-4 sm:left-0 sm:right-auto sm:mt-2 sm:w-[340px] bg-white dark:bg-[#1e1e1e] rounded-[30px] shadow-xl border-2 border-[#110028] dark:border-gray-600 overflow-hidden z-40 transition-colors">
                                        <div className="bg-[#EBEFFF] dark:bg-[#2a2a2a] p-5 flex items-center justify-between transition-colors">
                                            <div className="flex items-center gap-2">
                                                <div className="w-[80px] h-[35px] border border-gray-400 dark:border-gray-600 rounded-xl flex items-center justify-center bg-white dark:bg-[#1e1e1e] px-2 transition-colors">
                                                    <input
                                                        type="number"
                                                        placeholder="Min"
                                                        className="w-full h-full bg-transparent outline-none text-sm text-center font-bold text-[#110028] dark:text-white"
                                                        value={tempMin}
                                                        min={0}
                                                        onChange={(e) => { const val = e.target.value; if (val === '' || parseFloat(val) >= 0) setTempMin(val); }}
                                                    />
                                                </div>
                                                <span className="text-sm font-bold text-[#110028] dark:text-white">£</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-[80px] h-[35px] border border-gray-400 dark:border-gray-600 rounded-xl flex items-center justify-center bg-white dark:bg-[#1e1e1e] px-2 transition-colors">
                                                    <input
                                                        type="number"
                                                        placeholder="Max"
                                                        className="w-full h-full bg-transparent outline-none text-sm text-center font-bold text-[#110028] dark:text-white"
                                                        value={tempMax}
                                                        min={0}
                                                        onChange={(e) => { const val = e.target.value; if (val === '' || parseFloat(val) >= 0) setTempMax(val); }}
                                                    />
                                                </div>
                                                <span className="text-sm font-bold text-[#110028] dark:text-white">£</span>
                                            </div>
                                        </div>
                                        <div className="p-4 bg-white dark:bg-[#1e1e1e] flex flex-col gap-2 transition-colors">
                                            <div
                                                className="px-3 py-2 bg-[#5D7DF3] hover:bg-blue-600 rounded-lg cursor-pointer text-white font-bold text-center transition-colors"
                                                onClick={() => {
                                                    setMinPrice(tempMin);
                                                    setMaxPrice(tempMax);
                                                    setActiveFilter(null);
                                                }}
                                            >
                                                Apply Filter
                                            </div>
                                            {(tempMin || tempMax || minPrice || maxPrice) && (
                                                <div
                                                    className="px-3 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg cursor-pointer font-bold text-center text-xs transition-colors"
                                                    onClick={() => {
                                                        setTempMin("");
                                                        setTempMax("");
                                                        setMinPrice("");
                                                        setMaxPrice("");
                                                        setActiveFilter(null);
                                                    }}
                                                >
                                                    Clear Price Filter
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Location Filter */}
                        <div className="relative">
                            <button
                                onClick={() => setActiveFilter(activeFilter === "Location" ? null : "Location")}
                                className={`px-6 py-3 ${locationSearch ? 'bg-[#5D7DF3] text-white' : 'bg-[#88869b] dark:bg-gray-700 text-white'} rounded-xl text-sm font-bold flex items-center gap-2 transition-colors shadow-sm`}
                            >
                                {locationSearch ? (locationSearch.length > 10 ? locationSearch.substring(0, 10) + "..." : locationSearch) : "Location"}

                            </button>

                            {activeFilter === "Location" && (
                                <>
                                    <div className="fixed inset-0 bg-black/20 z-30 sm:hidden" onClick={() => setActiveFilter(null)} />
                                    <div className="fixed sm:absolute top-[30%] sm:top-full left-4 right-4 sm:left-0 sm:right-auto sm:mt-2 sm:w-[300px] bg-white dark:bg-[#1e1e1e] rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden z-40 transition-colors">
                                        <div className="p-3 bg-[#E0E7FF] dark:bg-[#2a2a2a] flex items-center gap-2 border-b border-gray-100 dark:border-gray-700 transition-colors">
                                            <FaSearch className="text-[#110028] dark:text-white text-lg" />
                                            {isLoaded ? (
                                                <Autocomplete
                                                    onLoad={(ref) => setLocationAutocomplete(ref)}
                                                    onPlaceChanged={() => {
                                                        if (locationAutocomplete) {
                                                            const place = locationAutocomplete.getPlace();
                                                            const val = place.formatted_address || place.name || "";
                                                            setLocationInput(val);
                                                            setLocationSearch(val);
                                                            setActiveFilter(null);
                                                        }
                                                    }}
                                                >
                                                    <input
                                                        type="text"
                                                        placeholder="Search pickup..."
                                                        className="bg-transparent border-none outline-none text-[#110028] dark:text-white text-sm w-full font-bold placeholder-[#110028]/50 dark:placeholder-white/50"
                                                        autoFocus
                                                        value={locationInput}
                                                        onChange={(e) => setLocationInput(e.target.value)}
                                                    />
                                                </Autocomplete>
                                            ) : (
                                                <input
                                                    type="text"
                                                    placeholder="Loading Maps..."
                                                    className="bg-transparent border-none outline-none text-[#110028] dark:text-white text-sm w-full font-bold placeholder-[#110028]/50 dark:placeholder-white/50"
                                                    disabled
                                                />
                                            )}
                                        </div>
                                        <div className="max-h-48 overflow-y-auto bg-white dark:bg-[#1e1e1e] p-2 transition-colors">
                                            <div className="px-3 py-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg cursor-pointer text-red-500 text-sm font-bold border-t border-gray-100 dark:border-gray-700 mt-1"
                                                onClick={() => { setLocationSearch(''); setLocationInput(''); setActiveFilter(null); }}>
                                                Clear Filter
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Route Filter */}
                        <div className="relative">
                            <button
                                onClick={() => setActiveFilter(activeFilter === "Route" ? null : "Route")}
                                className={`px-6 py-3 ${routeSearch ? 'bg-[#5D7DF3] text-white' : 'bg-[#88869b] dark:bg-gray-700 text-white'} rounded-xl text-sm font-bold flex items-center gap-2 transition-colors shadow-sm`}
                            >
                                {routeSearch ? (routeSearch.length > 10 ? routeSearch.substring(0, 10) + "..." : routeSearch) : "Route"}
                                <FaChevronDown className={`text-xs transition-transform ${activeFilter === "Route" ? "rotate-180" : ""}`} />
                            </button>

                            {activeFilter === "Route" && (
                                <>
                                    <div className="fixed inset-0 bg-black/20 z-30 sm:hidden" onClick={() => setActiveFilter(null)} />
                                    <div className="fixed sm:absolute top-[30%] sm:top-full left-4 right-4 sm:left-0 sm:right-auto sm:mt-2 sm:w-[300px] bg-white dark:bg-[#1e1e1e] rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden z-40 transition-colors">
                                        <div className="p-3 bg-[#E0E7FF] dark:bg-[#2a2a2a] flex items-center gap-2 border-b border-gray-100 dark:border-gray-700 transition-colors">
                                            <FaSearch className="text-[#110028] dark:text-white text-lg" />
                                            {isLoaded ? (
                                                <Autocomplete
                                                    onLoad={(ref) => setRouteAutocomplete(ref)}
                                                    onPlaceChanged={() => {
                                                        if (routeAutocomplete) {
                                                            const place = routeAutocomplete.getPlace();
                                                            const val = place.formatted_address || place.name || "";
                                                            setRouteInput(val);
                                                            setRouteSearch(val);
                                                            setActiveFilter(null);
                                                        }
                                                    }}
                                                >
                                                    <input
                                                        type="text"
                                                        placeholder="Search dropoff..."
                                                        className="bg-transparent border-none outline-none text-[#110028] dark:text-white text-sm w-full font-bold placeholder-[#110028]/50 dark:placeholder-white/50"
                                                        autoFocus
                                                        value={routeInput}
                                                        onChange={(e) => setRouteInput(e.target.value)}
                                                    />
                                                </Autocomplete>
                                            ) : (
                                                <input
                                                    type="text"
                                                    placeholder="Loading Maps..."
                                                    className="bg-transparent border-none outline-none text-[#110028] dark:text-white text-sm w-full font-bold placeholder-[#110028]/50 dark:placeholder-white/50"
                                                    disabled
                                                />
                                            )}
                                        </div>
                                        <div className="max-h-48 overflow-y-auto bg-white dark:bg-[#1e1e1e] p-2 transition-colors">
                                            <div className="px-3 py-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg cursor-pointer text-red-500 text-sm font-bold border-t border-gray-100 dark:border-gray-700 mt-1"
                                                onClick={() => { setRouteSearch(''); setRouteInput(''); setActiveFilter(null); }}>
                                                Clear Filter
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>


                    <p className="text-gray-500 dark:text-gray-400 font-bold mb-4">{loading ? 'Loading jobs...' : (!isOnline ? 'You are offline - Go Online to see jobs' : `${jobs.length} Jobs available`)}</p>


                    <div className="space-y-6">
                        {
                            filteredJobs.map((job, index) => (
                                <div key={job._id || index} className="bg-white dark:bg-[#1e1e1e] p-6 rounded-3xl border border-[#110028] dark:border-gray-700 shadow-sm relative overflow-hidden transition-colors">
                                    {/* Header */}
                                    <div className="flex flex-col sm:flex-row justify-between items-start mb-6 gap-4">
                                        <div className="w-full sm:w-auto">
                                            <div className="flex flex-wrap items-center gap-3 mb-1">
                                                <h3 className="text-xl sm:text-2xl font-bold text-black dark:text-white wrap-break-word">{job.customerName || "Customer"}</h3>
                                                <span className={`text-white text-[10px] px-3 py-1 rounded-full font-bold whitespace-nowrap capitalize ${job.status === 'AVAILABLE' ? 'bg-green-500' : 'bg-[#110028] dark:bg-gray-800'}`}>
                                                    {job.status?.toLowerCase().replace('_', ' ') || "available"}
                                                </span>
                                            </div>
                                            <p className="text-gray-400 text-xs">{job.title || "Recovery Job"}</p>
                                        </div>
                                        <div className="w-full sm:w-auto flex flex-row sm:flex-col justify-between sm:justify-start items-center sm:items-end gap-2 sm:gap-0">
                                            <div className="text-left sm:text-right">
                                                <p className="font-bold text-[#110028] dark:text-gray-300 text-xs">Total Price</p>
                                                <p className="text-2xl font-bold text-[#110028] dark:text-white">{job.price}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs text-gray-400 mb-1">{job.applicants || 0} applicants</p>
                                                <div className="flex items-center justify-end gap-1 text-yellow-400 text-sm font-bold">
                                                    <FaStar />
                                                    <span>{job.rating || "New"}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Info Row */}
                                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-gray-400 dark:text-gray-500 text-[10px] md:text-xs mb-8">
                                        <div className="flex items-center gap-1.5">
                                            <FaMapMarkerAlt className="text-lg" />
                                            <span>{job.distance}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <FaRegClock />
                                            <span>{job.time}</span>
                                        </div>
                                        <span>Reg: {job.reg}</span>
                                        <span>vehicle type: {job.vehicleType}</span>
                                        <div className="flex items-center gap-1.5">
                                            <FaRegClock />
                                            <strong>Estimated time:</strong>
                                            <span>{job.time || "N/A"}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <HiCurrencyPound />
                                            <strong>Drivaq commission:</strong>
                                            <span>{job.commissionRate || 10}%</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <FaPoundSign />
                                            <strong>Net driver earnings:</strong>
                                            <span>
                                                {(() => {
                                                    const priceVal = parseFloat((job.price || "0").toString().replace(/[^\d.]/g, ''));
                                                    const commRate = job.commissionRate !== undefined ? job.commissionRate : 10;
                                                    if (!isNaN(priceVal) && priceVal > 0) {
                                                        const multiplier = (100 - commRate) / 100;
                                                        const net = priceVal * multiplier;
                                                        return `£${net.toFixed(2)}`;
                                                    }
                                                    return "£0.00";
                                                })()}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Add-ons Row */}
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {(job.needsWinch === 'yes' || job.needsWinch === true) &&
                                            <span className="text-[10px] font-bold px-2 py-1 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-300 rounded border border-purple-100 dark:border-purple-800">
                                                Winching (+£{job.pricingSnapshot?.winch || 50})
                                            </span>
                                        }
                                        {(job.needsSpecLift === 'yes' || job.needsSpecLift === true) &&
                                            <span className="text-[10px] font-bold px-2 py-1 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-300 rounded border border-purple-100 dark:border-purple-800">
                                                Spec Lift (+£{job.pricingSnapshot?.specLift || 50})
                                            </span>
                                        }
                                        {(job.keysAvailable === 'no' || job.keysAvailable === false) &&
                                            <span className="text-[10px] font-bold px-2 py-1 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-300 rounded border border-red-100 dark:border-red-800">
                                                No Keys (+£{job.pricingSnapshot?.noKeys || 30})
                                            </span>
                                        }
                                        {(job.canRoll === 'no' || job.canRoll === false) &&
                                            <span className="text-[10px] font-bold px-2 py-1 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-300 rounded border border-red-100 dark:border-red-800">
                                                Non-Rolling (+£{job.pricingSnapshot?.nonRolling || 30})
                                            </span>
                                        }
                                        {(job.isMotorway === 'yes' || job.isMotorway === true) &&
                                            <span className="text-[10px] font-bold px-2 py-1 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-300 rounded border border-orange-100 dark:border-orange-800">
                                                Motorway (+£{job.pricingSnapshot?.motorway || 40})
                                            </span>
                                        }
                                        {(job.isOutOfHours === 'yes' || job.isOutOfHours === true) &&
                                            <span className="text-[10px] font-bold px-2 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 rounded border border-blue-100 dark:border-blue-800">
                                                Out of Hours (+£{job.pricingSnapshot?.outOfHours || 40})
                                            </span>
                                        }
                                    </div>

                                    {/* Bottom Section */}
                                    <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                                        {/* Route Visual */}
                                        <div className="relative pl-2 w-full md:w-auto">
                                            {/* Connecting Line */}
                                            <div className="absolute left-[17px] top-4 bottom-7 w-px bg-gray-300 dark:bg-gray-600" />

                                            {/* Pickup */}
                                            <div className="flex items-center gap-3 mb-4 relative z-10">
                                                <div className="w-5 flex justify-center shrink-0">
                                                    <FaMapMarkerAlt className="text-[#FF5F5F] text-lg" />
                                                </div>
                                                <p className="text-gray-400 text-[10px]">Pickup: {job.pickup}</p>
                                            </div>

                                            {/* Dropoff */}
                                            <div className="flex items-center gap-3 relative z-10">
                                                <div className="w-5 flex justify-center shrink-0">
                                                    <FaMapMarkerAlt className="text-[#FF5F5F] text-lg" />
                                                </div>
                                                <p className="text-gray-400 text-[10px]">Dropoff: {job.dropoff}</p>
                                            </div>
                                        </div>

                                        {/* Action Button */}
                                        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto mt-4 lg:mt-0">
                                            {job.status === 'AVAILABLE' ? (
                                                <>
                                                    <button
                                                        onClick={() => handleAction('accept', job)}
                                                        className="w-full sm:w-auto bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-blue-600/20 text-sm whitespace-nowrap"
                                                    >
                                                        Accept
                                                    </button>
                                                    <button
                                                        onClick={() => handleAction('decline', job)}
                                                        className="w-full sm:w-auto bg-white dark:bg-transparent border border-[#5D7DF3] text-[#110028] dark:text-white font-bold py-3 px-6 rounded-xl hover:bg-gray-50 dark:hover:bg-white/10 transition-all shadow-sm text-sm whitespace-nowrap"
                                                    >
                                                        Decline
                                                    </button>
                                                </>
                                            ) : (
                                                ['Accepted', 'In_progress', 'En_route', 'Arrived', 'Completed'].includes(job.status) ? (
                                                    <button
                                                        onClick={() => setSelectedTrackingJobId(job._id)}
                                                        className="w-full sm:w-auto bg-[#110028] dark:bg-white text-white dark:text-[#110028] font-bold py-3 px-6 rounded-xl hover:bg-gray-900 dark:hover:bg-gray-200 transition-colors shadow-lg shadow-black/20 text-sm flex items-center justify-center gap-2"
                                                    >
                                                        Update Status <FaArrowRight className="text-xs" />
                                                    </button>
                                                ) : (
                                                    <div className="bg-gray-100 dark:bg-[#2a2a2a] text-gray-500 dark:text-gray-400 px-6 py-2.5 rounded-xl font-bold text-sm border border-gray-200 dark:border-gray-700 w-full text-center">
                                                        Job {job.status?.toLowerCase().replace('_', ' ')}
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>

                    {/* Modal */}

                    {modalOpen && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                            <div className="bg-white dark:bg-[#1e1e1e] rounded-3xl p-8 w-full max-w-sm text-center shadow-2xl relative animate-in fade-in zoom-in duration-200 transition-colors">
                                <h3 className="text-xl font-bold text-[#110028] dark:text-white mb-4">Notification</h3>
                                <p className="text-gray-600 dark:text-gray-300 mb-8">{modalMessage}</p>
                                <button
                                    onClick={() => setModalOpen(false)}
                                    className="w-full bg-[#5D7DF3] text-white font-bold py-3 px-6 rounded-xl hover:bg-blue-600 transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        </div>

                    )}
                </>
            )}
        </>
    );
}
