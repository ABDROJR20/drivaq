"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FiSearch, FiX, FiFilter } from "react-icons/fi";
import { useAdminSearch } from "@/components/AdminSearchContext";
import Pagination from "@/components/Pagination";
import { formatDateToUK } from "@/lib/dateUtils";

export default function CustomerManagement() {
    const [view, setView] = useState<'all' | 'pending'>('all');
    const [customers, setCustomers] = useState<any[]>([]);
    const [stats, setStats] = useState({
        totalCustomers: "0",
        activeToday: "0",
        newThisMonth: "0",
        pending: "0",
        active: "0",
        suspended: "0"
    });
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
    const [declineReason, setDeclineReason] = useState("");
    const [filterStatus, setFilterStatus] = useState('All');
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // Modal States
    const [customerToDelete, setCustomerToDelete] = useState<string | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const [customerToSuspend, setCustomerToSuspend] = useState<{ id: string, name: string, action: 'suspend' | 'activate' } | null>(null);
    const [isSuspendModalOpen, setIsSuspendModalOpen] = useState(false);
    const [isSuspending, setIsSuspending] = useState(false);

    // Search and Sort States
    const { searchTerm, setSearchTerm } = useAdminSearch();
    const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' }>({ key: 'date', direction: 'desc' });

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Fetch Customers
    const fetchCustomers = async () => {
        try {
            const res = await fetch('/api/admin/customers');
            const data = await res.json();

            if (res.ok) {
                // Update stats
                if (data.stats) {
                    setStats({
                        totalCustomers: data.stats.totalCustomers?.toString() || "0",
                        activeToday: data.stats.activeToday?.toString() || "0",
                        newThisMonth: data.stats.newThisMonth?.toString() || "0",
                        pending: data.stats.pending?.toString() || "0",
                        active: data.stats.active?.toString() || "0",
                        suspended: data.stats.suspended?.toString() || "0",
                    });
                }

                // Transform data to match UI
                const formattedCustomers = data.customers.map((c: any) => {
                    return {
                        _id: c._id,
                        name: c.name || (c.contactDetails ? `${c.contactDetails.firstName} ${c.contactDetails.lastName}` : 'No Name'),
                        email: c.email,
                        phone: c.phone || c.contactDetails?.phoneNumber || 'N/A',
                        jobsCreated: c.jobsCreated || 0,
                        date: c.createdAt ? formatDateToUK(c.createdAt) : 'N/A',
                        rawDate: c.createdAt || '',
                        verified: c.isVerified,
                        status: c.status === 'active' ? 'Active' :
                            c.status === 'suspended' ? 'Suspended' :
                                c.status === 'rejected' ? 'Rejected' : 'Pending',
                        fullData: c
                    };
                });
                setCustomers(formattedCustomers);
            }
        } catch (error) {
            console.error("Failed to fetch customers", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    const handleDecline = (id: string) => {
        setSelectedCustomerId(id);
        setIsModalOpen(true);
        setActiveDropdown(null);
    };

    const handleDeleteClick = (id: string) => {
        setCustomerToDelete(id);
        setIsDeleteModalOpen(true);
        setActiveDropdown(null);
    };

    const confirmDelete = async () => {
        if (!customerToDelete) return;
        setIsDeleting(true);
        try {
            const res = await fetch(`/api/admin/customers/${customerToDelete}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                fetchCustomers();
                setIsDeleteModalOpen(false);
                setCustomerToDelete(null);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsDeleting(false);
        }
    };

    const handleSuspendClick = (customer: any) => {
        const action = customer.status?.toLowerCase() === 'suspended' ? 'activate' : 'suspend';
        setCustomerToSuspend({ id: customer._id, name: customer.name, action });
        setIsSuspendModalOpen(true);
        setActiveDropdown(null);
    };

    const confirmSuspend = async () => {
        if (!customerToSuspend) return;
        setIsSuspending(true);
        const { id, action } = customerToSuspend;

        let body: any = {};
        if (action === 'activate') body = { status: 'active' };
        if (action === 'suspend') body = { status: 'suspended' };

        try {
            const res = await fetch(`/api/admin/customers/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });
            if (res.ok) {
                fetchCustomers();
                setIsSuspendModalOpen(false);
                setCustomerToSuspend(null);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsSuspending(false);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedCustomerId(null);
        setDeclineReason("");
    };

    const handleSubmitDecline = async () => {
        if (selectedCustomerId) {
            try {
                const res = await fetch(`/api/admin/customers/${selectedCustomerId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ status: 'rejected', declineReason }),
                });
                if (res.ok) {
                    fetchCustomers(); // Refresh
                    handleCloseModal();
                }
            } catch (err) {
                console.error(err);
            }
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
        const handleClickOutside = () => {
            setActiveDropdown(null);
            setIsFilterOpen(false);
        };
        window.addEventListener('click', handleClickOutside);
        return () => window.removeEventListener('click', handleClickOutside);
    }, []);


    // Sort logic
    const handleSort = (key: string) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    // Filter and Sort logic
    const displayedCustomers = [...customers]
        .filter(c => {
            let matchesSearch = true;
            if (searchTerm) {
                const searchLower = searchTerm.toLowerCase();
                matchesSearch =
                    (c.name && c.name.toLowerCase().includes(searchLower)) ||
                    (c.email && c.email.toLowerCase().includes(searchLower)) ||
                    (c.phone && c.phone.toLowerCase().includes(searchLower));
            }

            return matchesSearch;
        })
        .filter(c => {
            if (filterStatus === 'All') return true;
            return c.status?.toLowerCase() === filterStatus.toLowerCase();
        })
        .sort((a, b) => {
            let valA = a[sortConfig.key];
            let valB = b[sortConfig.key];

            // Handle date sorting specially if needed
            if (sortConfig.key === 'date') {
                valA = new Date(a.rawDate).getTime();
                valB = new Date(b.rawDate).getTime();
            }

            if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
            if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });

    // Reset pagination when search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, sortConfig]);

    const paginatedCustomers = displayedCustomers.slice(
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
                            Customer Management
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Monitor and manage customer accounts</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard
                            title="Total Customers"
                            value={stats.totalCustomers}
                            icon="/Assets/admin user.png"
                        />
                        <StatCard
                            title="Active Today"
                            value={stats.activeToday}
                            icon="/Assets/admin user.png"
                        />
                        <StatCard
                            title="New This Month"
                            value={stats.newThisMonth}
                            icon="/Assets/subscription.png"
                        />
                        <StatCard
                            title="Pending"
                            value={stats.pending}
                            icon="/Assets/pending.png"
                        />
                        <StatCard
                            title="Active"
                            value={stats.active}
                            icon="/Assets/mdi_approve.png"
                        />
                        <StatCard
                            title="Suspended"
                            value={stats.suspended}
                            icon="/Assets/marketeq_rejected-file-2.png"
                        />
                    </div>
                </>
            )
            }

            {/* Customers List Section */}
            <div className="space-y-4">
                {/* ... Headers ... */}
                {view === 'pending' ? (
                    <h1 className="text-[#110028] dark:text-white mb-6 text-[35px] font-bold font-[Segoe UI] leading-[100%]">Pending list</h1>
                ) : (
                    <h2 className="text-[#110028] dark:text-white text-[35px] font-bold font-[Segoe UI] leading-[100%]">All Customers</h2>
                )}

                {/* Controls */}
                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 justify-between">
                    <div className="relative flex-1 max-w-2xl">
                        <input
                            type="text"
                            placeholder="Search Customers"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-5 pr-12 py-3 rounded-xl border border-[#5D7DF3] dark:border-gray-700 focus:outline-none focus:ring-1 focus:ring-[#5D7DF3] text-sm placeholder-gray-400 dark:placeholder-gray-500 bg-white dark:bg-[#1a1a1a] dark:text-white"
                        />
                        <FiSearch className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 text-xl" />
                    </div>
                    <div className="flex gap-3 relative flex-1 md:flex-none">
                        <div className="relative">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsFilterOpen(!isFilterOpen);
                                    setActiveDropdown(null);
                                }}
                                className="flex items-center gap-2 px-6 py-3 bg-[#5D7DF3] text-white rounded-xl hover:bg-blue-600 transition-colors whitespace-nowrap"
                            >
                                <FiFilter />
                                {filterStatus === 'All' ? 'Filter' : filterStatus}
                            </button>

                            {isFilterOpen && (
                                <div
                                    className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#1a1a1a] rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 z-50 overflow-hidden"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {['All', 'Active', 'Pending', 'Suspended', 'Rejected'].map((status) => (
                                        <button
                                            key={status}
                                            onClick={() => {
                                                setFilterStatus(status);
                                                setIsFilterOpen(false);
                                            }}
                                            className={`w-full text-left px-4 py-3 text-sm hover:bg-gray-50 dark:hover:bg-white/5 flex items-center justify-between ${filterStatus === status ? 'text-[#5D7DF3] font-bold bg-blue-50 dark:bg-white/10' : 'text-gray-600 dark:text-gray-300'
                                                }`}
                                        >
                                            {status}
                                            {filterStatus === status && <span className="w-2 h-2 rounded-full bg-[#5D7DF3]"></span>}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>


                {/* Table */}
                <div className="bg-white dark:bg-[#1a1a1a] rounded-[20px] overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm">
                    <div className="overflow-x-auto overflow-y-auto max-h-[600px] custom-scrollbar">
                        <table className="w-full relative">
                            <thead className="sticky top-0 z-10">
                                <tr className="bg-[#110028] dark:bg-[#2a2a2a] text-white text-left">
                                    <th className="py-5 px-6 font-bold text-sm whitespace-nowrap cursor-pointer hover:bg-opacity-80" onClick={() => handleSort('name')}>
                                        Name {sortConfig.key === 'name' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
                                    </th>
                                    <th className="py-5 px-6 font-bold text-sm whitespace-nowrap cursor-pointer hover:bg-opacity-80" onClick={() => handleSort('email')}>
                                        Email {sortConfig.key === 'email' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
                                    </th>
                                    <th className="py-5 px-6 font-bold text-sm whitespace-nowrap cursor-pointer hover:bg-opacity-80" onClick={() => handleSort('phone')}>
                                        Phone {sortConfig.key === 'phone' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
                                    </th>
                                    <th className="py-5 px-6 font-bold text-sm whitespace-nowrap cursor-pointer hover:bg-opacity-80 text-center" onClick={() => handleSort('jobsCreated')}>
                                        Jobs Created {sortConfig.key === 'jobsCreated' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
                                    </th>
                                    <th className="py-5 px-6 font-bold text-sm whitespace-nowrap cursor-pointer hover:bg-opacity-80" onClick={() => handleSort('date')}>
                                        Joining Date {sortConfig.key === 'date' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
                                    </th>
                                    <th className="py-5 px-6 font-bold text-sm whitespace-nowrap cursor-pointer hover:bg-opacity-80" onClick={() => handleSort('status')}>
                                        Status {sortConfig.key === 'status' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
                                    </th>
                                    <th className="py-5 px-6 font-bold text-sm text-center whitespace-nowrap">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {loading ? (
                                    <tr><td colSpan={7} className="text-center py-6">Loading customers...</td></tr>
                                ) : (
                                    paginatedCustomers.map((customer) => (
                                        <tr key={customer._id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                            <td className="py-4 px-6 text-sm font-medium text-gray-700 dark:text-gray-300">{customer.name}</td>
                                            <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400">{customer.email}</td>
                                            <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400">{customer.phone}</td>
                                            <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400 text-center">{customer.jobsCreated}</td>
                                            <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400">{customer.date}</td>
                                            <td className="py-4 px-6 text-sm">
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${customer.status === 'Active' ? 'bg-green-100 text-green-700' :
                                                    customer.status === 'Suspended' ? 'bg-orange-100 text-orange-700' :
                                                        customer.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                                                            'bg-blue-100 text-blue-700'
                                                    }`}>
                                                    {customer.status}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6 text-center relative" onClick={(e) => e.stopPropagation()}>
                                                <div className="relative inline-block">
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setActiveDropdown(activeDropdown === customer._id ? null : customer._id);
                                                            setIsFilterOpen(false);
                                                        }}
                                                        className="text-gray-400 hover:text-[#110028] dark:hover:text-white transition-colors p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/5"
                                                    >
                                                        <BsThreeDotsVertical size={20} />
                                                    </button>

                                                    {activeDropdown === customer._id && (
                                                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#1a1a1a] rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 z-50 overflow-hidden text-left bg-white">
                                                            <button
                                                                onClick={() => handleSuspendClick(customer)}
                                                                className={`w-full text-left px-4 py-3 text-sm font-medium hover:bg-gray-50 dark:hover:bg-white/5 flex items-center gap-2 ${customer.status?.toLowerCase() === 'suspended' ? 'text-green-600' : 'text-orange-500'}`}
                                                            >
                                                                {customer.status?.toLowerCase() === 'suspended' ? 'Activate Account' : 'Suspend Account'}
                                                            </button>
                                                            <button
                                                                onClick={() => handleDeleteClick(customer._id)}
                                                                className="w-full text-left px-4 py-3 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 border-t border-gray-100 dark:border-gray-800"
                                                            >
                                                                Delete Account
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    )))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <Pagination
                    currentPage={currentPage}
                    totalPages={Math.ceil(displayedCustomers.length / itemsPerPage)}
                    onPageChange={setCurrentPage}
                />
            </div>

            {/* Decline Modal */}
            {
                isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                        <div className="bg-[#EBEFFF] dark:bg-[#1a1a1a] rounded-[20px] p-8 w-full max-w-lg relative shadow-2xl border border-[#5D7DF3] dark:border-gray-800">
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
                                className="w-full h-40 p-4 rounded-xl border border-[#5D7DF3] dark:border-gray-700 bg-[#EBEFFF] dark:bg-[#2a2a2a] focus:outline-none focus:ring-1 focus:ring-[#5D7DF3] resize-none text-[#110028] dark:text-white placeholder-gray-400"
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

            {/* Suspend/Activate Modal */}
            {
                isSuspendModalOpen && customerToSuspend && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                        <div className="bg-white dark:bg-[#1a1a1a] rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl transform animate-in zoom-in-95 duration-200 border border-gray-100 dark:border-gray-800">
                            <div className="p-8 text-center">
                                <h3 className="text-2xl font-bold text-[#110028] dark:text-white mb-2">
                                    {customerToSuspend!.action === 'suspend' ? 'Suspend Account?' : 'Activate Account?'}
                                </h3>
                                <p className="text-gray-500 dark:text-gray-400 mb-8 px-4">
                                    {customerToSuspend!.action === 'suspend'
                                        ? `Are you sure you want to suspend ${customerToSuspend!.name}? They will no longer be able to log in.`
                                        : `Are you sure you want to activate ${customerToSuspend!.name}? They will regain access to the platform.`}
                                </p>
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => { setIsSuspendModalOpen(false); setCustomerToSuspend(null); }}
                                        className="flex-1 py-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-[#110028] dark:text-white font-bold rounded-2xl transition-all active:scale-95"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={confirmSuspend}
                                        disabled={isSuspending}
                                        className={`flex-1 py-4 text-white font-bold rounded-2xl shadow-lg transition-all active:scale-95 disabled:opacity-50 ${customerToSuspend!.action === 'suspend' ? 'bg-orange-500 hover:bg-orange-600 shadow-orange-200' : 'bg-green-500 hover:bg-green-600 shadow-green-200'}`}
                                    >
                                        {isSuspending ? 'Processing...' : (customerToSuspend!.action === 'suspend' ? 'Suspend Now' : 'Activate Now')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }

            {/* Delete Confirmation Modal */}
            {
                isDeleteModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                        <div className="bg-white dark:bg-[#1a1a1a] rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl transform animate-in zoom-in-95 duration-200 border border-gray-100 dark:border-gray-800">
                            <div className="p-8 text-center">
                                <div className="w-20 h-20 bg-red-50 dark:bg-red-900/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-[#110028] dark:text-white mb-2 font-['Segoe UI']">Delete Account?</h3>
                                <p className="text-gray-500 dark:text-gray-400 mb-8 px-4">
                                    Are you sure you want to delete this customer? This action cannot be undone.
                                </p>
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => { setIsDeleteModalOpen(false); setCustomerToDelete(null); }}
                                        className="flex-1 py-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-[#110028] dark:text-white font-bold rounded-2xl transition-all active:scale-95"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={confirmDelete}
                                        disabled={isDeleting}
                                        className="flex-1 py-4 bg-red-500 hover:bg-red-600 text-white font-bold rounded-2xl shadow-lg shadow-red-200 transition-all active:scale-95 disabled:opacity-50"
                                    >
                                        {isDeleting ? 'Deleting...' : 'Delete Now'}
                                    </button>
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
function StatCard({ title, value, icon }: { title: string, value: string, icon: string }) {
    return (
        <div className="bg-white dark:bg-[#1a1a1a] rounded-[20px] p-6 flex items-center gap-4 shadow-sm border border-gray-100 dark:border-gray-800">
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
                <p className="text-sm font-bold text-[#110028] dark:text-gray-300 mb-1">{title}</p>
                <div className="flex items-center gap-2">
                    <p className="text-2xl font-bold text-[#110028] dark:text-white">{value}</p>
                </div>
            </div>
        </div>
    );
}
