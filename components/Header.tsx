"use client";

import Image from "next/image";
import { FaSearch } from "react-icons/fa";
import { useStatus } from "./StatusContext";

export default function Header({ showSearch = true }: { showSearch?: boolean }) {
    const { isOnline, toggleStatus } = useStatus();

    return (
        <div className="flex justify-between items-center mb-8">
            {/* Search */}
            <div className={`relative w-96 ${!showSearch ? "opacity-0 pointer-events-none" : ""}`}>
                <input
                    type="text"
                    placeholder="Search"
                    className="w-full pl-6 pr-12 py-3 rounded-2xl border border-[#5D7DF3] bg-white text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm transition-all"
                />
                <FaSearch className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-8">
                {/* User Pill */}
                <div className="w-[134px] h-[38px] flex items-center justify-center gap-3 bg-white rounded-[10px] border border-[#110028]">
                    <div className="w-[30px] h-[30px] rounded-full overflow-hidden relative flex-shrink-0">
                        <Image
                            src="https://i.pravatar.cc/150?img=11"
                            alt="User"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <span className="text-sm font-medium text-[#110028]">James</span>
                </div>

                {/* Toggle Switch */}
                <div className="flex items-center gap-3">
                    <span className={`text-sm font-medium ${!isOnline ? "text-[#110028] font-bold" : "text-gray-400"}`}>Offline</span>
                    <div
                        className={`w-14 h-7 rounded-full p-1 cursor-pointer flex items-center transition-colors ${isOnline ? "bg-green-500" : "bg-[#8E8E93]"}`}
                        onClick={toggleStatus}
                    >
                        <div
                            className={`w-5 h-5 bg-[#110028] rounded-full shadow-md transform transition-transform ${isOnline ? "translate-x-7 bg-white" : "translate-x-0"}`}
                        />
                    </div>
                    <span className={`text-sm font-medium ${isOnline ? "text-[#110028] font-bold" : "text-gray-400"}`}>Online</span>
                </div>
            </div>
        </div>
    );
}
