"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FiSearch, FiX } from "react-icons/fi";
import { useAdminSearch } from "@/components/AdminSearchContext";
import Pagination from "@/components/Pagination";
import toast from "react-hot-toast";

export default function DriverManagement() {
    const [view, setView] = useState<'all' | 'pending'>('all');
    const [drivers, setDrivers] = useState<any[]>([]); // Use any for now or define interface
    const [stats, setStats] = useState({
        totalDrivers: "0",
        activeToday: "0",
        totalApplications: "0",
        pendingReview: "0",
        approved: "0",
        rejected: "0"
    });
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null);
    const [declineReason, setDeclineReason] = useState("");
    const [isDocsModalOpen, setIsDocsModalOpen] = useState(false);
    const [selectedDriverForDocs, setSelectedDriverForDocs] = useState<any>(null);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [selectedProfileDriver, setSelectedProfileDriver] = useState<any>(null);
    const [fullImagePreview, setFullImagePreview] = useState<string | null>(null);

    // Modal States for Actions
    const [isSuspendModalOpen, setIsSuspendModalOpen] = useState(false);
    const [driverToSuspend, setDriverToSuspend] = useState<any>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [driverToDelete, setDriverToDelete] = useState<any>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    // Search and Filter States
    const { searchTerm, setSearchTerm } = useAdminSearch();
    const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'pending' | 'inactive' | 'rejected'>('all');
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Fetch Drivers
    const fetchDrivers = async () => {
        try {
            const res = await fetch('/api/admin/drivers');
            const data = await res.json();
            if (res.ok) {
                // Update stats
                if (data.stats) {
                    setStats({
                        totalDrivers: data.stats.totalDrivers.toString(),
                        activeToday: data.stats.activeToday.toString(),
                        totalApplications: data.stats.totalApplications.toString(),
                        pendingReview: data.stats.pendingReview.toString(),
                        approved: data.stats.approved.toString(),
                        rejected: data.stats.rejected.toString()
                    });
                }

                // Transform data to match UI
                // Transform data to match UI
                const formattedDrivers = data.drivers.map((d: any) => {
                    const isDriverActive = d.status === 'active';

                    // Helper to determine display status
                    const getDocStatus = (docStatus: string) => {
                        if (isDriverActive && (!docStatus || docStatus === 'pending')) return 'approved';
                        return docStatus;
                    };

                    // Flatten documents for modal
                    const docsArray = [];
                    if (d.documents) {
                        if (d.documents.driverLicense?.frontUrl) docsArray.push({ id: 'driverLicense', title: 'Driver License', status: getDocStatus(d.documents.driverLicense.status), date: 'N/A', url: d.documents.driverLicense.frontUrl });
                        if (d.documents.insurance?.url) docsArray.push({ id: 'insurance', title: 'Insurance', status: getDocStatus(d.documents.insurance.status), date: 'N/A', url: d.documents.insurance.url });
                        if (d.documents.mot?.url) docsArray.push({ id: 'mot', title: 'MOT', status: getDocStatus(d.documents.mot.status), date: 'N/A', url: d.documents.mot.url });
                        if (d.documents.v5c?.url) docsArray.push({ id: 'v5c', title: 'V5C', status: getDocStatus(d.documents.v5c.status), date: 'N/A', url: d.documents.v5c.url });
                    }

                    return {
                        _id: d._id,
                        name: d.name,
                        email: d.email,
                        vehicle: d.vehicleDetails?.carModel ? `${d.vehicleDetails.carModel} (${d.vehicleDetails.regNumber})` : 'No Vehicle',
                        verified: d.isVerified,
                        trips: d.driverStats?.totalReviews?.toString() || "0",
                        earnings: "£0",
                        rating: d.driverStats?.averageRating ? d.driverStats.averageRating.toFixed(1) : "0.0",
                        status: d.status === 'active' ? 'Active' :
                            d.status === 'suspended' ? 'Inactive' :
                                d.status === 'rejected' ? 'Rejected' : 'Pending',
                        documents: docsArray,
                        fullData: d // Keep raw data if needed
                    };
                });
                setDrivers(formattedDrivers);
            }
        } catch (error) {
            console.error("Failed to fetch drivers", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDrivers();
        const interval = setInterval(fetchDrivers, 5000); // Poll every 5 seconds
        return () => clearInterval(interval);
    }, []);

    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [dropdownPos, setDropdownPos] = useState<{ top?: number, bottom?: number, right: number }>({ right: 0 });

    const handleDecline = (id: string) => {
        setSelectedDriverId(id);
        setIsModalOpen(true);
        setActiveDropdown(null);
    };

    const handleApproveDriver = async (id: string) => {
        try {
            const res = await fetch(`/api/admin/drivers/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'active' }),
            });
            if (res.ok) {
                fetchDrivers();
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleDriverAction = async (id: string, action: 'activate' | 'suspend' | 'verify' | 'unverify' | 'reject') => {
        setActiveDropdown(null);
        let body: any = {};

        if (action === 'activate') body = { status: 'active' };
        if (action === 'suspend') body = { status: 'suspended' };
        if (action === 'verify') body = { isVerified: true };
        if (action === 'unverify') body = { isVerified: false };

        if (action === 'reject') {
            handleDecline(id);
            return;
        }

        try {
            const res = await fetch(`/api/admin/drivers/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });
            if (res.ok) {
                fetchDrivers();
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedDriverId(null);
        setDeclineReason("");
    };

    const handleSubmitDecline = async () => {
        if (selectedDriverId) {
            try {
                const res = await fetch(`/api/admin/drivers/${selectedDriverId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ status: 'rejected', declineReason }),
                });
                if (res.ok) {
                    toast.success("Driver rejected successfully");
                    fetchDrivers(); // Refresh
                    handleCloseModal();
                } else {
                    toast.error("Failed to reject driver");
                }
            } catch (err) {
                console.error(err);
                toast.error("Error rejecting driver");
            }
        }
    };

    const handleSuspendDriverConfirm = async () => {
        if (!driverToSuspend) return;
        setIsProcessing(true);
        try {
            const res = await fetch(`/api/admin/drivers/${driverToSuspend._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'suspended' }),
            });
            if (res.ok) {
                toast.success(`Driver ${driverToSuspend.name} has been suspended.`);
                fetchDrivers();
                setIsSuspendModalOpen(false);
                setDriverToSuspend(null);
            } else {
                toast.error("Failed to suspend driver");
            }
        } catch (error) {
            console.error(error);
            toast.error("Error suspending driver");
        } finally {
            setIsProcessing(false);
        }
    };

    const handleDeleteDriverConfirm = async () => {
        if (!driverToDelete) return;
        setIsProcessing(true);
        try {
            const res = await fetch(`/api/admin/drivers/${driverToDelete._id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                toast.success(`Driver ${driverToDelete.name} has been deleted.`);
                fetchDrivers();
                setIsDeleteModalOpen(false);
                setDriverToDelete(null);
            } else {
                toast.error("Failed to delete driver");
            }
        } catch (error) {
            console.error(error);
            toast.error("Error deleting driver");
        } finally {
            setIsProcessing(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmitDecline();
        }
    };

    // Click outside to close dropdown
    useEffect(() => {
        const handleClickOutside = () => setActiveDropdown(null);
        window.addEventListener('click', handleClickOutside);
        return () => window.removeEventListener('click', handleClickOutside);
    }, []);


    // Filter logic
    const displayedDrivers = drivers.filter(d => {
        let matchesSearch = true;
        if (searchTerm) {
            const searchLower = searchTerm.toLowerCase();
            matchesSearch =
                (d.name && d.name.toLowerCase().includes(searchLower)) ||
                (d.email && d.email.toLowerCase().includes(searchLower)) ||
                (d.vehicle && d.vehicle.toLowerCase().includes(searchLower));
        }

        let matchesStatus = true;
        if (view === 'pending') {
            matchesStatus = (d.status || "").toLowerCase() === 'pending';
        } else if (statusFilter && statusFilter !== 'all') {
            matchesStatus = (d.status || "").toLowerCase() === statusFilter.toLowerCase();
        }

        return matchesSearch && matchesStatus;
    });

    // Reset pagination when filter/search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, statusFilter, view]);

    const paginatedDrivers = displayedDrivers.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className="space-y-8 font-sans relative">
            {view === 'all' && (
                <>
                    {/* Header Section */}
                    <div>
                        <h1
                            className="text-[#110028] dark:text-white mb-1"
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
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Monitor and manage driver accounts</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard
                            title="Total Drivers"
                            value={stats.totalDrivers}
                            icon="/Assets/admin user.png"
                        />
                        <StatCard
                            title="Active Today"
                            value={stats.activeToday}
                            icon="/Assets/admin user.png"
                        />
                        <StatCard
                            title="Total Applications"
                            value={stats.totalApplications}
                            icon="/Assets/subscription.png"
                        />
                        <StatCard
                            title="Pending Review"
                            value={stats.pendingReview}
                            icon="/Assets/pending.png"
                        />
                        <StatCard
                            title="Approved"
                            value={stats.approved}
                            icon="/Assets/mdi_approve.png"
                        />
                        <StatCard
                            title="Rejected"
                            value={stats.rejected}
                            icon="/Assets/marketeq_rejected-file-2.png"
                        />
                    </div>
                </>
            )
            }

            {/* Drivers List Section */}
            <div className="space-y-4">
                {/* ... Headers ... */}
                {view === 'pending' ? (
                    <h1 className="text-[#110028] dark:text-white mb-6 text-[35px] font-bold font-[Segoe UI] leading-[100%]">Pending list</h1>
                ) : (
                    <h2 className="text-[#110028] dark:text-white text-[35px] font-bold font-[Segoe UI] leading-[100%]">All Drivers</h2>
                )}

                {/* Controls */}
                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
                    <div className="relative flex-1">
                        <input
                            type="text"
                            placeholder="Search Drivers"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-5 pr-12 py-3 rounded-xl border border-[#5D7DF3] dark:border-gray-700 focus:outline-none focus:ring-1 focus:ring-[#5D7DF3] text-sm placeholder-gray-400 dark:placeholder-gray-500 bg-white dark:bg-[#1a1a1a] dark:text-white"
                        />
                        <FiSearch className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 text-xl" />
                    </div>
                    <div className="flex gap-3 relative flex-1 md:flex-none">
                        {/* Filter Dropdowns */}
                        <div className="relative">
                            <button
                                onClick={() => setIsFilterOpen(!isFilterOpen)}
                                className={`flex items-center gap-2 px-8 py-2.5 rounded-xl border border-[#5D7DF3] dark:border-gray-700 font-bold transition-colors text-sm ${statusFilter !== 'all' && view !== 'pending' ? 'bg-[#5D7DF3] text-white' : 'bg-white dark:bg-[#1a1a1a] text-[#110028] dark:text-white'}`}
                            >
                                <span>Filter {statusFilter !== 'all' && view !== 'pending' ? `(${statusFilter})` : ''}</span>
                            </button>

                            {isFilterOpen && (
                                <div className="absolute top-full left-0 mt-2 w-40 bg-white dark:bg-[#1a1a1a] rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 z-20 overflow-hidden py-1">
                                    <button
                                        onClick={() => { setStatusFilter('all'); setView('all'); setIsFilterOpen(false); }}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 ${statusFilter === 'all' && view !== 'pending' ? 'text-[#5D7DF3] font-bold' : 'text-gray-700 dark:text-gray-300'}`}
                                    >
                                        All
                                    </button>
                                    <button
                                        onClick={() => { setStatusFilter('active'); setView('all'); setIsFilterOpen(false); }}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 ${statusFilter === 'active' ? 'text-[#5D7DF3] font-bold' : 'text-gray-700 dark:text-gray-300'}`}
                                    >
                                        Active
                                    </button>
                                    <button
                                        onClick={() => { setStatusFilter('pending'); setView('all'); setIsFilterOpen(false); }}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 ${statusFilter === 'pending' ? 'text-[#5D7DF3] font-bold' : 'text-gray-700 dark:text-gray-300'}`}
                                    >
                                        Pending
                                    </button>
                                    <button
                                        onClick={() => { setStatusFilter('inactive'); setView('all'); setIsFilterOpen(false); }}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 ${statusFilter === 'inactive' ? 'text-[#5D7DF3] font-bold' : 'text-gray-700 dark:text-gray-300'}`}
                                    >
                                        Inactive
                                    </button>
                                    <button
                                        onClick={() => { setStatusFilter('rejected'); setView('all'); setIsFilterOpen(false); }}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 ${statusFilter === 'rejected' ? 'text-[#5D7DF3] font-bold' : 'text-gray-700 dark:text-gray-300'}`}
                                    >
                                        Rejected
                                    </button>
                                </div>
                            )}
                        </div>

                        {view !== 'pending' && (
                            <button
                                onClick={() => { setView('pending'); setStatusFilter('pending'); }}
                                className="flex-1 md:flex-none px-8 py-2.5 rounded-xl font-bold transition-colors shadow-lg shadow-blue-600/20 text-sm bg-[#5D7DF3] text-white hover:bg-blue-600"
                            >
                                Pending
                            </button>
                        )}
                    </div>
                </div>


                {/* Table */}
                <div className="bg-white dark:bg-[#1e1e1e] rounded-[20px] shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
                    <div className="overflow-x-auto overflow-y-auto max-h-[600px] custom-scrollbar">
                        <table className="w-full relative">
                            <thead className="sticky top-0 z-10 bg-[#110028] dark:bg-[#2a2a2a] text-white text-left">
                                <tr className="bg-[#110028] dark:bg-[#2a2a2a] text-white text-left">
                                    <th className="py-5 px-6 font-bold text-sm whitespace-nowrap">Name</th>
                                    <th className="py-5 px-6 font-bold text-sm whitespace-nowrap">Vehicle</th>
                                    <th className="py-5 px-6 font-bold text-sm whitespace-nowrap text-center">Verified</th>
                                    {view === 'all' && (
                                        <>
                                            <th className="py-5 px-6 font-bold text-sm whitespace-nowrap text-center">Trips</th>
                                            <th className="py-5 px-6 font-bold text-sm whitespace-nowrap text-center">Earnings</th>
                                            <th className="py-5 px-6 font-bold text-sm whitespace-nowrap text-center">Rating</th>
                                        </>
                                    )}
                                    {view === 'pending' && <th className="py-5 px-6 font-bold text-sm whitespace-nowrap text-center">Documents</th>}
                                    <th className="py-5 px-6 font-bold text-sm whitespace-nowrap text-center">Status</th>
                                    <th className="py-5 px-6 font-bold text-sm text-center whitespace-nowrap">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {loading ? (
                                    <tr><td colSpan={8} className="text-center py-6 text-gray-700 dark:text-gray-300">Loading drivers...</td></tr>
                                ) : (
                                    paginatedDrivers.map((driver, index) => (
                                        <tr key={driver._id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                            <td className="py-4 px-6 text-sm font-medium text-gray-700 dark:text-gray-300">{driver.name}</td>
                                            <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400">{driver.vehicle}</td>
                                            <td className="py-4 px-6 text-center">
                                                {view === 'pending' ? (
                                                    <span className="text-yellow-500 font-medium text-sm whitespace-nowrap">Pending</span>
                                                ) : (
                                                    driver.verified ? (
                                                        <div className="w-5 h-5 rounded-full border border-green-500 flex items-center justify-center mx-auto">
                                                            <div className="w-2.5 h-1.5 border-l-2 border-b-2 border-green-500 -rotate-45 mb-0.5"></div>
                                                        </div>
                                                    ) : (
                                                        <span className="text-yellow-500 font-medium text-sm whitespace-nowrap">Pending</span>
                                                    )
                                                )}
                                            </td>
                                            {view === 'all' && (
                                                <>
                                                    <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400 text-center">{driver.trips}</td>
                                                    <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400 text-center">{driver.earnings}</td>
                                                    <td className="py-4 px-6 text-center">
                                                        <div className="flex items-center justify-center gap-1.5">
                                                            <span className="text-yellow-400 text-lg">★</span>
                                                            <span className="text-yellow-400 font-bold text-sm">{driver.rating}</span>
                                                        </div>
                                                    </td>
                                                </>
                                            )}
                                            {view === 'pending' && (
                                                <td className="py-4 px-6">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedDriverForDocs(driver);
                                                            setIsDocsModalOpen(true);
                                                        }}
                                                        className="text-[#5D7DF3] font-bold text-sm hover:underline"
                                                    >
                                                        View
                                                    </button>
                                                </td>
                                            )}
                                            <td className="py-4 px-6 text-center">
                                                <span className={`text-sm whitespace-nowrap ${driver.status === 'Active' ? 'text-gray-600 dark:text-gray-300' : 'text-gray-400'}`}>
                                                    {driver.status}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6 text-center relative" onClick={(e) => e.stopPropagation()}>
                                                {view === 'pending' ? (
                                                    <div className="flex items-center gap-2 justify-center">
                                                        <button
                                                            onClick={() => handleApproveDriver(driver._id)}
                                                            className="bg-[#5D7DF3] text-white text-[10px] font-bold px-4 py-1.5 rounded-lg hover:bg-blue-600 transition-colors"
                                                        >
                                                            Approve
                                                        </button>
                                                        <button
                                                            onClick={() => handleDecline(driver._id)}
                                                            className="bg-white dark:bg-gray-800 border text-red-500 border-red-200 dark:border-red-900/30 text-[10px] font-bold px-4 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                                        >
                                                            Decline
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="relative inline-block">
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                const rect = e.currentTarget.getBoundingClientRect();
                                                                const isBottom = window.innerHeight - rect.bottom < 250;
                                                                if (isBottom) {
                                                                    setDropdownPos({ bottom: window.innerHeight - rect.top + 5, right: window.innerWidth - rect.right });
                                                                } else {
                                                                    setDropdownPos({ top: rect.bottom + 5, right: window.innerWidth - rect.right });
                                                                }
                                                                setActiveDropdown(activeDropdown === driver._id ? null : driver._id);
                                                            }}
                                                            className="text-gray-400 hover:text-[#110028] dark:hover:text-white transition-colors p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/5"
                                                        >
                                                            <BsThreeDotsVertical size={20} />
                                                        </button>

                                                        {activeDropdown === driver._id && (
                                                            <>
                                                                <div
                                                                    className="fixed inset-0 z-10"
                                                                    onClick={() => setActiveDropdown(null)}
                                                                />
                                                                <div
                                                                    style={{ position: 'fixed', right: dropdownPos.right, top: dropdownPos.top, bottom: dropdownPos.bottom }}
                                                                    className="w-48 bg-white dark:bg-[#1e1e1e] rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 z-50 overflow-hidden text-left animate-in fade-in zoom-in duration-150 transition-colors"
                                                                >
                                                                    <div className="p-1">
                                                                        <button
                                                                            className="w-full text-left px-3 py-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg text-sm text-gray-700 dark:text-gray-300 font-medium flex items-center gap-2"
                                                                            onClick={() => {
                                                                                setSelectedProfileDriver(driver);
                                                                                setIsProfileModalOpen(true);
                                                                                setActiveDropdown(null);
                                                                            }}
                                                                        >
                                                                            View Profile
                                                                        </button>
                                                                        <button
                                                                            className="w-full text-left px-3 py-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg text-sm text-gray-700 dark:text-gray-300 font-medium flex items-center gap-2"
                                                                            onClick={() => {
                                                                                setDriverToSuspend(driver);
                                                                                setIsSuspendModalOpen(true);
                                                                                setActiveDropdown(null);
                                                                            }}
                                                                        >
                                                                            Suspend Driver
                                                                        </button>
                                                                        <button
                                                                            className="w-full text-left px-3 py-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg text-sm text-red-600 dark:text-red-400 font-medium flex items-center gap-2"
                                                                            onClick={() => {
                                                                                setDriverToDelete(driver);
                                                                                setIsDeleteModalOpen(true);
                                                                                setActiveDropdown(null);
                                                                            }}
                                                                        >
                                                                            Delete Account
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </>
                                                        )}
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    )))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <Pagination
                    currentPage={currentPage}
                    totalPages={Math.ceil(displayedDrivers.length / itemsPerPage)}
                    onPageChange={setCurrentPage}
                />
            </div>

            {/* Decline Modal */}
            {
                isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-white dark:bg-[#1e1e1e] rounded-[20px] p-8 w-full max-w-lg relative shadow-2xl transition-colors">
                            <button
                                onClick={handleCloseModal}
                                className="absolute right-4 top-4 w-6 h-6 bg-black rounded-full flex items-center justify-center text-white hover:bg-gray-800 transition-colors"
                            >
                                <FiX size={14} />
                            </button>

                            <h3 className="text-[28px] font-bold text-[#110028] dark:text-white mb-6">Reason for declined</h3>

                            <textarea
                                value={declineReason}
                                onChange={(e) => setDeclineReason(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Write a reason for the decline.........."
                                className="w-full h-40 p-4 rounded-xl border border-[#5D7DF3] bg-[#EBEFFF] dark:bg-[#2a2a2a] focus:outline-none focus:ring-1 focus:ring-[#5D7DF3] resize-none text-[#110028] dark:text-white placeholder-gray-400 transition-colors"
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
                )
            }

            {/* Documents Preview Modal */}
            {
                isDocsModalOpen && selectedDriverForDocs && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-[#EBEFFF] dark:bg-[#1e1e1e] rounded-[20px] p-8 w-full max-w-2xl relative shadow-2xl max-h-[90vh] overflow-y-auto transition-colors">
                            <button
                                onClick={() => {
                                    setIsDocsModalOpen(false);
                                    setSelectedDriverForDocs(null);
                                }}
                                className="absolute right-4 top-4 w-8 h-8 bg-black rounded-full flex items-center justify-center text-white hover:bg-gray-800 transition-colors z-10"
                            >
                                <FiX size={16} />
                            </button>

                            <h3 className="text-[28px] font-bold text-[#110028] dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-4">
                                Submitted Documents
                                <span className="block text-sm font-normal text-gray-500 dark:text-gray-400 mt-1">Reviewing docs for: {selectedDriverForDocs.name}</span>
                            </h3>

                            <div className="space-y-6">
                                {selectedDriverForDocs.documents ? (
                                    selectedDriverForDocs.documents.map((doc: any, i: number) => (
                                        <div key={i} className="bg-white dark:bg-[#2a2a2a] p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
                                            <div className="flex justify-between items-center mb-3">
                                                <h4 className="font-bold text-gray-800 dark:text-white">{doc.title}</h4>
                                                <span className={`text-xs px-2 py-1 rounded-full ${doc.status === 'Approved' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                                                    {doc.status || 'Pending'}
                                                </span>
                                            </div>
                                            <div className="flex gap-4">
                                                {/* Preview Area */}
                                                <div className="w-24 h-24 bg-gray-100 dark:bg-black/20 rounded-lg flex items-center justify-center overflow-hidden border border-gray-200 dark:border-gray-600">
                                                    {doc.url && doc.url !== 'simulated_url' ? (
                                                        <Image
                                                            src={doc.url}
                                                            alt={doc.title}
                                                            width={96}
                                                            height={96}
                                                            className="w-full h-full object-cover"
                                                            unoptimized
                                                        />
                                                    ) : (
                                                        <span className="text-gray-400 text-xs text-center p-2">No Preview</span>
                                                    )}
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Uploaded on: {doc.date || 'N/A'}</p>
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => {
                                                                if (doc.url && doc.url !== 'simulated_url') {
                                                                    setFullImagePreview(doc.url);
                                                                }
                                                            }}
                                                            className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${doc.url && doc.url !== 'simulated_url' ? 'bg-[#5D7DF3] text-white hover:bg-blue-600' : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'}`}
                                                            disabled={!doc.url || doc.url === 'simulated_url'}
                                                        >
                                                            View Full
                                                        </button>
                                                        <button
                                                            onClick={() => {
                                                                if (doc.url && doc.url !== 'simulated_url') {
                                                                    const link = document.createElement('a');
                                                                    link.href = doc.url;
                                                                    link.download = `${doc.title.replace(/\s+/g, '_')}_${selectedDriverForDocs.name.replace(/\s+/g, '_')}`;
                                                                    document.body.appendChild(link);
                                                                    link.click();
                                                                    document.body.removeChild(link);
                                                                }
                                                            }}
                                                            className={`border text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${doc.url && doc.url !== 'simulated_url' ? 'border-[#5D7DF3] text-[#5D7DF3] hover:bg-blue-50' : 'border-gray-200 text-gray-400 cursor-not-allowed'}`}
                                                            disabled={!doc.url || doc.url === 'simulated_url'}
                                                        >
                                                            Download
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-500 text-center py-8">No documents found for this driver.</p>
                                )}
                            </div>

                            <div className="mt-8 flex justify-end gap-3 border-t border-gray-200 pt-6">
                                <button
                                    onClick={() => {
                                        handleApproveDriver(selectedDriverForDocs._id);
                                        setIsDocsModalOpen(false);
                                    }}
                                    className="bg-[#5D7DF3] text-white font-bold py-3 px-6 rounded-xl hover:bg-blue-600 transition-colors"
                                >
                                    Approve All Docs
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }
            {/* Full Image Preview Modal */}
            {
                fullImagePreview && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
                        onClick={() => setFullImagePreview(null)}
                    >
                        <button
                            className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors bg-white/10 rounded-full p-2"
                            onClick={() => setFullImagePreview(null)}
                        >
                            <FiX size={24} />
                        </button>
                        <div className="relative w-full h-full max-w-4xl max-h-[90vh] flex items-center justify-center p-4">
                            <Image
                                src={fullImagePreview}
                                alt="Full Document Preview"
                                width={1200}
                                height={1200}
                                className="max-w-full max-h-full object-contain rounded-lg"
                                unoptimized
                                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
                            />
                        </div>
                    </div>
                )
            }

            {/* Suspend Confirmation Modal */}
            {isSuspendModalOpen && driverToSuspend && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-[#1e1e1e] rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl transform animate-in zoom-in-95 duration-200 border border-gray-100 dark:border-gray-800">
                        <div className="p-8 text-center">
                            <h3 className="text-2xl font-bold text-[#110028] dark:text-white mb-2">Suspend Driver?</h3>
                            <p className="text-gray-500 dark:text-gray-400 mb-8 px-4">
                                Are you sure you want to suspend <strong>{driverToSuspend.name}</strong>? They will be blocked from accepting new jobs.
                            </p>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => { setIsSuspendModalOpen(false); setDriverToSuspend(null); }}
                                    className="flex-1 py-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-[#110028] dark:text-white font-bold rounded-2xl transition-all active:scale-95"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSuspendDriverConfirm}
                                    disabled={isProcessing}
                                    className="flex-1 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl shadow-lg shadow-orange-200 transition-all active:scale-95 disabled:opacity-50"
                                >
                                    {isProcessing ? 'Suspending...' : 'Suspend Now'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {isDeleteModalOpen && driverToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-[#1e1e1e] rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl transform animate-in zoom-in-95 duration-200 border border-gray-100 dark:border-gray-800">
                        <div className="p-8 text-center">
                            <div className="w-20 h-20 bg-red-50 dark:bg-red-900/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                <FiX className="w-10 h-10 text-red-500" />
                            </div>
                            <h3 className="text-2xl font-bold text-[#110028] dark:text-white mb-2">Delete Account?</h3>
                            <p className="text-gray-500 dark:text-gray-400 mb-8 px-4">
                                Are you sure you want to permanently delete <strong>{driverToDelete.name}</strong>? This action cannot be undone and they will not be able to log in.
                            </p>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => { setIsDeleteModalOpen(false); setDriverToDelete(null); }}
                                    className="flex-1 py-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-[#110028] dark:text-white font-bold rounded-2xl transition-all active:scale-95"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDeleteDriverConfirm}
                                    disabled={isProcessing}
                                    className="flex-1 py-4 bg-red-500 hover:bg-red-600 text-white font-bold rounded-2xl shadow-lg shadow-red-200 transition-all active:scale-95 disabled:opacity-50"
                                >
                                    {isProcessing ? 'Deleting...' : 'Delete Forever'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Profile View Modal */}
            {
                isProfileModalOpen && selectedProfileDriver && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-white dark:bg-[#1e1e1e] rounded-[20px] p-8 w-full max-w-2xl relative shadow-2xl max-h-[90vh] overflow-y-auto transition-colors">
                            <button
                                onClick={() => {
                                    setIsProfileModalOpen(false);
                                    setSelectedProfileDriver(null);
                                }}
                                className="absolute right-4 top-4 w-8 h-8 bg-black rounded-full flex items-center justify-center text-white hover:bg-gray-800 transition-colors z-10"
                            >
                                <FiX size={16} />
                            </button>

                            <div className="flex flex-col items-center mb-8">
                                <div className="w-24 h-24 rounded-full bg-gray-200 dark:bg-gray-700 mb-4 overflow-hidden relative">
                                    {selectedProfileDriver.fullData?.avatar ? (
                                        <Image src={selectedProfileDriver.fullData.avatar} alt={selectedProfileDriver.name} fill className="object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-gray-400">
                                            {selectedProfileDriver.name.charAt(0)}
                                        </div>
                                    )}
                                </div>
                                <h3 className="text-2xl font-bold text-[#110028] dark:text-white">{selectedProfileDriver.name}</h3>
                                <p className={`text-sm px-3 py-1 rounded-full mt-2 font-medium ${selectedProfileDriver.status === 'Active' ? 'bg-green-100 text-green-600' :
                                    selectedProfileDriver.status === 'Inactive' ? 'bg-gray-100 text-gray-600' :
                                        selectedProfileDriver.status === 'Rejected' ? 'bg-red-100 text-red-600' :
                                            'bg-yellow-100 text-yellow-600'
                                    }`}>
                                    {selectedProfileDriver.status}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div className="bg-gray-50 dark:bg-[#2a2a2a] p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-3 tracking-wider">Contact Info</h4>
                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-xs text-gray-400">Email Address</p>
                                            <p className="text-sm font-medium text-[#110028] dark:text-white">{selectedProfileDriver.email}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400">Phone Number</p>
                                            <p className="text-sm font-medium text-[#110028] dark:text-white">{selectedProfileDriver.fullData?.phone || 'N/A'}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400">Location</p>
                                            <p className="text-sm font-medium text-[#110028] dark:text-white">{selectedProfileDriver.fullData?.location || 'N/A'}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gray-50 dark:bg-[#2a2a2a] p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-3 tracking-wider">Vehicle Details</h4>
                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-xs text-gray-400">Car Model</p>
                                            <p className="text-sm font-medium text-[#110028] dark:text-white">{selectedProfileDriver.fullData?.vehicleDetails?.carModel || 'N/A'}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400">License Plate</p>
                                            <p className="text-sm font-medium text-[#110028] dark:text-white">{selectedProfileDriver.fullData?.vehicleDetails?.regNumber || 'N/A'}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400">Vehicle Type</p>
                                            <p className="text-sm font-medium text-[#110028] dark:text-white">{selectedProfileDriver.fullData?.vehicleDetails?.vehicleType || 'N/A'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-50 dark:bg-[#2a2a2a] p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                                <h4 className="text-xs font-bold text-gray-500 uppercase mb-3 tracking-wider">Documents Status</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {selectedProfileDriver.documents?.map((doc: any, idx: number) => (
                                        <div key={idx} className="flex items-center justify-between bg-white dark:bg-black/20 p-2 rounded-lg border border-gray-100 dark:border-gray-800">
                                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{doc.title}</span>
                                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${doc.status === 'approved' ? 'bg-green-100 text-green-600' :
                                                doc.status === 'rejected' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                                                }`}>
                                                {doc.status || 'Pending'}
                                            </span>
                                        </div>
                                    ))}
                                    {(!selectedProfileDriver.documents || selectedProfileDriver.documents.length === 0) && (
                                        <p className="text-sm text-gray-400 italic">No documents found.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
        </div >
    );
}

// Stats Card Component
function StatCard({ title, value, icon, isRating = false }: { title: string, value: string, icon: string, isRating?: boolean }) {
    return (
        <div className="bg-white dark:bg-[#1a1a1a] rounded-[20px] p-6 flex items-center gap-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <div
                className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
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
                <p className="text-sm font-bold text-[#110028] dark:text-gray-300 mb-1">{title}</p>
                <div className="flex items-center gap-2">
                    {isRating && <span className="text-yellow-400 text-lg">★</span>}
                    <p className="text-2xl font-bold text-[#110028] dark:text-white">{value}</p>
                </div>
            </div>
        </div>
    );
}
