"use client";

import { FaUser, FaCreditCard, FaBell, FaLock } from "react-icons/fa";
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

    useEffect(() => {
        if (user) {
            setProfileData({
                name: user.name || "",
                email: user.email || "",
                phone: user.phone || ""
            });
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
            {/* <Toaster position="top-right" /> */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-[#110028] dark:text-white mb-2">Settings</h1>
                <p className="text-[#110028] dark:text-gray-400 font-medium text-sm">Manage your account preferences</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">

                {/* Left Column */}
                <div className="space-y-6">
                    {/* Payment Methods */}
                    <div className="bg-white dark:bg-[#1e1e1e] border border-[#5D7DF3] dark:border-gray-700 rounded-3xl p-8 flex flex-col h-[340px] transition-colors">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full border border-[#5D7DF3] dark:border-blue-500 flex items-center justify-center text-[#110028] dark:text-white">
                                <FaCreditCard className="text-xl" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-[#110028] dark:text-white">Payment Methods</h2>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Manage your payment options</p>
                            </div>
                        </div>

                        <div className="flex-1">
                            <div className="border border-[#5D7DF3] dark:border-gray-600 rounded-xl p-4 flex justify-between items-center mb-4">
                                <div>
                                    <p className="font-bold text-[#110028] dark:text-white">Visa ending in 4242</p>
                                    <p className="text-xs text-gray-400">Expires 12/25</p>
                                </div>
                                <button className="text-xs text-gray-400 hover:text-red-500">Remove</button>
                            </div>
                        </div>

                        <button className="w-full py-3 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 mt-auto">
                            Add Payment Method
                        </button>
                    </div>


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
                            {[
                                "Job Updates",
                                "Promotional Offers"
                            ].map((item, index) => (
                                <label key={index} className="flex items-center gap-4 cursor-pointer">
                                    <div className="relative flex items-center">
                                        <input type="checkbox" defaultChecked className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-[#5D7DF3] dark:border-gray-500 checked:bg-[#5D7DF3] checked:border-[#5D7DF3] transition-all" />
                                        <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none opacity-0 peer-checked:opacity-100 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                    </div>
                                    <span className="text-sm font-medium text-[#110028] dark:text-gray-200">{item}</span>
                                </label>
                            ))}
                        </div>

                        <button className="w-full py-3 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 mt-auto">
                            Save Changes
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
                                disabled // Keep email disabled as it's the ID usually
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

