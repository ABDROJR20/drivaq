"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { useUser } from "@/components/UserContext";
import { useDriverSearch } from "@/components/DriverSearchContext";

export default function ActiveJobs() {
    const { user } = useUser();
    const { searchTerm } = useDriverSearch();
    const [activeJobs, setActiveJobs] = useState<any[]>([]);
    const [incomingRequests, setIncomingRequests] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isVerified, setIsVerified] = useState(true); // Default to true, update based on API

    // Filter Logic
    const filterJobs = (jobs: any[]) => {
        if (!searchTerm) return jobs;
        const lowerSearch = searchTerm.toLowerCase();

        return jobs.filter(job => {
            const priceStr = job.price ? job.price.toString() : '';
            // Assume price might be number or string. Construct displayed price.
            // If it already has £, don't add it. But active-jobs renders as £{job.price}, so standard assumption is it's just the value.
            // We check both raw value and formatted value.
            const displayPrice = `£${priceStr}`;

            return (
                (job.title && job.title.toLowerCase().includes(lowerSearch)) ||
                (job.customerName && job.customerName.toLowerCase().includes(lowerSearch)) ||
                (job.company && job.company.toLowerCase().includes(lowerSearch)) ||
                (job.pickup && job.pickup.toLowerCase().includes(lowerSearch)) ||
                (job.dropoff && job.dropoff.toLowerCase().includes(lowerSearch)) ||
                (job.vehicleType && job.vehicleType.toLowerCase().includes(lowerSearch)) ||
                (job.reg && job.reg.toLowerCase().includes(lowerSearch)) ||
                (priceStr.toLowerCase().includes(lowerSearch)) ||
                (displayPrice.toLowerCase().includes(lowerSearch))
            );
        });
    };

    const filteredActiveJobs = filterJobs(activeJobs);
    const filteredIncomingRequests = filterJobs(incomingRequests);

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
                    setIncomingRequests([]);
                } else {
                    setIsVerified(true);
                    const accepted = data.jobs.filter((job: any) => job.status === 'ACCEPTED' || job.status === 'IN_PROGRESS');
                    const requests = data.jobs.filter((job: any) => job.status === 'AVAILABLE');
                    setActiveJobs(accepted);
                    setIncomingRequests(requests);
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

    return (
        <>
            {!isVerified ? (
                <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl border border-yellow-200 shadow-sm text-center">
                    <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center text-3xl mb-4">
                        !
                    </div>
                    <h2 className="text-2xl font-bold text-[#110028] mb-2">Account Under Review</h2>
                    <p className="text-gray-600 max-w-md">
                        Your documents are currently being reviewed by our admin team. You will not be able to see or accept jobs until your account is verified.
                    </p>
                    <p className="text-sm text-gray-500 mt-4">Typical review time: 24-48 hours.</p>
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
                                                onClick={() => handleAction(job._id, 'complete')}
                                                className="flex-1 bg-[#5D7DF3] text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-600 transition-colors"
                                            >
                                                Complete
                                            </button>
                                            <button className="flex-1 bg-white text-[#110028] border border-[#110028] py-3 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors">
                                                Contact
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-[#110028] mb-6">Incoming Requests ({filteredIncomingRequests.length})</h2>
                        {filteredIncomingRequests.length === 0 ? (
                            <p className="text-gray-500">No incoming requests found.</p>
                        ) : (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {filteredIncomingRequests.map((request, index) => (
                                    <div key={request._id || index} className="bg-white p-6 rounded-3xl border border-blue-200 shadow-sm">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-2xl font-bold text-[#110028]">{request.customerName || request.company || request.title}</h3>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <div className="flex text-yellow-400 text-xs">
                                                        {[...Array(5)].map((_, i) => (
                                                            <FaStar key={i} className={i < 4 ? "" : "text-gray-300"} />
                                                        ))}
                                                    </div>
                                                    <span className="text-yellow-400 text-xs font-bold">{request.rating || "New"}</span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-2xl font-bold text-[#110028]">£{request.price}</p>
                                                <p className="text-xs text-gray-400">{request.time}</p>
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
                                                    <p className="text-xs text-gray-500">{request.pickup}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-start gap-3">
                                                <div className="relative w-5 h-5 flex-shrink-0 mt-0.5">
                                                    <Image src="/Assets/location red.png" alt="Dropoff" width={20} height={20} className="object-contain" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-[#110028]">Dropoff</p>
                                                    <p className="text-xs text-gray-500">{request.dropoff}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <p className="text-xs text-gray-500 mb-6">{request.distance}</p>

                                        <div className="flex gap-4">
                                            <button
                                                onClick={() => handleAction(request._id, 'accept')}
                                                className="flex-1 bg-[#5D7DF3] text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-600 transition-colors"
                                            >
                                                Accept
                                            </button>
                                            <button
                                                onClick={() => handleAction(request._id, 'decline')}
                                                className="flex-1 bg-white text-[#110028] border border-[#110028] py-3 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors"
                                            >
                                                Decline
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
