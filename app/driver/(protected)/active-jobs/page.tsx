"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FaStar, FaExclamationTriangle } from "react-icons/fa";
import { useUser } from "@/components/UserContext";
import { useDriverSearch } from "@/components/DriverSearchContext";
import DriverChatInterface from "@/components/DriverChatInterface";
import JobTrackingView from "@/components/JobTrackingView";

import { useNotifications } from "@/components/NotificationProvider"; // Added import


export default function ActiveJobs() {
    const router = useRouter();
    const { user } = useUser();
    const { searchTerm } = useDriverSearch();
    const [activeJobs, setActiveJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isVerified, setIsVerified] = useState(true); // Default to true, update based on API
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [selectedChatJobId, setSelectedChatJobId] = useState<string | null>(null);
    const [cancelModalOpen, setCancelModalOpen] = useState(false);
    const [jobToCancel, setJobToCancel] = useState<string | null>(null);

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
                    const accepted = data.jobs.filter((job: any) => ['ACCEPTED', 'IN_PROGRESS', 'EN_ROUTE', 'ARRIVED'].includes(job.status));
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
    }, [user]);

    // Socket Auto-Refresh
    const { socket } = useNotifications();

    useEffect(() => {
        if (!socket) return;

        const handleUpdate = (notif: any) => {
            // Listen for events that affect active jobs
            if (['job_update', 'job_cancelled', 'job_completed', 'job_assigned'].includes(notif.type)) {
                console.log("[ActiveJobs] Real-time update received:", notif.type);
                fetchJobs();
            }
        };

        socket.on('notification', handleUpdate);

        return () => {
            socket.off('notification', handleUpdate);
        };
    }, [socket]);

    // Polling backup (keep for reliability)
    useEffect(() => {
        if (!user) return;
        const interval = setInterval(() => {
            if (user && user.email) fetchJobs();
        }, 10000);
        return () => clearInterval(interval);
    }, [user]);

    const [selectedTrackingJobId, setSelectedTrackingJobId] = useState<string | null>(null);

    const handleAction = async (jobId: string, action: 'accept' | 'complete' | 'decline' | 'cancel') => {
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
        return <div className="p-8 text-center text-[#110028] dark:text-white">Loading jobs...</div>;
    }

    if (isChatOpen && selectedChatJobId) {
        return (
            <div className="h-[85vh] animate-in fade-in slide-in-from-right-8 duration-300">
                <DriverChatInterface
                    onClose={() => setIsChatOpen(false)}
                    job={activeJobs.find(j => j._id === selectedChatJobId)}
                    currentUserEmail={user?.email}
                />
            </div>
        );
    }

    const jobToTrack = activeJobs.find(j => j._id === selectedTrackingJobId);

    if (selectedTrackingJobId) {
        if (!jobToTrack) {
            // Job might have been completed or removed while viewing
            setSelectedTrackingJobId(null);
            return null;
        }

        return (
            <div className="h-[85vh] animate-in fade-in slide-in-from-right-8 duration-300">
                <JobTrackingView
                    onClose={() => {
                        setSelectedTrackingJobId(null);
                        fetchJobs();
                    }}
                    job={jobToTrack}
                />
            </div>
        );
    }

    return (
        <>
            {!isVerified ? (
                <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-[#1a1a1a] rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm text-center min-h-[400px]">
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
                            <h2 className="text-2xl font-bold text-[#110028] dark:text-white mb-3">Account Under Review</h2>
                            <p className="text-gray-500 dark:text-gray-400 max-w-md mb-2">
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
                            <h2 className="text-2xl font-bold text-[#110028] dark:text-white mb-3">Complete Your Profile</h2>
                            <p className="text-gray-500 dark:text-gray-400 max-w-md mb-8">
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
                                    className="bg-white dark:bg-transparent border-2 border-[#110028] dark:border-white text-[#110028] dark:text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-50 dark:hover:bg-white/10 transition-all"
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
                        <h1 className="text-3xl font-bold text-[#110028] dark:text-white mb-1">Active Jobs & Requests</h1>
                        <p className="text-black dark:text-gray-300 text-sm">Manage your current Jobs and incoming requests</p>
                    </div>

                    {/* Safety Notice Block */}
                    <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/30 rounded-2xl p-4 mb-8 flex items-start gap-4">
                        <div className="bg-yellow-100 dark:bg-yellow-900/30 p-2 rounded-lg text-yellow-600 dark:text-yellow-400 shrink-0">
                            <FaExclamationTriangle size={20} />
                        </div>
                        <div>
                            <h3 className="font-bold text-[#110028] dark:text-white text-sm mb-1">Safety First</h3>
                            <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1 list-disc list-inside">
                                <li>Stand in a safe location if on the hard shoulder.</li>
                                <li>Follow motorway safety guidance explicitly.</li>
                                <li><strong>EVs:</strong> Ensure high-voltage verification and additional safety steps before recovery.</li>
                            </ul>
                        </div>
                    </div>

                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-[#110028] dark:text-white mb-6">Currently Active ({filteredActiveJobs.length})</h2>
                        {filteredActiveJobs.length === 0 ? (
                            <p className="text-gray-500 dark:text-gray-400">No active jobs found.</p>
                        ) : (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {filteredActiveJobs.map((job, index) => (
                                    <div key={job._id || index} className="bg-white dark:bg-[#1a1a1a] p-6 rounded-3xl border border-blue-200 dark:border-gray-800 shadow-sm">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-2xl font-bold text-[#110028] dark:text-white">{job.customerName || job.company || job.title}</h3>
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
                                                    <span className="text-[10px] text-gray-500 dark:text-gray-400 whitespace-nowrap">{job.status}</span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-2xl font-bold text-[#110028] dark:text-white">£{job.price}</p>
                                                <p className="text-xs text-gray-400">{job.time}</p>
                                            </div>
                                        </div>

                                        <div className="space-y-4 mb-6 relative">
                                            {/* Vertical Line */}
                                            <div className="absolute left-[9px] top-2 bottom-6 w-[2px] bg-gray-200 dark:bg-gray-700 -z-10"></div>

                                            <div className="flex items-start gap-3">
                                                <div className="relative w-5 h-5 shrink-0 mt-0.5">
                                                    <Image src="/Assets/location black.png" alt="Pickup" width={20} height={20} className="object-contain dark:invert" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-[#110028] dark:text-white">Pickup</p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">{job.pickup}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-start gap-3">
                                                <div className="relative w-5 h-5 shrink-0 mt-0.5">
                                                    <Image src="/Assets/location red.png" alt="Dropoff" width={20} height={20} className="object-contain" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-[#110028] dark:text-white">Dropoff</p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">{job.dropoff}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">{job.distance}</p>

                                        <div className="flex gap-4">
                                            <button
                                                onClick={() => setSelectedTrackingJobId(job._id)}
                                                className="flex-1 bg-[#110028] dark:bg-white text-white dark:text-[#110028] py-3 rounded-xl font-bold text-sm hover:bg-gray-900 dark:hover:bg-gray-200 transition-colors shadow-lg"
                                            >
                                                Update Status
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setSelectedChatJobId(job._id);
                                                    setIsChatOpen(true);
                                                }}
                                                className="flex-1 bg-white dark:bg-transparent text-[#110028] dark:text-white border border-[#110028] dark:border-gray-600 py-3 rounded-xl font-bold text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                            >
                                                Chat
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => {
                                                setJobToCancel(job._id);
                                                setCancelModalOpen(true);
                                            }}
                                            className="w-full mt-3 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/30 py-3 rounded-xl font-bold text-sm hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
                                        >
                                            Cancel Job
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </>
            )}

            {/* Cancel Confirmation Modal */}
            {cancelModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-[#1a1a1a] rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-gray-100 dark:border-gray-800 scale-100 animate-in zoom-in-95 duration-200">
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
                                onClick={() => {
                                    setCancelModalOpen(false);
                                    setJobToCancel(null);
                                }}
                                className="flex-1 py-3.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                            >
                                Keep Job
                            </button>
                            <button
                                onClick={() => {
                                    if (jobToCancel) {
                                        handleAction(jobToCancel, 'cancel');
                                        setCancelModalOpen(false);
                                        setJobToCancel(null);
                                    }
                                }}
                                className="flex-1 py-3.5 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20"
                            >
                                Yes, Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
