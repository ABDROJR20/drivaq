"use client";

import { useState } from "react";
import Image from "next/image";
import { FaSearch, FaBars, FaBell } from "react-icons/fa";

import { usePathname } from "next/navigation";
import { useStatus } from "@/components/StatusContext";
import { useUser } from "@/components/UserContext";
import { useAdminSearch } from "@/components/AdminSearchContext";
import { useCustomerSearch } from "@/components/CustomerSearchContext";
import { useDriverSearch } from "@/components/DriverSearchContext";

export default function Header({
    showSearch = true,
    onMenuClick,
    showStatusToggle = true
}: {
    showSearch?: boolean;
    onMenuClick?: () => void;
    showStatusToggle?: boolean;
}) {
    const { isOnline, toggleStatus } = useStatus();
    const { user } = useUser();
    const pathname = usePathname();

    // Contexts (conditionally used based on path, but hooks must be called unconditionally)
    // We'll handle the logic in the render or effect, but technically hooks run always.
    // However, since we wrapped layouts with providers, these might error if used outside provider.
    // BUT, Header is used in BOTH layouts. If I use useAdminSearch inside CustomerLayout, it will fail if not wrapped.
    // Solution: Header should probably take props or we make a safe hook. 
    // OR we just wrap every layout with both contexts? No.
    // Better: Make the hooks safe (return null if no context) or separate headers?
    // Actually, simple solution for now: Use a try-catch style or optional context? React context throws if no provider? 
    // No, default value is provided in createContext. So it won't crash!
    // My createContext calls provided default values. So we are safe.

    const adminSearch = useAdminSearch() || { searchTerm: '', setSearchTerm: () => { } };
    const customerSearch = useCustomerSearch() || { searchTerm: '', setSearchTerm: () => { } };
    const driverSearch = useDriverSearch() || { searchTerm: '', setSearchTerm: () => { } };

    const isAdmin = pathname?.startsWith('/admin');
    const isCustomer = pathname?.startsWith('/customer');
    const isDriver = pathname?.startsWith('/driver');

    const searchTerm = isAdmin ? adminSearch.searchTerm : (isCustomer ? customerSearch.searchTerm : (isDriver ? driverSearch.searchTerm : ""));
    const setSearchTerm = isAdmin ? adminSearch.setSearchTerm : (isCustomer ? customerSearch.setSearchTerm : (isDriver ? driverSearch.setSearchTerm : () => { }));

    const isStatusToggleVisible = showStatusToggle && !pathname?.startsWith('/admin') && !pathname?.startsWith('/customer');

    const [showNotifications, setShowNotifications] = useState(false);

    // Mock Notifications - UI Only (Dynamic based on Role)
    let notifications = [
        { id: 1, title: 'System Update', message: 'Maintenance scheduled for tonight.', time: '1 day ago', unread: false },
    ];

    if (isAdmin) {
        notifications = [
            { id: 1, title: 'Verification Pending', message: 'New driver "John Doe" submitted documents.', time: '5 mins ago', unread: true },
            { id: 2, title: 'New Support Ticket', message: 'Customer #420 reported an issue.', time: '1 hour ago', unread: true },
            { id: 3, title: 'Server Load High', message: 'Traffic spike detected in London region.', time: '2 hours ago', unread: false },
            { id: 4, title: 'Job created by customer', message: 'New job created', time: '2 hours ago', unread: false },
            { id: 5, title: 'Job unassigned / delayed by customer', message: 'Job unassigned / delayed', time: '2 hours ago', unread: false },
            { id: 6, title: 'Payment issue by customer', message: 'Payment issue', time: '5 mins ago ', unread: false },
            { id: 7, title: 'Job cancel by driver', message: 'Job cancel', time: '5 mins ago', unread: false },
        ];
    } else if (isDriver) {
        notifications = [
            { id: 1, title: 'Document Verified', message: 'Your driving license has been approved.', time: '2 mins ago', unread: true },
            { id: 2, title: 'New Job Available', message: 'Recovery required in Central London.', time: '15 mins ago', unread: true },
            { id: 3, title: 'Wallet Credited', message: 'You received £85.00 for Job #123.', time: '1 day ago', unread: false },
        ];
    } else if (isCustomer) {
        notifications = [
            { id: 1, title: 'Driver Arrived', message: 'Your recovery driver has arrived at the location.', time: 'Just now', unread: true },
            { id: 2, title: 'Booking Confirmed', message: 'Your request for a recovery vehicle is confirmed.', time: '10 mins ago', unread: true },
            { id: 3, title: 'Receipt Ready', message: 'Receipt for your last trip is available.', time: '1 day ago', unread: false },
        ];
    }

    // Show notifications for everyone now (Admin, Driver, Customer)
    const shouldShowNotifications = isDriver || isCustomer || isAdmin;

    const extraHiddenRoutes = ['/driver/profile', '/driver/vehicle', '/driver/documents', '/admin/dashboard'];
    const shouldHideSearch = !showSearch || extraHiddenRoutes.includes(pathname || '');

    return (

        <div className="flex justify-between items-center mb-8 gap-4 relative z-50">
            {/* Left Section: Menu & Search */}
            <div className="flex items-center gap-4">
                {/* Mobile Menu Button */}
                <button
                    onClick={onMenuClick}
                    className="lg:hidden text-[#110028] p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                    <FaBars size={24} />
                </button>
                {/* Search - Hidden on mobile, visible on tablet+ */}
                <div className={`relative hidden md:block w-48 lg:w-96 ${shouldHideSearch ? "opacity-0 pointer-events-none" : ""}`}>
                    <input
                        type="text"
                        placeholder="Search"
                        value={(isAdmin || isCustomer || isDriver) ? searchTerm : ""}
                        onChange={(e) => (isAdmin || isCustomer || isDriver) && setSearchTerm(e.target.value)}
                        className="w-full pl-6 pr-12 py-3 rounded-2xl border border-[#5D7DF3] bg-white text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm transition-all"
                    />
                    <FaSearch className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 bg-white/50 backdrop-blur-sm p-1 rounded-xl shrink-0">

                {/* User Pill - Visible on mobile now, optimized width */}
                <div
                    onClick={() => {
                        if (typeof window !== 'undefined' && window.location.pathname.startsWith('/driver')) {
                            window.location.href = '/driver/profile';
                        }
                    }}
                    className="flex w-auto h-[38px] items-center justify-center gap-2 sm:gap-3 bg-white rounded-[10px] border border-[#110028] px-3 sm:px-4 cursor-pointer hover:bg-gray-50 transition-colors"
                >
                    <div className="w-[24px] h-[24px] sm:w-[30px] sm:h-[30px] rounded-full overflow-hidden relative shrink-0 bg-gray-100 flex items-center justify-center">
                        {user?.avatar ? (
                            <Image
                                src={user.avatar}
                                alt="User"
                                fill
                                className="object-cover"
                            />
                        ) : (
                            <span className="text-[10px] font-bold text-gray-400">
                                {user?.name?.charAt(0).toUpperCase() || "U"}
                            </span>
                        )}
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-[#110028] whitespace-nowrap">{user?.name || "Guest"}</span>
                </div>

                {isStatusToggleVisible && (
                    <div className="flex items-center gap-2 sm:gap-3 px-2 sm:px-0">
                        <span className={`text-[10px] sm:text-sm font-medium ${!isOnline ? "text-[#110028] font-bold" : "text-gray-400"}`}>Offline</span>
                        <div
                            className={`w-12 h-6 sm:w-14 sm:h-7 rounded-full p-1 cursor-pointer flex items-center transition-colors ${isOnline ? "bg-green-500" : "bg-[#8E8E93]"}`}
                            onClick={toggleStatus}
                        >
                            <div
                                className={`w-4 h-4 sm:w-5 sm:h-5 bg-[#110028] rounded-full shadow-md transform transition-transform ${isOnline ? "translate-x-6 sm:translate-x-7 bg-white" : "translate-x-0"}`}
                            />
                        </div>
                        <span className={`text-[10px] sm:text-sm font-medium ${isOnline ? "text-[#110028] font-bold" : "text-gray-400"}`}>Online</span>
                    </div>
                )}

                {/* Notification Bell (Moved to Right) */}
                {shouldShowNotifications && (
                    <div className="relative">
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="w-10 h-10 flex items-center justify-center bg-white rounded-full border border-gray-100 shadow-sm hover:bg-gray-50 transition-colors relative"
                        >
                            <FaBell className="text-[#110028] text-lg" />
                            {/* Red Dot for unread */}
                            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        </button>

                        {/* Dropdown */}
                        {showNotifications && (
                            <>
                                <div className="fixed inset-0 z-40 bg-transparent" onClick={() => setShowNotifications(false)}></div>
                                <div className="absolute top-12 right-0 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                                    <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                                        <h3 className="font-bold text-[#110028]">Notifications</h3>
                                        <span className="text-xs text-[#5D7DF3] font-bold cursor-pointer hover:underline">Mark all read</span>
                                    </div>
                                    <div className="max-h-[300px] overflow-y-auto">
                                        {notifications.map((notif) => (
                                            <div key={notif.id} className={`p-4 border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors ${notif.unread ? 'bg-blue-50/30' : ''}`}>
                                                <div className="flex justify-between items-start mb-1">
                                                    <h4 className="text-sm font-bold text-[#110028]">{notif.title}</h4>
                                                    <span className="text-[10px] text-gray-400">{notif.time}</span>
                                                </div>
                                                <p className="text-xs text-gray-500 leading-relaxed">{notif.message}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-3 bg-gray-50 text-center border-t border-gray-100">
                                        <button className="text-xs font-bold text-[#110028] hover:text-[#5D7DF3] transition-colors">
                                            View All Notifications
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );

}
