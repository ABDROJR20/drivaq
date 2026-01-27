"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import { BsThreeDotsVertical } from "react-icons/bs";
import toast from "react-hot-toast";
import { useAdminSearch } from "@/components/AdminSearchContext";
import Pagination from "@/components/Pagination";
import { formatDateToUK } from "@/lib/dateUtils";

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
    driverId?: string | null;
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
    const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);


    const [jobToDelete, setJobToDelete] = useState<string | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // New Actions State
    const [driverToBlock, setDriverToBlock] = useState<{ id: string, name: string } | null>(null);
    const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
    const [jobToRevert, setJobToRevert] = useState<string | null>(null);
    const [isRevertModalOpen, setIsRevertModalOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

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

    useEffect(() => {
        fetchJobData();

        // Close menu on outside click
        const handleClickOutside = () => setActiveMenuId(null);
        window.addEventListener('click', handleClickOutside);
        return () => window.removeEventListener('click', handleClickOutside);
    }, []);

    const handleDeleteJob = (id: string) => {
        setJobToDelete(id);
        setIsDeleteModalOpen(true);
        setActiveMenuId(null);
    };

    const confirmDelete = async () => {
        if (!jobToDelete) return;
        setIsDeleting(true);

        try {
            const res = await fetch(`/api/admin/jobs/${jobToDelete}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                fetchJobData(); // Refresh list
                setIsDeleteModalOpen(false);
                setJobToDelete(null);
            } else {
                toast.error("Failed to delete job");
            }
        } catch (error) {
            console.error("Error deleting job:", error);
        } finally {
            setIsDeleting(false);
        }
    };

    const handleBlockDriver = async () => {
        if (!driverToBlock) return;
        setIsProcessing(true);
        try {
            const res = await fetch(`/api/admin/drivers/${driverToBlock.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'suspended' }),
            });
            if (res.ok) {
                toast.success(`Driver ${driverToBlock.name} has been blocked.`);
                fetchJobData();
                setIsBlockModalOpen(false);
                setDriverToBlock(null);
            } else {
                toast.error("Failed to block driver");
            }
        } catch (error) {
            console.error("Error blocking driver:", error);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleRevertStatus = async () => {
        if (!jobToRevert) return;
        setIsProcessing(true);
        try {
            const res = await fetch(`/api/admin/jobs/${jobToRevert}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'AVAILABLE', driverEmail: null }),
            });
            if (res.ok) {
                fetchJobData();
                setIsRevertModalOpen(false);
                setJobToRevert(null);
            } else {
                toast.error("Failed to revert job status");
            }
        } catch (error) {
            console.error("Error reverting job:", error);
        } finally {
            setIsProcessing(false);
        }
    };

    const filteredJobs = jobs.filter(job => {
        let matchesSearch = true;
        if (searchTerm) {
            const searchLower = searchTerm.toLowerCase();
            matchesSearch =
                (job.title || "").toLowerCase().includes(searchLower) ||
                (job.pickup || "").toLowerCase().includes(searchLower) ||
                (job.driverName || "").toLowerCase().includes(searchLower);
        }

        let matchesStatus = true;
        if (statusFilter && statusFilter !== "All") {
            const statusUpper = (job.status || "").toUpperCase();
            if (statusFilter === "Available") matchesStatus = statusUpper === "AVAILABLE";
            else if (statusFilter === "Accepted") matchesStatus = ["ACCEPTED", "IN_PROGRESS"].includes(statusUpper);
            else if (statusFilter === "Completed") matchesStatus = statusUpper === "COMPLETED";
        }

        return matchesSearch && matchesStatus;
    });

    // Reset pagination
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, statusFilter]);

    const paginatedJobs = filteredJobs.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );


    const handleStatusFilterChange = (option: string) => {
        setStatusFilter(option);
        setIsFilterOpen(false);
    };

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
                    className="text-[#110028] dark:text-white mb-1"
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
                <p className="text-gray-600 dark:text-gray-400 text-sm">Manage and monitor your business operations</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white dark:bg-[#1a1a1a] rounded-[20px] p-5 flex items-center gap-4 shadow-sm border border-gray-100 dark:border-gray-800">
                        <div
                            className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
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
                            <p className="text-sm font-bold text-[#110028] dark:text-gray-300 mb-0.5">{stat.title}</p>
                            <p className="text-lg font-bold text-[#110028] dark:text-white">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* All Jobs Section */}
            <div className="space-y-6">
                <h2
                    className="text-[#110028] dark:text-white"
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
                            className="w-full pl-6 pr-12 py-3 bg-white dark:bg-[#1a1a1a] border border-[#5D7DF3] dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5D7DF3]/20 text-gray-600 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-xl" />
                    </div>
                    <div className="relative">
                        <button
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className="w-full sm:w-48 py-3 bg-white dark:bg-[#1a1a1a] border border-[#5D7DF3] dark:border-gray-700 text-[#110028] dark:text-white font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
                        >
                            <span>Filter {statusFilter !== 'All' ? `(${statusFilter})` : ''}</span>
                        </button>

                        {isFilterOpen && (
                            <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-[#1a1a1a] rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 z-20 overflow-hidden py-1">
                                {["All", "Available", "Accepted", "Completed"].map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => handleStatusFilterChange(option)}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-white/5 ${statusFilter === option ? 'text-[#5D7DF3] font-bold bg-blue-50 dark:bg-white/10' : 'text-gray-700 dark:text-gray-300'}`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white dark:bg-[#1a1a1a] rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden overflow-x-auto">
                    <div className="overflow-x-auto overflow-y-auto max-h-[600px] custom-scrollbar">
                        <table className="w-full border-collapse">
                            <thead className="sticky top-0 z-10 bg-[#110028] dark:bg-[#2a2a2a]">
                                <tr className="text-white">
                                    <th className="px-8 py-5 text-center font-bold text-sm whitespace-nowrap">Job Title</th>
                                    <th className="px-6 py-5 text-center font-bold text-sm whitespace-nowrap">Location</th>
                                    <th className="px-6 py-5 text-center font-bold text-sm whitespace-nowrap">Driver</th>
                                    <th className="px-6 py-5 text-center font-bold text-sm whitespace-nowrap">Amount</th>
                                    <th className="px-6 py-5 text-center font-bold text-sm whitespace-nowrap">Date</th>
                                    <th className="px-6 py-5 text-center font-bold text-sm whitespace-nowrap">Status</th>
                                    <th className="px-6 py-5 text-center font-bold text-sm whitespace-nowrap">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {paginatedJobs.map((job) => (
                                    <tr key={job.id} className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                                        <td className="px-8 py-5 text-sm text-[#110028] dark:text-gray-300 font-medium text-center">{job.title}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028] dark:text-gray-300 min-w-[200px] text-center">{job.pickup}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028] dark:text-gray-300 text-center">{job.driverName}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028] dark:text-gray-300 text-center">
                                            {job.price.startsWith('£') ? job.price : `£${job.price}`}
                                        </td>
                                        <td className="px-6 py-5 text-sm text-[#110028] dark:text-gray-300 whitespace-nowrap text-center">
                                            {formatDateToUK(job.createdAt)}
                                        </td>
                                        <td className="px-6 py-5 text-center">
                                            <span className={`text-xs whitespace-nowrap px-3 py-1 rounded-full font-medium ${job.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                                                job.status === 'IN_PROGRESS' || job.status === 'ACCEPTED' ? 'bg-blue-100 text-blue-700' :
                                                    job.status === 'AVAILABLE' ? 'bg-orange-100 text-orange-700' :
                                                        'bg-gray-100 text-gray-700'
                                                }`}>
                                                {job.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-center relative">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setActiveMenuId(activeMenuId === job.id ? null : job.id);
                                                }}
                                                className="text-[#110028] dark:text-white hover:bg-gray-100 dark:hover:bg-white/5 p-1 rounded-full transition-colors"
                                            >
                                                <BsThreeDotsVertical />
                                            </button>

                                            {activeMenuId === job.id && (
                                                <div className="absolute right-0 top-full mt-[-10px] w-48 bg-white dark:bg-[#1a1a1a] rounded-lg shadow-xl border border-gray-100 dark:border-gray-800 z-50 overflow-hidden py-1 transform translate-x-[-20px]">
                                                    {['ACCEPTED', 'IN_PROGRESS'].includes(job.status) && (
                                                        <button
                                                            onClick={() => {
                                                                setJobToRevert(job.id);
                                                                setIsRevertModalOpen(true);
                                                                setActiveMenuId(null);
                                                            }}
                                                            className="w-full text-left px-4 py-2 text-sm text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 flex items-center gap-2 font-medium"
                                                        >
                                                            Revert to Pending
                                                        </button>
                                                    )}
                                                    {job.driverId && (
                                                        <button
                                                            onClick={() => {
                                                                setDriverToBlock({ id: job.driverId!, name: job.driverName });
                                                                setIsBlockModalOpen(true);
                                                                setActiveMenuId(null);
                                                            }}
                                                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 font-medium"
                                                        >
                                                            Block Driver
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={() => handleDeleteJob(job.id)}
                                                        className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 flex items-center gap-2 font-medium"
                                                    >
                                                        Delete Job
                                                    </button>
                                                </div>
                                            )}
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
                <Pagination
                    currentPage={currentPage}
                    totalPages={Math.ceil(filteredJobs.length / itemsPerPage)}
                    onPageChange={setCurrentPage}
                />
            </div>
            {/* Delete Confirmation Modal */}
            {isDeleteModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-[#1a1a1a] rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl transform animate-in zoom-in-95 duration-200 border border-gray-100 dark:border-gray-800">
                        <div className="p-8 text-center">
                            <div className="w-20 h-20 bg-red-50 dark:bg-red-900/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-[#110028] dark:text-white mb-2 font-['Segoe UI']">Confirm Delete</h3>
                            <p className="text-gray-500 dark:text-gray-400 mb-8 px-4">
                                Are you sure you want to delete this job? This action cannot be undone.
                            </p>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => { setIsDeleteModalOpen(false); setJobToDelete(null); }}
                                    className="flex-1 py-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-[#110028] dark:text-white font-bold rounded-2xl transition-all active:scale-95"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmDelete}
                                    disabled={isDeleting}
                                    className="flex-1 py-4 bg-[#5D7DF3] hover:bg-[#4A69D4] text-white font-bold rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-95 disabled:opacity-50"
                                >
                                    {isDeleting ? 'Deleting...' : 'Delete Now'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Block Driver Modal */}
            {isBlockModalOpen && driverToBlock && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-[#1a1a1a] rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl transform animate-in zoom-in-95 duration-200 border border-gray-100 dark:border-gray-800">
                        <div className="p-8 text-center">
                            <h3 className="text-2xl font-bold text-[#110028] dark:text-white mb-2">Block Driver?</h3>
                            <p className="text-gray-500 dark:text-gray-400 mb-8 px-4">
                                Are you sure you want to block <strong>{driverToBlock.name}</strong>? They will no longer be able to accept jobs.
                            </p>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => { setIsBlockModalOpen(false); setDriverToBlock(null); }}
                                    className="flex-1 py-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-[#110028] dark:text-white font-bold rounded-2xl transition-all active:scale-95"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleBlockDriver}
                                    disabled={isProcessing}
                                    className="flex-1 py-4 bg-red-500 hover:bg-red-600 text-white font-bold rounded-2xl shadow-lg shadow-red-200 transition-all active:scale-95 disabled:opacity-50"
                                >
                                    {isProcessing ? 'Blocking...' : 'Block Driver'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Revert Job Modal */}
            {isRevertModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-[#1a1a1a] rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl transform animate-in zoom-in-95 duration-200 border border-gray-100 dark:border-gray-800">
                        <div className="p-8 text-center">
                            <h3 className="text-2xl font-bold text-[#110028] dark:text-white mb-2">Revert Job?</h3>
                            <p className="text-gray-500 dark:text-gray-400 mb-8 px-4">
                                This will change the job status back to <strong>Pending/Available</strong> and unassign the current driver.
                            </p>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => { setIsRevertModalOpen(false); setJobToRevert(null); }}
                                    className="flex-1 py-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-[#110028] dark:text-white font-bold rounded-2xl transition-all active:scale-95"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleRevertStatus}
                                    disabled={isProcessing}
                                    className="flex-1 py-4 bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-95 disabled:opacity-50"
                                >
                                    {isProcessing ? 'Reverting...' : 'Revert Job'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
