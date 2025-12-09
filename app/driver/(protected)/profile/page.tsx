"use client";

import Image from "next/image";
import { FaMapMarkerAlt, FaChevronRight } from "react-icons/fa";

export default function ProfilePage() {
    const menuItems = [
        "Profile",
        "Email",
        "Referral",
        "Account Details",
        "Invite Friend",
        "Support"
    ];

    return (
        <div className="min-h-screen w-full bg-[#E0E7FF] flex items-center justify-center p-4 font-sans">
            {/* Container */}
            <div className="w-full max-w-md flex flex-col items-center">

                {/* Profile Image */}
                <div className="relative w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-white shadow-lg">
                    <Image
                        src="https://i.pravatar.cc/300?img=68"
                        alt="Profile"
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Name & Location */}
                <h1 className="text-2xl font-bold text-black mb-1">John</h1>
                <div className="flex items-center gap-2 text-gray-600 mb-12">
                    <FaMapMarkerAlt className="text-sm" />
                    <span className="text-sm font-medium">Manchester, UK</span>
                </div>

                {/* Menu Items */}
                <div className="w-full space-y-1 mb-12">
                    {menuItems.map((item, index) => (
                        <div key={index} className="group cursor-pointer">
                            <div className="flex justify-between items-center py-3 px-2">
                                <span className="text-gray-700 font-medium text-sm">{item}</span>
                                <FaChevronRight className="text-black text-xs" />
                            </div>
                            {/* Blue underline separator */}
                            <div className="h-[1px] w-full bg-[#5D7DF3]" />
                        </div>
                    ))}
                </div>

                {/* Login Button */}
                <button className="w-48 bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-600/20 transition-all text-sm">
                    Login
                </button>

            </div>
        </div>
    );
}
