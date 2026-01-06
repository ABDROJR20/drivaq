"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FaStar, FaExclamationTriangle } from "react-icons/fa";
import { useUser } from "@/components/UserContext";
import { useDriverSearch } from "@/components/DriverSearchContext";
import DriverChatInterface from "@/components/DriverChatInterface";

export default function ActiveJobs() {
    const router = useRouter();
    const { user } = useUser();
    const { searchTerm } = useDriverSearch();
    const [activeJobs, setActiveJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isVerified, setIsVerified] = useState(true); // Default to true, update based on API
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [selectedChatJobId, setSelectedChatJobId] = useState<string | null>(null);

    // Filter Logic
    const filterJobs = (jobs: any[]) => {
        if (!searchTerm) return jobs;
        const searchTerms = searchTerm.toLowerCase().trim().split(/\s+/).filter(Boolean);
        if (searchTerms.length === 0) return jobs;

        return jobs.filter(job => {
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

            return searchTerms.every(term => searchableText.includes(term));
        });
    };

    const filteredActiveJobs = filterJobs(activeJobs);

    const fetchJobs = async () => {
        if (!user || !user.email) return;

        try {
            const userStr = localStorage.getItem("user");
            let email = "";
            if (userStr) {
                const userData = JSON.parse(userStr);
                email = userData.email;
            }

            const url = email ? `/api/driver/jobs?email=${encodeURIComponent(email)}` : '/api/driver/jobs';
            const res = await fetch(url);
            const data = await res.json();

            if (res.ok) {
                if (data.isVerified === false) {
                    setIsVerified(false);
                    setActiveJobs([]);
                } else {
                    setIsVerified(true);
                    const accepted = data.jobs.filter((job: any) => job.status === 'ACCEPTED' || job.status === 'IN_PROGRESS');
                    setActiveJobs(accepted);
                }
            }
        } catch (error) {
            console.error("Failed to fetch jobs:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user && user.email) {
            fetchJobs();
        }
        // Poll for new jobs
        const interval = setInterval(() => {
            if (user && user.email) fetchJobs();
        }, 10000);
        return () => clearInterval(interval);
    }, [user]);

    const [confirmCompleteId, setConfirmCompleteId] = useState<string | null>(null);

    const handleAction = async (jobId: string, action: 'accept' | 'complete' | 'decline') => {
        try {
            const payload: any = { action };
            if (action === 'accept') {
                if (user && user.email) {
                    payload.driverEmail = user.email;
                } else {
                    alert("You must be logged in to accept jobs.");
                    return;
                }
            }

            const res = await fetch(`/api/driver/jobs/${jobId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                fetchJobs(); // Refresh lists
            } else {
                const err = await res.json();
                alert(`Failed to ${action}: ${err.message}`);
            }
        } catch (error) {
            console.error(`Error performing ${action}:`, error);
        }
    };

    if (loading) {
        return <div className="p-8 text-center">Loading jobs...</div>;
    }

    if (isChatOpen && selectedChatJobId) {
        return (
            <div className="h-[75vh] animate-in fade-in slide-in-from-right-8 duration-300">
                <DriverChatInterface
                    onClose={() => setIsChatOpen(false)}
                    job={activeJobs.find(j => j._id === selectedChatJobId)}
                    currentUserEmail={user?.email}
                />
            </div>
        );
    }

    return (
        <>
            {confirmCompleteId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-in zoom-in duration-200">
                        <h3 className="text-xl font-bold text-[#110028] mb-2">Complete Job?</h3>
                        <p className="text-gray-500 mb-6">Are you sure you have completed this recovery job? This action cannot be undone.</p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setConfirmCompleteId(null)}
                                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    handleAction(confirmCompleteId, 'complete');
                                    setConfirmCompleteId(null);
                                }}
                                className="flex-1 py-2.5 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30"
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {!isVerified ? (
                <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl border border-gray-100 shadow-sm text-center min-h-[400px]">
                    {/* Check if user has uploaded documents AND vehicle details to decide which screen to show */}
                    {(
                        (user?.documents?.driverLicense?.status === 'pending' ||
                            user?.documents?.driverLicense?.frontUrl ||
                            user?.documents?.insurance?.url
                        ) && (
                            user?.vehicleDetails?.regNumber ||
                            user?.vehicleDetails?.carModel
                        )
                    ) ? (
                        // CASE 1: PROFILE COMPLETE (Docs + Vehicle) -> UNDER REVIEW (Image 2 Style)
                        <>
                            <div className="w-16 h-16 bg-yellow-50 text-yellow-500 rounded-full flex items-center justify-center text-3xl mb-6">
                                <FaExclamationTriangle />
                            </div>
                            <h2 className="text-2xl font-bold text-[#110028] mb-3">Account Under Review</h2>
                            <p className="text-gray-500 max-w-md mb-2">
                                Your documents and vehicle details are currently being reviewed by our admin team. You will not be able to see or accept jobs until your account is verified.
                            </p>
                            <p className="text-sm text-gray-400">Typical review time: 24-48 hours.</p>
                        </>
                    ) : (
                        // CASE 2: INCOMPLETE PROFILE -> PROMPT TO UPLOAD (Image 1 Style)
                        <>
                            <div className="w-20 h-20 bg-[#110028] text-white rounded-full flex items-center justify-center text-3xl mb-6 shadow-lg shadow-purple-900/20">
                                <FaExclamationTriangle />
                            </div>
                            <h2 className="text-2xl font-bold text-[#110028] mb-3">Complete Your Profile</h2>
                            <p className="text-gray-500 max-w-md mb-8">
                                You need to complete your profile verification (Documents & Vehicle Details) before you can view and accept jobs.
                            </p>
                            <div className="flex flex-col gap-3 w-full max-w-xs">
                                <button
                                    onClick={() => router.push('/driver/documents')}
                                    className="bg-[#110028] text-white px-8 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-lg"
                                >
                                    Upload Documents
                                </button>
                                <button
                                    onClick={() => router.push('/driver/vehicle')}
                                    className="bg-white border-2 border-[#110028] text-[#110028] px-8 py-3 rounded-xl font-bold hover:bg-gray-50 transition-all"
                                >
                                    Add Vehicle Details
                                </button>
                            </div>
                        </>
                    )}
                </div>
            ) : (
                <>
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-[#110028] mb-1">Active Jobs & Requests</h1>
                        <p className="text-black text-sm">Manage your current Jobs and incoming requests</p>
                    </div>

                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-[#110028] mb-6">Currently Active ({filteredActiveJobs.length})</h2>
                        {filteredActiveJobs.length === 0 ? (
                            <p className="text-gray-500">No active jobs found.</p>
                        ) : (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {filteredActiveJobs.map((job, index) => (
                                    <div key={job._id || index} className="bg-white p-6 rounded-3xl border border-blue-200 shadow-sm">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-2xl font-bold text-[#110028]">{job.customerName || job.company || job.title}</h3>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <div className="flex text-yellow-400 text-xs">
                                                        {[...Array(5)].map((_, i) => (
                                                            <FaStar key={i} className={i < 4 ? "" : "text-gray-300"} />
                                                        ))}
                                                    </div>
                                                    <span className="text-yellow-400 text-xs font-bold">{job.rating || "New"}</span>
                                                </div>
                                                <div className="flex items-center gap-1 mt-1">
                                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                                    <span className="text-[10px] text-gray-500 whitespace-nowrap">{job.status}</span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-2xl font-bold text-[#110028]">£{job.price}</p>
                                                <p className="text-xs text-gray-400">{job.time}</p>
                                            </div>
                                        </div>

                                        <div className="space-y-4 mb-6 relative">
                                            {/* Vertical Line */}
                                            <div className="absolute left-[9px] top-2 bottom-6 w-[2px] bg-gray-200 -z-10"></div>

                                            <div className="flex items-start gap-3">
                                                <div className="relative w-5 h-5 flex-shrink-0 mt-0.5">
                                                    <Image src="/Assets/location black.png" alt="Pickup" width={20} height={20} className="object-contain" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-[#110028]">Pickup</p>
                                                    <p className="text-xs text-gray-500">{job.pickup}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-start gap-3">
                                                <div className="relative w-5 h-5 flex-shrink-0 mt-0.5">
                                                    <Image src="/Assets/location red.png" alt="Dropoff" width={20} height={20} className="object-contain" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-[#110028]">Dropoff</p>
                                                    <p className="text-xs text-gray-500">{job.dropoff}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <p className="text-xs text-gray-500 mb-6">{job.distance}</p>

                                        <div className="flex gap-4">
                                            <button
                                                onClick={() => setConfirmCompleteId(job._id)}
                                                className="flex-1 bg-[#5D7DF3] text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-600 transition-colors"
                                            >
                                                Complete
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setSelectedChatJobId(job._id);
                                                    setIsChatOpen(true);
                                                }}
                                                className="flex-1 bg-white text-[#110028] border border-[#110028] py-3 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors"
                                            >
                                                Chat
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </>
            )}
        </>
    );
}
