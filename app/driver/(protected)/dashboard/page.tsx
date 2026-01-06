"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
    FaStar,
    FaRegClock,
    FaMapMarkerAlt,
    FaExclamationTriangle
} from "react-icons/fa";
import { useStatus } from "@/components/StatusContext";
import { useUser } from "@/components/UserContext";
import { useDriverSearch } from "@/components/DriverSearchContext";
import DriverOnboardingModal from "@/components/DriverOnboardingModal";

export default function DriverDashboard() {
    const { user } = useUser();
    const router = useRouter();
    const { isOnline } = useStatus();
    const { searchTerm } = useDriverSearch();
    const [activeTab, setActiveTab] = useState("dashboard");
    const [loading, setLoading] = useState(true);

    // Default stats state
    const [stats, setStats] = useState([
        { label: "Today's Earnings", value: "£0.00", icon: "/Assets/Label.svg" },
        { label: "Active Jobs", value: "0", icon: "/Assets/material-symbols_post-outline-rounded.svg" },
        { label: "Rating", value: "New", icon: "/Assets/streamline-plump_file-report.svg" },
        { label: "Hours Online", value: "0h", icon: "/Assets/tabler_clock.svg" },
    ]);

    const [activeJobsList, setActiveJobsList] = useState<any[]>([]);

    const filteredActiveJobs = activeJobsList.filter(job => {
        if (!searchTerm) return true;
        const searchTerms = searchTerm.toLowerCase().trim().split(/\s+/).filter(Boolean); // Split into words
        if (searchTerms.length === 0) return true;

        const priceStr = job.price ? job.price.toString() : '';

        // Combine all searchable data into one string
        const searchableText = [
            job.customerName || "Customer",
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
            job.rating || "New",
            job.title || "Recovery Job",
            job.company || ""
        ].join(" ").toLowerCase();

        // Check if EVERY search term is present in the searchable text
        return searchTerms.every(term => searchableText.includes(term));
    });

    const [showOnboardingModal, setShowOnboardingModal] = useState(false);

    useEffect(() => {
        if (!loading && user) {
            const hasDocs = user?.documents && (
                user.documents?.driverLicense?.status === 'pending' ||
                user.documents?.driverLicense?.frontUrl ||
                user.documents?.insurance?.url
            );

            // Show modal if unverified and no documents uploaded
            if (!user.isVerified && !hasDocs) {
                // Check if we already showed it this session to avoid annoyance? 
                // For now, let's just show it. 
                // Ideally we could use sessionStorage.
                const hasSeen = sessionStorage.getItem('hasSeenOnboarding');
                if (!hasSeen) {
                    setShowOnboardingModal(true);
                    sessionStorage.setItem('hasSeenOnboarding', 'true');
                }
            }
        }
    }, [user, loading]);

    const fetchDashboardData = async () => {
        if (!user || !user.email) {
            setLoading(false);
            return;
        }

        try {
            const res = await fetch(`/api/driver/dashboard?email=${user.email}`);
            const data = await res.json();

            if (res.ok) {
                setStats([
                    { label: "Today's Earnings", value: data.stats.earnings, icon: "/Assets/iconoir_dollar.svg" },
                    { label: "Active Jobs", value: data.stats.activeJobs.toString(), icon: "/Assets/material-symbols_post-outline-rounded.svg" },
                    { label: "Rating", value: data.stats.rating, icon: "/Assets/streamline-plump_file-report.svg" },
                    { label: "Hours Online", value: data.stats.hoursOnline, icon: "/Assets/tabler_clock.svg" },
                ]);
                setActiveJobsList(data.activeJobs);
            }
        } catch (error) {
            console.error("Failed to fetch dashboard data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();

        // Poll every minute if context says we are online
        const interval = setInterval(() => {
            if (isOnline) {
                fetchDashboardData();
            }
        }, 60000);

        return () => clearInterval(interval);
    }, [user?.email, isOnline]);

    if (loading) {
        return <div className="p-8 text-center text-[#110028]">Loading dashboard...</div>;
    }

    // Check if user has uploaded documents
    const hasDocuments = user?.documents && (
        user.documents?.driverLicense?.status === 'pending' ||
        user.documents?.driverLicense?.frontUrl ||
        user.documents?.insurance?.url
    );

    // Check if user has vehicle details (checking a required field like regNumber or carModel)
    const hasVehicleDetails = user?.vehicleDetails && (
        user.vehicleDetails?.regNumber ||
        user.vehicleDetails?.carModel
    );

    const isProfileComplete = hasDocuments && hasVehicleDetails;

    // Only show "Complete Your Profile" if not verified AND (documents missing OR vehicle missing)
    const showOnboardingBanner = (!user?.isVerified) && !isProfileComplete;

    // Show "Account Under Review" if not verified BUT profile IS complete
    const showUnderReviewBanner = (!user?.isVerified) && isProfileComplete;

    return (
        <>
            <DriverOnboardingModal
                isOpen={showOnboardingModal}
                onClose={() => setShowOnboardingModal(false)}
            />

            {/* Onboarding Banner for New/Unverified Drivers (No Docs) */}
            {showOnboardingBanner && (
                <div className="bg-[#110028] rounded-2xl p-6 md:p-8 mb-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                    <div className="flex-1 relative z-10">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-[#110028]">
                                <FaExclamationTriangle className="text-xl" />
                            </div>
                            <h2 className="text-xl md:text-2xl font-bold">Complete Your Profile</h2>
                        </div>
                        <p className="text-white/80 max-w-xl">
                            Welcome to Drivaq! To start accepting jobs and earning money, you need to verify your account by uploading the required documents.
                        </p>
                    </div>

                    <button
                        onClick={() => router.push('/driver/documents')}
                        className="relative z-10 bg-white text-[#110028] px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg whitespace-nowrap"
                    >
                        Upload Documents
                    </button>
                </div>
            )}

            {/* Account Under Review Banner (Docs Uploaded) */}
            {showUnderReviewBanner && (
                <div className="bg-white rounded-3xl p-8 mb-8 border border-yellow-100 shadow-sm text-center flex flex-col items-center">
                    <div className="w-16 h-16 bg-yellow-50 rounded-full flex items-center justify-center text-yellow-500 text-2xl mb-4">
                        <FaExclamationTriangle />
                    </div>
                    <h2 className="text-2xl font-bold text-[#110028] mb-2">Account Under Review</h2>
                    <p className="text-gray-500 max-w-lg mb-4">
                        Your documents are currently being reviewed by our admin team. You will not be able to see or accept jobs until your account is verified.
                    </p>
                    <p className="text-xs text-gray-400">Typical review time: 24-48 hours.</p>
                </div>
            )}

            <h1 className="text-3xl font-bold text-[#110028] mb-8">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-[linear-gradient(135deg,#6359E8_0%,#110028_100%)] flex items-center justify-center">
                            <Image
                                src={stat.icon}
                                alt={stat.label}
                                width={22}
                                height={22}
                                className="object-contain w-5 h-5"
                            />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-500">{stat.label}</p>
                            <p className="text-xl font-bold text-[#110028]">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mb-20">
                <h2 className="text-2xl font-bold text-[#110028] mb-6">Active Jobs ({filteredActiveJobs.length})</h2>

                {filteredActiveJobs.length === 0 ? (
                    <div className="text-gray-500 bg-white p-6 rounded-3xl border border-gray-100 text-center">
                        <p>No active jobs matched your search.</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {filteredActiveJobs.map((job, index) => (
                            <div key={job._id || index} className="bg-white p-6 rounded-3xl border border-[#110028] shadow-sm relative overflow-hidden flex items-center justify-between">
                                {/* Left Content */}
                                <div className="flex-1">
                                    <div className="mb-6">
                                        <h3 className="text-2xl font-bold text-black mb-1">{job.customerName || "Customer"}</h3>
                                        <p className="text-gray-400 text-xs">{job.pickup.split(',')[0]} to {job.dropoff.split(',')[0]}</p>
                                    </div>

                                    {/* Info Row */}
                                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-gray-400 text-[10px] md:text-xs mb-8">
                                        <div className="flex items-center gap-1.5">
                                            <FaMapMarkerAlt className="text-lg" />
                                            <span>{job.distance}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <FaRegClock />
                                            <span>{job.time}</span>
                                        </div>
                                        {job.reg && <span>Reg: {job.reg}</span>}
                                        <span>vehicle type: {job.vehicleType}</span>
                                    </div>

                                    {/* Route Visual */}
                                    <div className="relative pl-2">
                                        {/* Connecting Line */}
                                        <div className="absolute left-[17px] top-4 bottom-7 w-[1px] bg-gray-300" />

                                        {/* Pickup */}
                                        <div className="flex items-center gap-3 mb-4 relative z-10">
                                            <div className="w-5 flex justify-center flex-shrink-0">
                                                <FaMapMarkerAlt className="text-[#FF5F5F] text-lg" />
                                            </div>
                                            <p className="text-gray-400 text-[10px]">Pickup: {job.pickup}</p>
                                        </div>

                                        {/* Dropoff */}
                                        <div className="flex items-center gap-3 relative z-10">
                                            <div className="w-5 flex justify-center flex-shrink-0">
                                                <FaMapMarkerAlt className="text-[#FF5F5F] text-lg" />
                                            </div>
                                            <p className="text-gray-400 text-[10px]">Dropoff: {job.dropoff}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Content - Price & Rating */}
                                <div className="text-center pl-6">
                                    <p className="text-2xl font-bold text-[#110028]">{job.price}</p>
                                    <div className="flex items-center justify-center gap-1 text-yellow-400 text-sm font-bold mt-1">
                                        <FaStar />
                                        <span>{job.rating}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
