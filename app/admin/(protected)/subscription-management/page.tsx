"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useAdminSearch } from "@/components/AdminSearchContext";
import Pagination from "@/components/Pagination";

interface Subscription {
    id: string;
    customer: string;
    plan: string;
    status: string;
    amount: string;
    nextBilling: string;
    cycle: string;
}

export default function SubscriptionManagement() {
    // Search and Filter States
    const { searchTerm, setSearchTerm } = useAdminSearch();
    const [statusFilter, setStatusFilter] = useState("All"); // Changed from cycleFilter to statusFilter
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        activeCount: 0,
        mrr: 0,
        totalDrivers: 0,
        renewalRate: 'N/A'
    });

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const fetchSubscriptions = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (searchTerm) params.append('search', searchTerm);
            if (statusFilter !== 'All') params.append('status', statusFilter);

            const res = await fetch(`/api/admin/subscriptions?${params.toString()}`);
            const data = await res.json();

            if (data.subscriptions) {
                setSubscriptions(data.subscriptions);
                setStats(data.stats);
            }
        } catch (error) {
            console.error("Failed to fetch subscriptions:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchSubscriptions();
        }, 300); // Debounce search
        return () => clearTimeout(timeoutId);
    }, [searchTerm, statusFilter]);

    // Close filter dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest('.filter-container')) {
                setIsFilterOpen(false);
            }
        };

        if (isFilterOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isFilterOpen]);


    const statsCards = [
        { title: "Active Subscriptions", value: stats.activeCount, icon: "/Assets/subscription.png" },
        { title: "MRR", value: `£${stats.mrr.toFixed(2)}`, icon: "/Assets/dollar.png", iconSize: 10 },
        { title: "Total Drivers", value: stats.totalDrivers, icon: "/Assets/file report.png" },
        { title: "Renewal Rate", value: "N/A", icon: "/Assets/pending.png" },
    ];

    // Reset pagination when filter/search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, statusFilter]);

    // Correction here: use 'subscriptions' directly as the API already filters
    // Remove client-side slicing since fetching is dynamic, OR fetch all and slice client side.
    // The previous implementation fetched filtered data.
    // Let's assume the API returns ALL results matching the filter, and we slice locally for pagination.
    const paginatedSubscriptions = subscriptions.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );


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
                    Subscription Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Manage and monitor your business operations</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statsCards.map((stat, index) => (
                    <div key={index} className="bg-white dark:bg-[#1a1a1a] rounded-[20px] p-5 flex items-center gap-2 shadow-sm border border-gray-100 dark:border-gray-800">
                        <div
                            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{ background: "linear-gradient(147.84deg, #6359E8 7.16%, #110028 92.84%)" }}
                        >
                            <Image
                                src={stat.icon}
                                alt={stat.title}
                                width={stat.iconSize || 20}
                                height={stat.iconSize || 20}
                                className="object-contain brightness-0 invert"
                                unoptimized
                            />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-[#110028] dark:text-gray-300 mb-0.5 whitespace-nowrap">{stat.title}</p>
                            <p className="text-lg font-bold text-[#110028] dark:text-white">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* All Subscriptions Section */}
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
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
                        All Subscriptions
                    </h2>

                    {/* Add Subscription Button - Top Right */}
                    {/* <button className="w-full sm:w-48 py-3 bg-[#110028] text-white font-medium rounded-xl hover:bg-[#2a1b4e] transition-colors shadow-lg shadow-indigo-500/20">
                        + Add Subscription
                    </button> */}
                </div>

                {/* Filter & Search */}
                <div className="flex flex-col sm:flex-row gap-4 justify-between">
                    <div className="relative flex-1 max-w-2xl">
                        <input
                            type="text"
                            placeholder="Search Subscriptions"
                            className="w-full pl-6 pr-12 py-3 bg-white dark:bg-[#1a1a1a] border border-[#5D7DF3] dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5D7DF3]/20 text-gray-600 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-xl" />
                    </div>
                    <div className="relative filter-container">
                        <button
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className="w-full sm:w-48 py-3 bg-white dark:bg-[#1a1a1a] border border-[#5D7DF3] dark:border-gray-700 text-[#110028] dark:text-white font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
                        >
                            <span>Status: {statusFilter}</span>
                        </button>

                        {isFilterOpen && (
                            <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-[#1a1a1a] rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 z-20 overflow-hidden py-1">
                                {["All", "Active", "Inactive", "Canceled"].map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => {
                                            setStatusFilter(option);
                                            setIsFilterOpen(false);
                                        }}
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
                <div className="bg-white dark:bg-[#1a1a1a] rounded-[20px] shadow-sm overflow-hidden border border-gray-100 dark:border-gray-800">
                    <div className="overflow-x-auto overflow-y-auto max-h-[600px] custom-scrollbar">
                        <table className="w-full relative">
                            <thead className="sticky top-0 z-10 bg-[#110028] dark:bg-[#2a2a2a]">
                                <tr className="text-white">
                                    <th className="py-5 px-6 font-bold text-sm text-left whitespace-nowrap">Customer</th>
                                    <th className="py-5 px-6 font-bold text-sm text-center whitespace-nowrap">Plan</th>
                                    <th className="py-5 px-6 font-bold text-sm text-center whitespace-nowrap">Status</th>
                                    <th className="py-5 px-6 font-bold text-sm text-center whitespace-nowrap">Amount</th>
                                    <th className="py-5 px-6 font-bold text-sm text-center whitespace-nowrap">Next Billing</th>
                                    <th className="py-5 px-6 font-bold text-sm text-center whitespace-nowrap">Billing Cycle</th>
                                    <th className="py-5 px-6 font-bold text-sm text-center whitespace-nowrap">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {loading ? (
                                    <tr><td colSpan={7} className="text-center py-10">Loading...</td></tr>
                                ) : paginatedSubscriptions.map((sub) => (
                                    <tr key={sub.id} className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                                        <td className="px-8 py-5 text-sm text-[#110028] dark:text-gray-300">{sub.customer}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028] dark:text-gray-300">{sub.plan}</td>
                                        <td className="px-6 py-5">
                                            <span className={`text-sm whitespace-nowrap ${sub.status === 'active' ? 'text-green-600' :
                                                sub.status === 'pending' ? 'text-orange-500' :
                                                    sub.status === 'inactive' || sub.status === 'canceled' ? 'text-red-500' :
                                                        'text-gray-600'
                                                }`}>
                                                {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-sm text-[#110028] dark:text-gray-300">{sub.amount}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028] dark:text-gray-300">{sub.nextBilling}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028] dark:text-gray-300">{sub.cycle}</td>
                                        <td className="px-6 py-5 text-center">
                                            <button className="text-[#110028] dark:text-white hover:bg-gray-100 dark:hover:bg-white/5 p-1 rounded-full transition-colors">
                                                <BsThreeDotsVertical />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {!loading && subscriptions.length === 0 && (
                                    <tr>
                                        <td colSpan={7} className="px-8 py-10 text-center text-gray-500 font-medium">
                                            No subscriptions found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                <Pagination
                    currentPage={currentPage}
                    totalPages={Math.ceil(subscriptions.length / itemsPerPage)}
                    onPageChange={setCurrentPage}
                />
            </div>
        </div>
    );
}
