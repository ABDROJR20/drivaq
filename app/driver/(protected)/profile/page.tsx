"use client";

import Image from "next/image";
import { FaMapMarkerAlt, FaChevronRight, FaCheck } from "react-icons/fa";
import { useUser } from "@/components/UserContext";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const { user, updateUser } = useUser();
    const [name, setName] = useState(user.name);
    const [loading, setLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const router = useRouter();

    useEffect(() => {
        setName(user.name);
    }, [user.name]);

    const handleSave = async () => {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));

        updateUser({ name });
        setLoading(false);
        setShowSuccess(true);

        // Hide modal automatically after 2 seconds
        setTimeout(() => setShowSuccess(false), 2000);
    };

    const menuItems = [
        { label: "Email", href: null },
        { label: "Documents", href: "/driver/documents" },
        { label: "Vehicle Details", href: "/driver/vehicle" },
        // { label: "Referral", href: null },
        // { label: "Account Details", href: null },
        // { label: "Invite Friend", href: null },
        { label: "Support", href: "/driver/how-it-works" }
    ];

    return (
        <div className="min-h-screen w-full bg-[#E0E7FF] flex items-center justify-center p-4 font-sans relative">

            {/* Success Modal */}
            {showSuccess && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-3xl p-8 flex flex-col items-center shadow-2xl transform scale-100 animate-in zoom-in-95 duration-200 w-80">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4 text-green-500">
                            <FaCheck className="text-3xl" />
                        </div>
                        <h3 className="text-xl font-bold text-[#110028] mb-2">Success!</h3>
                        <p className="text-gray-500 text-center mb-6 text-sm">Profile details updated successfully.</p>
                        <button
                            onClick={() => setShowSuccess(false)}
                            className="bg-[#5D7DF3] text-white font-bold py-2.5 px-8 rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                        >
                            Awesome
                        </button>
                    </div>
                </div>
            )}

            <div className={`w-full max-w-md flex flex-col items-center bg-white/50 backdrop-blur-sm p-8 rounded-3xl shadow-sm transition-all duration-300 ${showSuccess ? 'blur-sm scale-[0.98]' : ''}`}>


                <div className="relative w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-white shadow-lg">
                    <Image
                        src={user.avatar}
                        alt="Profile"
                        fill
                        className="object-cover"
                    />
                </div>


                <div className="w-full mb-8">
                    <label className="block text-sm font-bold text-gray-700 mb-1 ml-1 text-center">Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full text-center text-2xl font-bold text-black bg-transparent border-b-2 border-transparent hover:border-gray-200 focus:border-[#5D7DF3] focus:outline-none transition-colors px-2 py-1"
                    />
                </div>

                <div className="flex items-center gap-2 text-gray-600 mb-12">
                    <FaMapMarkerAlt className="text-sm" />
                    <span className="text-sm font-medium">Manchester, UK</span>
                </div>


                <div className="w-full space-y-1 mb-12">
                    {menuItems.map((item, index) => (
                        <div
                            key={index}
                            className="group cursor-pointer"
                            onClick={() => item.href && router.push(item.href)}
                        >
                            <div className="flex justify-between items-center py-3 px-2">
                                <span className={`text-gray-700 font-medium text-sm ${item.href ? 'group-hover:text-[#5D7DF3] transition-colors' : ''}`}>{item.label}</span>
                                <FaChevronRight className={`text-black text-xs ${item.href ? 'group-hover:text-[#5D7DF3] transition-colors' : ''}`} />
                            </div>

                            <div className="h-[1px] w-full bg-[#5D7DF3]" />
                        </div>
                    ))}
                </div>


                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="w-48 bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-600/20 transition-all text-sm disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {loading ? "Saving..." : "Save Changes"}
                </button>

            </div>
        </div>
    );
}
