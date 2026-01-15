"use client";

import { FaUser, FaCreditCard, FaBell, FaLock, FaExternalLinkAlt } from "react-icons/fa";
import { useState, useEffect } from "react";
import { useUser } from "@/components/UserContext";
import toast, { Toaster } from "react-hot-toast";

export default function SettingsPage() {
    const { user, updateUser } = useUser();
    const [loading, setLoading] = useState(false);
    const [profileData, setProfileData] = useState({
        name: "",
        email: "",
        phone: ""
    });

    const [notifications, setNotifications] = useState({
        jobUpdates: true,
        promotionalOffers: true
    });

    const [notifLoading, setNotifLoading] = useState(false);
    const [paymentLoading, setPaymentLoading] = useState(false);

    // Fetch latest profile data on mount
    useEffect(() => {
        if (user && user.email) {
            setProfileData({
                name: user.name || "",
                email: user.email || "",
                phone: user.phone || ""
            });

            // Fetch extra details like notifications
            fetch(`/api/customer/profile?email=${user.email}`)
                .then(res => res.json())
                .then(data => {
                    if (data.user && data.user.notificationPreferences) {
                        setNotifications(data.user.notificationPreferences);
                    }
                })
                .catch(err => console.error("Failed to fetch settings", err));
        }
    }, [user]);

    const handleSaveProfile = async () => {
        if (!user) {
            toast.error("User session not found");
            return;
        }
        setLoading(true);
        try {
            const res = await fetch('/api/customer/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: user.email,
                    name: profileData.name,
                    phone: profileData.phone
                })
            });

            const data = await res.json();

            if (res.ok) {
                // Update local context
                updateUser({
                    name: data.user.name,
                    phone: data.user.phone
                });
                toast.success("Profile updated successfully");
            } else {
                toast.error(data.message || "Failed to update profile");
            }
        } catch (error) {
            console.error("Profile update error", error);
            toast.error("An error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleSaveNotifications = async () => {
        if (!user) return;
        setNotifLoading(true);
        try {
            const res = await fetch('/api/customer/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: user.email,
                    notificationPreferences: notifications
                })
            });
            if (res.ok) {
                toast.success("Notification preferences saved");
            } else {
                toast.error("Failed to save preferences");
            }
        } catch (error) {
            console.error(error);
            toast.error("Error saving preferences");
        } finally {
            setNotifLoading(false);
        }
    };

    const handleManagePaymentMethods = async () => {
        if (!user) return;
        setPaymentLoading(true);
        try {
            const res = await fetch('/api/stripe/portal', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: user.email,
                    returnUrl: window.location.href
                })
            });
            const data = await res.json();
            if (res.ok && data.url) {
                window.location.href = data.url;
            } else {
                toast.error(data.message || "Failed to redirect to billing portal");
                setPaymentLoading(false);
            }
        } catch (error) {
            console.error(error);
            toast.error("Error initiating billing portal");
            setPaymentLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full flex-1">
            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: '#1e293b',
                        color: '#fff',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '12px',
                        padding: '16px',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
                    },
                    success: {
                        iconTheme: {
                            primary: '#5D7DF3',
                            secondary: '#fff',
                        },
                    },
                    error: {
                        iconTheme: {
                            primary: '#ef4444',
                            secondary: '#fff',
                        },
                    },
                }}
            />

            <div className="mb-8">
                <h1 className="text-4xl font-bold text-[#110028] dark:text-white mb-2">Settings</h1>
                <p className="text-[#110028] dark:text-gray-400 font-medium text-sm">Manage your account preferences</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">

                {/* Left Column */}
                <div className="space-y-6">
                    {/* Payment Methods */}
                    <div className="bg-white dark:bg-[#1e1e1e] border border-[#5D7DF3] dark:border-gray-700 rounded-3xl p-8 flex flex-col h-[340px] transition-colors relative overflow-hidden">

                        <div className="relative z-10 flex flex-col h-full">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-full border border-[#5D7DF3] dark:border-blue-500 flex items-center justify-center text-[#110028] dark:text-white">
                                    <FaCreditCard className="text-xl" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-[#110028] dark:text-white">Payment Methods</h2>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Manage your billing and cards</p>
                                </div>
                            </div>

                            <div className="flex-1 flex flex-col justify-center items-center text-center space-y-4">
                                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
                                    <p className="text-sm text-gray-600 dark:text-gray-300">
                                        Your payment methods are securely managed by Stripe. You can add, remove, or update your cards via the secure billing portal.
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={handleManagePaymentMethods}
                                disabled={paymentLoading}
                                className="w-full py-3 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 mt-auto flex items-center justify-center gap-2"
                            >
                                {paymentLoading ? "Redirecting..." : (
                                    <>
                                        Manage Billing <FaExternalLinkAlt className="text-xs" />
                                    </>
                                )}
                            </button>
                        </div>
                    </div>


                    {/* Notifications */}
                    <div className="bg-white dark:bg-[#1e1e1e] border border-[#5D7DF3] dark:border-gray-700 rounded-3xl p-8 h-[340px] flex flex-col transition-colors">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full border border-[#5D7DF3] dark:border-blue-500 flex items-center justify-center text-[#110028] dark:text-white">
                                <FaBell className="text-xl" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-[#110028] dark:text-white">Notifications</h2>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Control your notification preferences</p>
                            </div>
                        </div>

                        <div className="space-y-6 flex-1 pt-2">
                            <label className="flex items-center gap-4 cursor-pointer">
                                <div className="relative flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={notifications.jobUpdates}
                                        onChange={(e) => setNotifications({ ...notifications, jobUpdates: e.target.checked })}
                                        className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-[#5D7DF3] dark:border-gray-500 checked:bg-[#5D7DF3] checked:border-[#5D7DF3] transition-all"
                                    />
                                    <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none opacity-0 peer-checked:opacity-100 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                </div>
                                <div>
                                    <span className="text-sm font-bold text-[#110028] dark:text-white block">Job Updates</span>
                                    <span className="text-xs text-gray-500 dark:text-gray-400">Receive real-time updates about your recovery</span>
                                </div>
                            </label>

                            <label className="flex items-center gap-4 cursor-pointer">
                                <div className="relative flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={notifications.promotionalOffers}
                                        onChange={(e) => setNotifications({ ...notifications, promotionalOffers: e.target.checked })}
                                        className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-[#5D7DF3] dark:border-gray-500 checked:bg-[#5D7DF3] checked:border-[#5D7DF3] transition-all"
                                    />
                                    <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none opacity-0 peer-checked:opacity-100 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                </div>
                                <div>
                                    <span className="text-sm font-bold text-[#110028] dark:text-white block">Promotional Offers</span>
                                    <span className="text-xs text-gray-500 dark:text-gray-400">Get emails about new features and deals</span>
                                </div>
                            </label>
                        </div>

                        <button
                            onClick={handleSaveNotifications}
                            disabled={notifLoading}
                            className="w-full py-3 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 mt-auto"
                        >
                            {notifLoading ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </div>

                {/* Right Column - Profile */}
                <div className="bg-white dark:bg-[#1e1e1e] border border-[#5D7DF3] dark:border-gray-700 rounded-3xl p-8 flex flex-col h-full lg:min-h-[700px] transition-colors">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-full border border-[#5D7DF3] dark:border-blue-500 flex items-center justify-center text-[#110028] dark:text-white">
                            <FaUser className="text-xl" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-[#110028] dark:text-white">Profile</h2>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Update your profile information</p>
                        </div>
                    </div>

                    <div className="space-y-6 flex-1 flex flex-col">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 ml-1">Full Name</label>
                            <input
                                type="text"
                                value={profileData.name}
                                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                placeholder="Full Name"
                                className="w-full px-4 py-4 rounded-xl border border-[#5D7DF3] dark:border-gray-600 text-gray-700 dark:text-white bg-white dark:bg-[#2a2a2a] focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 ml-1">Email</label>
                            <input
                                type="email"
                                value={profileData.email}
                                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                                placeholder="Email Address"
                                disabled
                                className="w-full px-4 py-4 rounded-xl border border-[#5D7DF3]/50 dark:border-gray-700 text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-[#2a2a2a] focus:outline-none cursor-not-allowed text-sm"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 ml-1">Phone Number</label>
                            <input
                                type="tel"
                                value={profileData.phone}
                                onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                                placeholder="Phone Number"
                                className="w-full px-4 py-4 rounded-xl border border-[#5D7DF3] dark:border-gray-600 text-gray-700 dark:text-white bg-white dark:bg-[#2a2a2a] focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                        </div>

                        <button
                            type="button"
                            className="w-full px-4 py-4 rounded-xl border border-[#5D7DF3] dark:border-gray-600 text-left text-gray-700 dark:text-white bg-white dark:bg-[#2a2a2a] hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-sm flex justify-between items-center"
                        >
                            <span>Change Password</span>
                            <FaLock className="text-gray-400" />
                        </button>

                        <div className="mt-auto">
                            <button
                                onClick={handleSaveProfile}
                                disabled={loading}
                                className="w-full py-4 rounded-xl bg-[#5D7DF3] text-white font-bold text-lg hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 disabled:opacity-70"
                            >
                                {loading ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
