"use client";

import { useNotifications } from "@/components/NotificationProvider";
import { FaBell, FaCheck, FaExclamationTriangle, FaBriefcase, FaTimesCircle, FaInfoCircle } from "react-icons/fa";

export default function NotificationsPageContent() {
    const { notifications, markAsRead, markAllRead } = useNotifications();

    // Helper to get icon and color based on type
    const getNotificationStyle = (type: string) => {
        switch (type) {
            case 'job_cancelled':
                return { icon: <FaTimesCircle />, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/10', border: 'border-red-100 dark:border-red-900/30' };
            case 'job_completed':
                return { icon: <FaCheck />, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/10', border: 'border-green-100 dark:border-green-900/30' };
            case 'new_job_available':
            case 'job_assigned':
                return { icon: <FaBriefcase />, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/10', border: 'border-blue-100 dark:border-blue-900/30' };
            case 'warning':
                return { icon: <FaExclamationTriangle />, color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/10', border: 'border-yellow-100 dark:border-yellow-900/30' };
            default:
                return { icon: <FaInfoCircle />, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-800/50', border: 'border-gray-100 dark:border-gray-800' };
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-[#110028] dark:text-white flex items-center gap-3">
                        <FaBell className="text-[#5D7DF3]" />
                        Notifications
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                        View and manage your recent alerts and updates
                    </p>
                </div>
                <button
                    onClick={markAllRead}
                    className="px-4 py-2 bg-white dark:bg-[#1e1e1e] border border-gray-200 dark:border-gray-700 text-[#110028] dark:text-white rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors shadow-sm"
                >
                    Mark all as read
                </button>
            </div>

            <div className="space-y-4">
                {notifications.length === 0 ? (
                    <div className="text-center py-16 bg-white dark:bg-[#1e1e1e] rounded-3xl border border-dashed border-gray-200 dark:border-gray-700">
                        <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                            <FaBell size={24} />
                        </div>
                        <h3 className="text-lg font-bold text-[#110028] dark:text-white mb-1">No notifications yet</h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">We'll notify you when something important happens.</p>
                    </div>
                ) : (
                    notifications.map((notif) => {
                        const style = getNotificationStyle(notif.type);
                        const isUnread = !notif.read;

                        return (
                            <div
                                key={notif._id}
                                onClick={() => markAsRead(notif._id)}
                                className={`relative group p-5 rounded-2xl border transition-all duration-200 cursor-pointer 
                                    ${isUnread
                                        ? 'bg-white dark:bg-[#1e1e1e] border-blue-200 dark:border-blue-900 shadow-md shadow-blue-500/5'
                                        : 'bg-white dark:bg-[#1e1e1e] border-gray-100 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700'
                                    }
                                `}
                            >
                                <div className="flex gap-4">
                                    {/* Icon Container */}
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${style.bg} ${style.color}`}>
                                        <span className="text-lg">{style.icon}</span>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start mb-1">
                                            <h3 className={`font-bold truncate pr-4 ${isUnread ? 'text-[#110028] dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                                                {notif.title}
                                            </h3>
                                            <div className="flex items-center gap-2 shrink-0">
                                                <span className="text-xs font-medium text-gray-400 whitespace-nowrap">
                                                    {new Date(notif.createdAt).toLocaleDateString([], {
                                                        month: 'short',
                                                        day: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </span>
                                                {isUnread && (
                                                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                                                )}
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-2">
                                            {notif.message}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
