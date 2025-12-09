"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminSidebar() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <div className="w-64 flex-shrink-0 relative bg-[#110028] text-white flex flex-col">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/Assets/Background.png"
                    alt="Background"
                    fill
                    className="object-cover opacity-50"
                />
            </div>

            {/* Sidebar Content */}
            <div className="relative z-10 flex flex-col h-full p-6">
                {/* Logo */}
                <div className="relative w-32 h-10 mb-12 mx-auto">
                    <Image
                        src="/Assets/Drivaq_Logo-White 1.png"
                        alt="Drivaq"
                        fill
                        className="object-contain"
                    />
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-4">
                    <Link href="/admin/dashboard">
                        <div
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors ${isActive("/admin/dashboard")
                                ? "bg-white text-[#110028] shadow-lg"
                                : "text-white/70 hover:text-white hover:bg-white/10"
                                }`}
                        >
                            <div className="relative w-5 h-5">
                                <Image
                                    src="/Assets/mage_dashboard-fill.png"
                                    alt="Dashboard"
                                    fill
                                    className={`object-contain ${isActive("/admin/dashboard") ? "" : "invert opacity-70"}`}
                                />
                            </div>
                            <span className={`text-sm ${isActive("/admin/dashboard") ? "font-bold" : "font-medium"}`}>
                                Dashboard
                            </span>
                        </div>
                    </Link>

                    {/* Add more admin links here later */}

                </nav>

                {/* Logout */}
                <div className="mt-auto pt-6 border-t border-white/10">
                    <button className="flex items-center gap-3 px-4 py-2 text-white/70 hover:text-white transition-colors w-full">
                        <div className="relative w-5 h-5">
                            <Image
                                src="/Assets/logout.png"
                                alt="Logout"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
