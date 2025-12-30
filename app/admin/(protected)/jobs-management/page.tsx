"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useAdminSearch } from "@/components/AdminSearchContext";

interface JobStat {
    title: string;
    value: string;
    icon: string;
}

interface Job {
    id: string;
    title: string;
    pickup: string;
    dropoff: string;
    driverName: string;
    price: string;
    createdAt: string;
    status: string;
}

export default function JobsManagement() {
    // Search and Filter States
    const { searchTerm, setSearchTerm } = useAdminSearch();
    const [statusFilter, setStatusFilter] = useState("All");
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [stats, setStats] = useState<JobStat[]>([]);
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobData = async () => {
            try {
                const response = await fetch('/api/admin/jobs');
                const data = await response.json();
                if (response.ok) {
                    setStats(data.stats);
                    setJobs(data.jobs);
                }
            } catch (error) {
                console.error("Failed to fetch jobs data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchJobData();
    }, []);

    const filteredJobs = jobs.filter(job => {
        const matchesSearch =
            job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.pickup.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.driverName.toLowerCase().includes(searchTerm.toLowerCase());

        let matchesStatus = true;
        if (statusFilter !== "All") {
            if (statusFilter === "Available") matchesStatus = job.status === "AVAILABLE";
            else if (statusFilter === "Accepted") matchesStatus = ["ACCEPTED", "IN_PROGRESS"].includes(job.status);
            else if (statusFilter === "Completed") matchesStatus = job.status === "COMPLETED";
        }

        return matchesSearch && matchesStatus;
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#110028]"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8 font-sans">
            {/* Header Section */}
            <div>
                <h1
                    className="text-[#110028] mb-1"
                    style={{
                        fontFamily: '"Segoe UI", sans-serif',
                        fontWeight: 700,
                        fontSize: '35px',
                        lineHeight: '100%',
                        letterSpacing: '0%'
                    }}
                >
                    Jobs Management
                </h1>
                <p className="text-gray-600 text-sm">Manage and monitor your business operations</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white rounded-[20px] p-5 flex items-center gap-4 shadow-sm border border-gray-100">
                        <div
                            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{ background: "linear-gradient(147.84deg, #6359E8 7.16%, #110028 92.84%)" }}
                        >
                            <Image
                                src={stat.icon}
                                alt={stat.title}
                                width={20}
                                height={20}
                                className="object-contain brightness-0 invert"
                            />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-[#110028] mb-0.5">{stat.title}</p>
                            <p className="text-lg font-bold text-[#110028]">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* All Jobs Section */}
            <div className="space-y-6">
                <h2
                    className="text-[#110028]"
                    style={{
                        fontFamily: '"Segoe UI", sans-serif',
                        fontWeight: 700,
                        fontSize: '25px',
                        lineHeight: '100%',
                        letterSpacing: '0%'
                    }}
                >
                    All Jobs
                </h2>

                {/* Filter & Search */}
                <div className="flex flex-col sm:flex-row gap-4 justify-between">
                    <div className="relative flex-1 max-w-2xl">
                        <input
                            type="text"
                            placeholder="Search Jobs"
                            className="w-full pl-6 pr-12 py-3 bg-white border border-[#5D7DF3] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5D7DF3]/20 text-gray-600 placeholder:text-gray-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                    </div>
                    <div className="relative">
                        <button
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            onBlur={() => setTimeout(() => setIsFilterOpen(false), 200)}
                            className="w-full sm:w-48 py-3 bg-white border border-[#5D7DF3] text-[#110028] font-bold rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                        >
                            <span>Filter {statusFilter !== 'All' ? `(${statusFilter})` : ''}</span>
                        </button>

                        {isFilterOpen && (
                            <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-20 overflow-hidden py-1">
                                {["All", "Available", "Accepted", "Completed"].map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => setStatusFilter(option)}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${statusFilter === option ? 'text-[#5D7DF3] font-bold' : 'text-gray-700'}`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-hidden overflow-y-auto max-h-[600px] custom-scrollbar">
                        <table className="w-full border-collapse">
                            <thead className="sticky top-0 z-10 bg-[#110028]">
                                <tr className="text-white">
                                    <th className="px-8 py-5 text-left font-medium text-sm whitespace-nowrap">Job Title</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm whitespace-nowrap">Location</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm whitespace-nowrap">Driver</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm whitespace-nowrap">Amount</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm whitespace-nowrap">Date</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm whitespace-nowrap">Status</th>
                                    <th className="px-6 py-5 text-center font-medium text-sm whitespace-nowrap">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredJobs.map((job) => (
                                    <tr key={job.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-8 py-5 text-sm text-[#110028] font-medium">{job.title}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028] min-w-[200px]">{job.pickup}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028]">{job.driverName}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028]">
                                            {job.price.startsWith('£') ? job.price : `£${job.price}`}
                                        </td>
                                        <td className="px-6 py-5 text-sm text-[#110028] whitespace-nowrap">
                                            {new Date(job.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className={`text-xs whitespace-nowrap px-3 py-1 rounded-full font-medium ${job.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                                                job.status === 'IN_PROGRESS' || job.status === 'ACCEPTED' ? 'bg-blue-100 text-blue-700' :
                                                    job.status === 'AVAILABLE' ? 'bg-orange-100 text-orange-700' :
                                                        'bg-gray-100 text-gray-700'
                                                }`}>
                                                {job.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-center">
                                            <button className="text-[#110028] hover:bg-gray-100 p-1 rounded-full transition-colors">
                                                <BsThreeDotsVertical />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {filteredJobs.length === 0 && (
                                    <tr>
                                        <td colSpan={7} className="px-8 py-10 text-center text-gray-500 font-medium">
                                            No jobs found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
