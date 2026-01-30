"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useStatus } from "@/components/StatusContext";
import { useUser } from "@/components/UserContext";
import { useAdminSearch } from "@/components/AdminSearchContext";
import { useCustomerSearch } from "@/components/CustomerSearchContext";
import { useDriverSearch } from "@/components/DriverSearchContext";
import { useNotifications } from "@/components/NotificationProvider";
import { FaSearch, FaBars, FaBell, FaChevronLeft } from "react-icons/fa";
import toast from "react-hot-toast";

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
    const router = useRouter();

    // Contexts (conditionally used based on path, but hooks must be called unconditionally)
    const adminSearch = useAdminSearch() || { searchTerm: '', setSearchTerm: () => { } };
    const customerSearch = useCustomerSearch() || { searchTerm: '', setSearchTerm: () => { } };
    const driverSearch = useDriverSearch() || { searchTerm: '', setSearchTerm: () => { } };

    const isAdmin = pathname?.startsWith('/admin');
    const isCustomer = pathname?.startsWith('/customer');
    const isDriver = pathname?.startsWith('/driver');
    const isTrackingPage = pathname?.includes('/track/');

    const searchTerm = isAdmin ? adminSearch.searchTerm : (isCustomer ? customerSearch.searchTerm : (isDriver ? driverSearch.searchTerm : ""));
    const setSearchTerm = isAdmin ? adminSearch.setSearchTerm : (isCustomer ? customerSearch.setSearchTerm : (isDriver ? driverSearch.setSearchTerm : () => { }));

    const isStatusToggleVisible = showStatusToggle && !pathname?.startsWith('/admin') && !pathname?.startsWith('/customer');

    const [showNotifications, setShowNotifications] = useState(false);

    // START: Click Outside Logic
    const notificationRef = useRef<HTMLDivElement>(null);

    useEffect(() => {

        console.log(user)
        function handleClickOutside(event: MouseEvent) {
            if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
                setShowNotifications(false);
            }
        }

        if (showNotifications) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [showNotifications]);
    // END: Click Outside Logic

    const { notifications: realNotifications, unreadCount, markAsRead, markAllRead } = useNotifications();

    // Map real notifications for the UI
    const notifications = realNotifications.length > 0 ? realNotifications.map(n => ({
        id: n._id,
        title: n.title,
        message: n.message,
        time: n.createdAt ? new Date(n.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Just now',
        unread: !n.read
    })) : [
        { id: 'empty', title: 'No Notifications', message: 'You have no notifications at this time.', time: '', unread: false },
    ];

    // Show notifications for everyone now (Admin, Driver, Customer)
    const shouldShowNotifications = isDriver || isCustomer || isAdmin;

    const extraHiddenRoutes = ['/driver/profile', '/driver/vehicle', '/driver/documents', '/admin/dashboard'];
    const shouldHideSearch = !showSearch || extraHiddenRoutes.includes(pathname || '');

    return (

        <div className="flex justify-between items-center mb-8 gap-2 sm:gap-4 relative z-50">
            {/* Left Section: Menu & Search */}
            <div className="flex items-center gap-2 sm:gap-4">
                {/* Mobile Menu Button */}
                <button
                    onClick={onMenuClick}
                    className="lg:hidden text-[#110028] dark:text-white p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                    <FaBars size={24} />
                </button>

                {/* Back Button for Tracking Page */}
                {isTrackingPage && (
                    <button
                        onClick={() => router.back()}
                        className="w-10 h-10 bg-white dark:bg-[#1e1e1e] rounded-xl flex items-center justify-center text-[#110028] dark:text-white border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all shadow-sm"
                    >
                        <FaChevronLeft />
                    </button>
                )}

                {/* Search - Hidden on mobile, visible on tablet+ */}
                <div className={`relative hidden md:block w-48 lg:w-96 ${shouldHideSearch ? "opacity-0 pointer-events-none" : ""}`}>
                    <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg z-10" />
                    <input
                        type="text"
                        placeholder="Search"
                        value={(isAdmin || isCustomer || isDriver) ? searchTerm : ""}
                        onChange={(e) => (isAdmin || isCustomer || isDriver) && setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-6 py-3 rounded-2xl border border-[#5D7DF3] bg-white dark:bg-[#1e1e1e] text-gray-600 dark:text-gray-300 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm transition-all"
                    />
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-4 lg:gap-6">

                {/* Live Tracking Pill (Visible ONLY on tracking pages) */}
                {isTrackingPage && (
                    <div className="hidden md:flex items-center gap-2 bg-white dark:bg-[#1e1e1e] px-4 py-2 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 whitespace-nowrap">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="text-sm font-bold text-[#110028] dark:text-white">Live Tracking</span>
                    </div>
                )}

                {isCustomer && (
                    <Link
                        href="/customer/booking"
                        className="hidden md:flex items-center gap-2 bg-[#5D7DF3] text-white px-4 py-2 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-md shadow-blue-500/20 whitespace-nowrap"
                    >
                        <span className="text-sm">Book a Job</span>
                    </Link>
                )}

                <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 bg-white/50 dark:bg-black/20 backdrop-blur-sm p-1 rounded-xl shrink-0">

                    {/* User Pill - Visible on mobile now, optimized width */}
                    <div
                        onClick={() => {
                            if (typeof window !== 'undefined' && window.location.pathname.startsWith('/driver')) {
                                window.location.href = '/driver/profile';
                            }
                        }}
                        className="flex w-auto h-[38px] items-center justify-center gap-2 sm:gap-3 bg-white dark:bg-[#1e1e1e] rounded-[10px] border border-[#110028] dark:border-gray-700 px-3 sm:px-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                        <div className="w-[24px] h-[24px] sm:w-[30px] sm:h-[30px] rounded-full overflow-hidden relative shrink-0 bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                            {user?.avatar ? (
                                <Image
                                    src={user.avatar}
                                    alt="User"
                                    fill
                                    className="object-cover"
                                    unoptimized
                                />
                            ) : (
                                <span className="text-[10px] font-bold text-gray-400 dark:text-gray-200">
                                    {user?.name?.charAt(0).toUpperCase() || "U"}
                                </span>
                            )}
                        </div>
                        <span className="hidden sm:block text-xs sm:text-sm font-medium text-[#110028] dark:text-white whitespace-nowrap">{user?.name || "Guest"}</span>
                    </div>

                    <ThemeToggle />

                    {isStatusToggleVisible && (
                        <div className="flex items-center gap-2 sm:gap-3 px-2 sm:px-0">
                            <span className={`hidden sm:block text-[10px] sm:text-sm font-medium ${!isOnline ? "text-[#110028] dark:text-white font-bold" : "text-gray-400"}`}>Offline</span>
                            <div
                                className={`w-12 h-6 sm:w-14 sm:h-7 rounded-full p-1 cursor-pointer flex items-center transition-colors ${isOnline ? "bg-green-500" : "bg-[#8E8E93]"}`}
                                onClick={() => {
                                    toggleStatus();
                                    if (!isOnline) {
                                        toast.success("You are now online", {
                                            style: {
                                                background: '#333',
                                                color: '#fff',
                                            },
                                        });
                                    }
                                }}
                            >
                                <div
                                    className={`w-4 h-4 sm:w-5 sm:h-5 bg-[#110028] dark:bg-white rounded-full shadow-md transform transition-transform ${isOnline ? "translate-x-6 sm:translate-x-7 bg-white dark:bg-[#110028]" : "translate-x-0"}`}
                                />
                            </div>
                            <span className={`hidden sm:block text-[10px] sm:text-sm font-medium ${isOnline ? "text-[#110028] dark:text-white font-bold" : "text-gray-400"}`}>Online</span>
                        </div>
                    )}

                    {/* Notification Bell (Moved to Right) */}
                    {shouldShowNotifications && (
                        <div className="relative" ref={notificationRef}>
                            <button
                                onClick={() => setShowNotifications(!showNotifications)}
                                className="w-10 h-10 flex items-center justify-center bg-white dark:bg-[#1e1e1e] rounded-full border border-gray-100 dark:border-gray-700 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors relative"
                            >
                                <FaBell className="text-[#110028] dark:text-white text-lg" />
                                {/* Unread Count Badge */}
                                {unreadCount > 0 && (
                                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white font-bold animate-pulse">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            {/* Dropdown */}
                            {showNotifications && (
                                <>
                                    {/* Overlay removed - using Click Outside logic */}
                                    <div className="absolute top-12 -right-4 sm:right-0 w-[90vw] sm:w-80 max-w-[350px] bg-white dark:bg-[#1e1e1e] rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                                        <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                                            <h3 className="font-bold text-[#110028] dark:text-white">Notifications</h3>
                                            <span onClick={markAllRead} className="text-xs text-[#5D7DF3] font-bold cursor-pointer hover:underline">Mark all read</span>
                                        </div>
                                        <div className="max-h-[300px] overflow-y-auto">
                                            {notifications.map((notif) => (
                                                <div
                                                    key={notif.id}
                                                    onClick={() => notif.id !== 'empty' && markAsRead(notif.id)}
                                                    className={`p-4 border-b border-gray-50 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors ${notif.unread ? 'bg-blue-50/30 dark:bg-blue-900/20' : ''}`}
                                                >
                                                    <div className="flex justify-between items-start mb-1">
                                                        <h4 className="text-sm font-bold text-[#110028] dark:text-white">{notif.title}</h4>
                                                        <span className="text-[10px] text-gray-400">{notif.time}</span>
                                                    </div>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{notif.message}</p>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="p-3 bg-gray-50 dark:bg-gray-900/50 text-center border-t border-gray-100 dark:border-gray-800">
                                            <button className="text-xs font-bold text-[#110028] dark:text-white hover:text-[#5D7DF3] transition-colors">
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
        </div>
    );
}

