"use client";

import { useState } from "react";
import Image from "next/image";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FiSearch, FiX } from "react-icons/fi";

export default function DriverManagement() {
    const [view, setView] = useState<'all' | 'pending'>('all');
    const [drivers, setDrivers] = useState(initialDrivers);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDriverIndex, setSelectedDriverIndex] = useState<number | null>(null);
    const [declineReason, setDeclineReason] = useState("");

    const handleDecline = (index: number) => {
        setSelectedDriverIndex(index);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedDriverIndex(null);
        setDeclineReason("");
    };

    const handleSubmitDecline = () => {
        if (selectedDriverIndex !== null) {
            const newDrivers = [...drivers];
            newDrivers.splice(selectedDriverIndex, 1);
            setDrivers(newDrivers);
            handleCloseModal();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmitDecline();
        }
    };

    return (
        <div className="space-y-8 font-sans relative">
            {view === 'all' && (
                <>
                    {/* Header Section */}
                    <div>
                        <h1
                            className="text-[#110028] mb-1"
                            style={{
                                fontFamily: 'Segoe UI',
                                fontWeight: 700,
                                fontSize: '35px',
                                lineHeight: '100%',
                                letterSpacing: '0%'
                            }}
                        >
                            Driver Management
                        </h1>
                        <p className="text-gray-500 text-sm">Monitor and manage driver accounts</p>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard
                            title="Total Drivers"
                            value="25"
                            icon="/Assets/admin user.png"
                        />
                        <StatCard
                            title="Active Today"
                            value="1,234"
                            icon="/Assets/admin user.png"
                        />
                        <StatCard
                            title="Average Rating"
                            value="4.9"
                            icon="/Assets/rating star ribbon.png"
                            isRating={true}
                        />
                    </div>
                </>
            )}

            {/* Drivers List Section */}
            <div className="space-y-4">
                {view === 'pending' ? (
                    <h1
                        className="text-[#110028] mb-6"
                        style={{
                            fontFamily: 'Segoe UI',
                            fontWeight: 700,
                            fontSize: '35px',
                            lineHeight: '100%',
                            letterSpacing: '0%'
                        }}
                    >
                        Pending list
                    </h1>
                ) : (
                    <h2
                        className="text-[#110028]"
                        style={{
                            fontFamily: 'Segoe UI',
                            fontWeight: 700,
                            fontSize: '35px',
                            lineHeight: '100%',
                            letterSpacing: '0%'
                        }}
                    >
                        All Drivers
                    </h2>
                )}

                {/* Controls */}

                {/* Controls */}

                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
                    <div className="relative flex-1">
                        <input
                            type="text"
                            placeholder="Search Drivers"
                            className="w-full pl-5 pr-12 py-3 rounded-xl border border-[#5D7DF3] focus:outline-none focus:ring-1 focus:ring-[#5D7DF3] text-sm placeholder-gray-400 bg-white"
                        />
                        <FiSearch className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setView('all')}
                            className="flex-1 md:flex-none px-8 py-2.5 rounded-xl border border-[#5D7DF3] font-bold transition-colors text-sm bg-white text-[#110028]"
                        >
                            Filter
                        </button>
                        <button
                            onClick={() => setView('pending')}
                            className={`flex-1 md:flex-none px-8 py-2.5 rounded-xl font-bold transition-colors shadow-lg shadow-blue-600/20 text-sm ${view === 'pending' ? 'bg-[#5D7DF3] text-white' : 'bg-[#5D7DF3] text-white hover:bg-blue-600'}`}
                        >
                            Pending
                        </button>
                    </div>
                </div>


                {/* Table */}
                <div className="bg-white rounded-[20px] overflow-hidden border border-gray-100 shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-[#110028] text-white text-left">
                                    <th className="py-4 px-6 font-bold text-sm">Name</th>
                                    <th className="py-4 px-6 font-bold text-sm">Vehicle</th>
                                    <th className="py-4 px-6 font-bold text-sm">Verified</th>
                                    <th className="py-4 px-6 font-bold text-sm">Trips</th>
                                    <th className="py-4 px-6 font-bold text-sm">Earnings</th>
                                    <th className="py-4 px-6 font-bold text-sm">Rating</th>
                                    <th className="py-4 px-6 font-bold text-sm">Status</th>
                                    <th className="py-4 px-6 font-bold text-sm text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {drivers.map((driver, index) => (
                                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                                        <td className="py-4 px-6 text-sm font-medium text-gray-700">{driver.name}</td>
                                        <td className="py-4 px-6 text-sm text-gray-600">{driver.vehicle}</td>
                                        <td className="py-4 px-6">
                                            {view === 'pending' ? (
                                                <span className="text-yellow-500 font-medium text-sm whitespace-nowrap">Pending</span>
                                            ) : (
                                                driver.verified ? (
                                                    <div className="w-5 h-5 rounded-full border border-green-500 flex items-center justify-center">
                                                        <div className="w-2.5 h-1.5 border-l-2 border-b-2 border-green-500 -rotate-45 mb-0.5"></div>
                                                    </div>
                                                ) : (
                                                    <span className="text-yellow-500 font-medium text-sm whitespace-nowrap">Pending</span>
                                                )
                                            )}
                                        </td>
                                        <td className="py-4 px-6 text-sm text-gray-600">{driver.trips}</td>
                                        <td className="py-4 px-6 text-sm text-gray-600">{driver.earnings}</td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-1.5">
                                                <span className="text-yellow-400 text-lg">★</span>
                                                <span className="text-yellow-400 font-bold text-sm">{driver.rating}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className={`text-sm whitespace-nowrap ${driver.status === 'Active' ? 'text-gray-600' : 'text-gray-400'}`}>
                                                {driver.status}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-center">
                                            {view === 'pending' ? (
                                                <div className="flex items-center gap-2 justify-center">
                                                    <button className="bg-[#5D7DF3] text-white text-[10px] font-bold px-4 py-1.5 rounded-lg hover:bg-blue-600 transition-colors">
                                                        Approve
                                                    </button>
                                                    <button
                                                        onClick={() => handleDecline(index)}
                                                        className="bg-white border border-gray-300 text-[#110028] text-[10px] font-bold px-4 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
                                                    >
                                                        Decline
                                                    </button>
                                                </div>
                                            ) : (
                                                <button className="text-gray-400 hover:text-[#110028] transition-colors">
                                                    <BsThreeDotsVertical size={20} />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Decline Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <div className="bg-[#EBEFFF] rounded-[20px] p-8 w-full max-w-lg relative shadow-2xl">
                        <button
                            onClick={handleCloseModal}
                            className="absolute right-4 top-4 w-6 h-6 bg-black rounded-full flex items-center justify-center text-white hover:bg-gray-800 transition-colors"
                        >
                            <FiX size={14} />
                        </button>

                        <h3 className="text-[28px] font-bold text-[#110028] mb-6">Reason for declined</h3>

                        <textarea
                            value={declineReason}
                            onChange={(e) => setDeclineReason(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Write a reason for the decline.........."
                            className="w-full h-40 p-4 rounded-xl border border-[#5D7DF3] bg-[#EBEFFF] focus:outline-none focus:ring-1 focus:ring-[#5D7DF3] resize-none text-[#110028] placeholder-gray-400"
                        />

                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={handleSubmitDecline}
                                className="bg-[#5D7DF3] text-white font-bold py-3 px-8 rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-600/20"
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// Stats Card Component
function StatCard({ title, value, icon, isRating = false }: { title: string, value: string, icon: string, isRating?: boolean }) {
    return (
        <div className="bg-white rounded-[20px] p-6 flex items-center gap-4 shadow-sm border border-gray-100">
            <div
                className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "linear-gradient(147.84deg, #6359E8 7.16%, #110028 92.84%)" }}
            >
                <Image
                    src={icon}
                    alt={title}
                    width={24}
                    height={24}
                    className="object-contain grayscale brightness-0 invert opacity-100"
                    unoptimized
                />
            </div>
            <div>
                <p className="text-sm font-bold text-[#110028] mb-1">{title}</p>
                <div className="flex items-center gap-2">
                    {isRating && <span className="text-yellow-400 text-lg">★</span>}
                    <p className="text-2xl font-bold text-[#110028]">{value}</p>
                </div>
            </div>
        </div>
    );
}

// Mock Data
const initialDrivers = [
    {
        name: "James M.",
        vehicle: "Blue Toyota Prius",
        verified: true,
        trips: "156",
        earnings: "£2150",
        rating: "4.9",
        status: "Active"
    },
    {
        name: "Sarah L.",
        vehicle: "Black Honda Civic",
        verified: true,
        trips: "128",
        earnings: "£2150",
        rating: "4.9",
        status: "Inactive"
    },
    {
        name: "Mike T.",
        vehicle: "Silver Hyundai",
        verified: false,
        trips: "32",
        earnings: "£2150",
        rating: "4.9",
        status: "Inactive"
    },
    {
        name: "Emma R.",
        vehicle: "White Mazda 3",
        verified: true,
        trips: "10",
        earnings: "£2150",
        rating: "4.9",
        status: "Active"
    },
    {
        name: "James M.",
        vehicle: "Blue Toyota Prius",
        verified: true,
        trips: "156",
        earnings: "£2150",
        rating: "4.9",
        status: "Active"
    },
    {
        name: "Sarah L.",
        vehicle: "Black Honda Civic",
        verified: true,
        trips: "128",
        earnings: "£2150",
        rating: "4.9",
        status: "Inactive"
    }
];
