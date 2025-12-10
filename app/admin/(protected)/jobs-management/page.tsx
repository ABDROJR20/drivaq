"use client";

import Image from "next/image";
import { useState } from "react";
import { FiSearch } from "react-icons/fi"; // Assuming react-icons is installed, or I'll check package.json
import { BsThreeDotsVertical } from "react-icons/bs";

export default function JobsManagement() {
    const [searchTerm, setSearchTerm] = useState("");

    const stats = [
        { title: "Active Jobs", value: "25", icon: "/Assets/admin user.png" },
        { title: "Completed Today", value: "1,234", icon: "/Assets/admin user.png" },
        { title: "Pending", value: "9", icon: "/Assets/pending.png" },
        { title: "Revenue Today", value: "573", icon: "/Assets/file report.png" },
    ];

    const jobs = [
        { id: 1, title: "City Center Delivery", location: "Downtown, NY", driver: "John Smith", amount: "£2150", date: "2025-12-01", status: "Active" },
        { id: 2, title: "Airport Pickup", location: "JFK Airport, NY", driver: "Sarah Johnson", amount: "£2150", date: "2025-12-01", status: "Pending" },
        { id: 3, title: "Warehouse Transport", location: "Downtown, NY", driver: "Mike Davis", amount: "£2150", date: "2025-12-01", status: "Inactive" },
        { id: 4, title: "Emma R.", location: "JFK Airport, NY", driver: "John Smith", amount: "£2150", date: "2025-11-30", status: "Completed" },
        { id: 5, title: "Package Delivery", location: "Downtown, NY", driver: "Sarah Johnson", amount: "£2150", date: "2025-12-01", status: "Active" },
        { id: 6, title: "Airport Pickup", location: "JFK Airport, NY", driver: "John Smith", amount: "£2150", date: "2025-12-01", status: "Completed" },
    ];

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
                    <button className="w-full sm:w-48 py-3 bg-white border border-[#5D7DF3] text-[#110028] font-bold rounded-xl hover:bg-gray-50 transition-colors">
                        Filter
                    </button>
                </div>

                {/* Table */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-[#110028] text-white">
                                    <th className="px-8 py-5 text-left font-medium text-sm">Job Title</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm">Location</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm">Driver</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm">Amount</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm">Date</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm">Status</th>
                                    <th className="px-6 py-5 text-center font-medium text-sm">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {jobs.map((job) => (
                                    <tr key={job.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-8 py-5 text-sm text-[#110028]">{job.title}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028]">{job.location}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028]">{job.driver}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028]">{job.amount}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028]">{job.date}</td>
                                        <td className="px-6 py-5">
                                            <span className={`text-sm whitespace-nowrap ${job.status === 'Active' ? 'text-green-600' :
                                                job.status === 'Pending' ? 'text-orange-500' :
                                                    job.status === 'Inactive' ? 'text-red-500' :
                                                        'text-gray-600'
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
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
