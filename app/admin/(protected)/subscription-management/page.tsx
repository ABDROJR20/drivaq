"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useAdminSearch } from "@/components/AdminSearchContext";
import Pagination from "@/components/Pagination";

export default function SubscriptionManagement() {
    // Search and Filter States
    const { searchTerm, setSearchTerm } = useAdminSearch();
    const [cycleFilter, setCycleFilter] = useState("All");
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const stats = [
        { title: "Active Subscriptions", value: "25", icon: "/Assets/subscription.png" },
        { title: "MRR", value: "£12,450", icon: "/Assets/dollar.png", iconSize: 10 },
        { title: "Renewal Rate", value: "94.5%", icon: "/Assets/pending.png" },
        { title: "Upcoming Renewals", value: "8", icon: "/Assets/file report.png" },
    ];

    const subscriptions = [
        { id: 1, customer: "Acme Corp", plan: "Professional", status: "Active", amount: "£2150", nextBilling: "2025-12-01", cycle: "Monthly" },
        { id: 2, customer: "Tech Logistics", plan: "Enterprise", status: "Pending", amount: "£2150", nextBilling: "2025-12-01", cycle: "Monthly" },
        { id: 3, customer: "Quick Delivery", plan: "Starter", status: "Inactive", amount: "£2150", nextBilling: "2025-12-01", cycle: "Monthly" },
        { id: 4, customer: "Acme Corp", plan: "Professional", status: "Completed", amount: "£2150", nextBilling: "2025-11-30", cycle: "Monthly" },
        { id: 5, customer: "Tech Logistics", plan: "Enterprise", status: "Active", amount: "£2150", nextBilling: "2025-12-01", cycle: "Monthly" },
        { id: 6, customer: "Airport Pickup", plan: "Professional", status: "Completed", amount: "£2150", nextBilling: "2025-12-01", cycle: "Yearly" },
    ];

    const filteredSubscriptions = subscriptions.filter(sub => {
        const matchesSearch =
            sub.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
            sub.plan.toLowerCase().includes(searchTerm.toLowerCase());

        let matchesCycle = true;
        if (cycleFilter !== "All") {
            matchesCycle = sub.cycle === cycleFilter;
        }

        return matchesSearch && matchesCycle;
    });

    // Reset pagination when filter/search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, cycleFilter]);

    const paginatedSubscriptions = filteredSubscriptions.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );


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
                    Subscription Management
                </h1>
                <p className="text-gray-600 text-sm">Manage and monitor your business operations</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white rounded-[20px] p-5 flex items-center gap-2 shadow-sm border border-gray-100">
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
                            <p className="text-xs font-bold text-[#110028] mb-0.5 whitespace-nowrap">{stat.title}</p>
                            <p className="text-lg font-bold text-[#110028]">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* All Subscriptions Section */}
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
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
                        All Subscriptions
                    </h2>

                    {/* Add Subscription Button - Top Right */}
                    <button className="w-full sm:w-48 py-3 bg-[#110028] text-white font-medium rounded-xl hover:bg-[#2a1b4e] transition-colors shadow-lg shadow-indigo-500/20">
                        + Add Subscription
                    </button>
                </div>

                {/* Filter & Search */}
                <div className="flex flex-col sm:flex-row gap-4 justify-between">
                    <div className="relative flex-1 max-w-2xl">
                        <input
                            type="text"
                            placeholder="Search Subscriptions"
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
                            <span>Filter {cycleFilter !== 'All' ? `(${cycleFilter})` : ''}</span>
                        </button>

                        {isFilterOpen && (
                            <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-20 overflow-hidden py-1">
                                {["All", "Monthly", "Yearly"].map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => setCycleFilter(option)}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${cycleFilter === option ? 'text-[#5D7DF3] font-bold' : 'text-gray-700'}`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-[20px] shadow-sm overflow-hidden border border-gray-100">
                    <div className="overflow-x-hidden overflow-y-auto max-h-[600px] custom-scrollbar">
                        <table className="w-full relative">
                            <thead className="sticky top-0 z-10 bg-[#110028]">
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
                            <tbody className="divide-y divide-gray-100">
                                {paginatedSubscriptions.map((sub) => (
                                    <tr key={sub.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-8 py-5 text-sm text-[#110028]">{sub.customer}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028]">{sub.plan}</td>
                                        <td className="px-6 py-5">
                                            <span className={`text-sm whitespace-nowrap ${sub.status === 'Active' ? 'text-green-600' :
                                                sub.status === 'Pending' ? 'text-orange-500' :
                                                    sub.status === 'Inactive' ? 'text-red-500' :
                                                        'text-gray-600'
                                                }`}>
                                                {sub.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-sm text-[#110028]">{sub.amount}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028]">{sub.nextBilling}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028]">{sub.cycle}</td>
                                        <td className="px-6 py-5 text-center">
                                            <button className="text-[#110028] hover:bg-gray-100 p-1 rounded-full transition-colors">
                                                <BsThreeDotsVertical />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {filteredSubscriptions.length === 0 && (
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
                    totalPages={Math.ceil(filteredSubscriptions.length / itemsPerPage)}
                    onPageChange={setCurrentPage}
                />
            </div>
        </div>
    );
}
