"use client";

import Image from "next/image";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { IoCheckmarkCircleOutline, IoCloseCircleOutline } from "react-icons/io5";

export default function DriverWaitlist() {
    const [searchTerm, setSearchTerm] = useState("");

    const stats = [
        { title: "Total Applications", value: "25", icon: "/Assets/subscription.png" },
        { title: "Pending Review", value: "34", icon: "/Assets/pending.png" },
        { title: "Approved", value: "9", icon: "/Assets/mdi_approve.png" },
        { title: "Rejected", value: "8", icon: "/Assets/marketeq_rejected-file-2.png" },
    ];

    const applications = [
        { id: 1, name: "Alex Rodriguez", email: "alex@example.com", status: "Active", experience: "3 years", rating: "2025-12-01", documents: "Submitted", applied: "2024-11-28" },
        { id: 2, name: "Jennifer Lee", email: "jennifer@example.com", status: "Pending", experience: "2 years", rating: "2025-12-01", documents: "Pending", applied: "2024-11-20" },
        { id: 3, name: "Patricia Hall", email: "patricia@example.com", status: "Inactive", experience: "3 years", rating: "2025-12-01", documents: "Submitted", applied: "2024-11-28" },
        { id: 4, name: "Alex Rodriguez", email: "alex@example.com", status: "Completed", experience: "2 years", rating: "2025-11-30", documents: "Pending", applied: "2024-11-20" },
        { id: 5, name: "Jennifer Lee", email: "jennifer@example.com", status: "Active", experience: "3 years", rating: "2025-12-01", documents: "Submitted", applied: "2024-11-28" },
        { id: 6, name: "Alex Rodriguez", email: "alex@example.com", status: "Completed", experience: "2 years", rating: "2025-12-01", documents: "Pending", applied: "2024-11-20" },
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
                    Driver Waitlist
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
                                unoptimized
                            />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-[#110028] mb-0.5">{stat.title}</p>
                            <p className="text-lg font-bold text-[#110028]">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Section */}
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
                        Driver Waitlist
                    </h2>

                    {/* Invite Button */}
                    <button className="w-full sm:w-48 py-3 bg-[#110028] text-white font-medium rounded-xl hover:bg-[#2a1b4e] transition-colors shadow-lg shadow-indigo-500/20">
                        + Invite Driver
                    </button>
                </div>

                {/* Filter & Search */}
                <div className="flex flex-col sm:flex-row gap-4 justify-between">
                    <div className="relative flex-1 max-w-2xl">
                        <input
                            type="text"
                            placeholder="Search Drivers"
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
                                    <th className="px-8 py-5 text-left font-medium text-sm">Name</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm">Email</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm">Status</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm">Experience</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm">Rating</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm">Documents</th>
                                    <th className="px-6 py-5 text-left font-medium text-sm">Applied</th>
                                    <th className="px-6 py-5 text-center font-medium text-sm">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {applications.map((app) => (
                                    <tr key={app.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-8 py-5 text-sm text-[#110028]">{app.name}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028]">{app.email}</td>
                                        <td className="px-6 py-5">
                                            <span className="text-sm text-[#110028]">{app.status}</span>
                                        </td>
                                        <td className="px-6 py-5 text-sm text-[#110028]">{app.experience}</td>
                                        <td className="px-6 py-5 text-sm text-[#110028]">{app.rating}</td>
                                        <td className="px-6 py-5">
                                            <span className={`text-sm ${app.documents === 'Submitted' ? 'text-green-500' : 'text-red-500'
                                                }`}>
                                                {app.documents}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-sm text-[#110028]">{app.applied}</td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center justify-center gap-2">
                                                <button className="text-green-500 hover:text-green-600 transition-colors">
                                                    <IoCheckmarkCircleOutline size={24} />
                                                </button>
                                                <button className="text-red-500 hover:text-red-600 transition-colors">
                                                    <IoCloseCircleOutline size={24} />
                                                </button>
                                            </div>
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
