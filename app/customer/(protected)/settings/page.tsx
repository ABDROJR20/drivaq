"use client";

import { FaUser, FaCreditCard, FaBell, FaLock } from "react-icons/fa";

export default function SettingsPage() {
    return (
        <div className="flex flex-col h-full flex-1">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-[#110028] mb-2">Settings</h1>
                <p className="text-[#110028] font-medium text-sm">Manage your account preferences</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">

                {/* Left Column */}
                <div className="space-y-6">
                    {/* Payment Methods */}
                    <div className="bg-white border border-[#5D7DF3] rounded-3xl p-8 flex flex-col h-[340px]">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full border border-[#5D7DF3] flex items-center justify-center text-[#110028]">
                                <FaCreditCard className="text-xl" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-[#110028]">Payment Methods</h2>
                                <p className="text-xs text-gray-500">Manage your payment options</p>
                            </div>
                        </div>

                        <div className="flex-1">
                            <div className="border border-[#5D7DF3] rounded-xl p-4 flex justify-between items-center mb-4">
                                <div>
                                    <p className="font-bold text-[#110028]">Visa ending in 4242</p>
                                    <p className="text-xs text-gray-400">Expires 12/25</p>
                                </div>
                                <button className="text-xs text-gray-400 hover:text-red-500">Remove</button>
                            </div>
                        </div>

                        <button className="w-full py-3 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 mt-auto">
                            Add Payment Method
                        </button>
                    </div>

                    {/* Notifications */}
                    <div className="bg-white border border-[#5D7DF3] rounded-3xl p-8 h-[340px] flex flex-col">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full border border-[#5D7DF3] flex items-center justify-center text-[#110028]">
                                <FaBell className="text-xl" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-[#110028]">Notifications</h2>
                                <p className="text-xs text-gray-500">Control your notification preferences</p>
                            </div>
                        </div>

                        <div className="space-y-6 flex-1 pt-2">
                            {[
                                "Job Updates",
                                "Promotional Offers"
                            ].map((item, index) => (
                                <label key={index} className="flex items-center gap-4 cursor-pointer">
                                    <div className="relative flex items-center">
                                        <input type="checkbox" defaultChecked className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-[#5D7DF3] checked:bg-[#5D7DF3] checked:border-[#5D7DF3] transition-all" />
                                        <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none opacity-0 peer-checked:opacity-100 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                    </div>
                                    <span className="text-sm font-medium text-[#110028]">{item}</span>
                                </label>
                            ))}
                        </div>

                        <button className="w-full py-3 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 mt-auto">
                            Save Changes
                        </button>
                    </div>
                </div>

                {/* Right Column - Profile */}
                <div className="bg-white border border-[#5D7DF3] rounded-3xl p-8 flex flex-col h-full lg:min-h-[700px]">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-full border border-[#5D7DF3] flex items-center justify-center text-[#110028]">
                            <FaUser className="text-xl" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-[#110028]">Profile</h2>
                            <p className="text-xs text-gray-500">Update your profile information</p>
                        </div>
                    </div>

                    <form className="space-y-6 flex-1 flex flex-col">
                        <input
                            type="text"
                            defaultValue="Jane Customer"
                            className="w-full px-4 py-4 rounded-xl border border-[#5D7DF3] text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                        <input
                            type="email"
                            defaultValue="customer@example.com"
                            className="w-full px-4 py-4 rounded-xl border border-[#5D7DF3] text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                        <input
                            type="tel"
                            defaultValue="+44 000-0000"
                            className="w-full px-4 py-4 rounded-xl border border-[#5D7DF3] text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                        <button
                            type="button"
                            className="w-full px-4 py-4 rounded-xl border border-[#5D7DF3] text-left text-gray-700 bg-white hover:bg-gray-50 transition-colors text-sm"
                        >
                            Change Password
                        </button>

                        <div className="mt-auto">
                            <button className="w-full py-4 rounded-xl bg-[#5D7DF3] text-white font-bold text-lg hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20">
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>

            </div>
        </div>
    );
}

