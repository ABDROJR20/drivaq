"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    const navItems = [
        {
            name: "Dashboard",
            path: "/driver/dashboard",
            icon: "/Assets/mage_dashboard-fill.png",
        },
        {
            name: "Job search",
            path: "/driver/job-search",
            icon: "/Assets/user.png",
        },
        {
            name: "Active Rides",
            path: "/driver/active-rides",
            icon: "/Assets/tabler_car.png",
        },
        {
            name: "Vehicle",
            path: "/driver/vehicle",
            icon: "/Assets/vehicle.png",
        },
        {
            name: "Documents",
            path: "/driver/documents",
            icon: "/Assets/file report.png",
        },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            {/* Sidebar */}
            <div className={`
                fixed inset-y-0 left-0 z-50 w-64 bg-[#110028] text-white flex flex-col transition-transform duration-300
                lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:shrink-0
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>

                <div className="absolute inset-0 z-0">
                    <Image
                        src="/Assets/Background.png"
                        alt="Background"
                        fill
                        className="object-cover opacity-50"
                    />
                </div>


                <div className="relative z-10 flex flex-col h-full p-6 pb-32 lg:pb-6 overflow-y-auto custom-scrollbar">

                    <div className="relative w-32 h-10 mb-12 mx-auto">
                        <Image
                            src="/Assets/Drivaq_Logo-White 1.png"
                            alt="Drivaq"
                            fill
                            className="object-contain"
                        />
                    </div>


                    <nav className="flex-1 space-y-4">
                        {navItems.map((item) => (
                            <Link key={item.path} href={item.path}>
                                <div
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors ${isActive(item.path)
                                        ? "bg-white text-[#110028] shadow-lg"
                                        : "text-white/70 hover:text-white hover:bg-white/10"
                                        }`}
                                >
                                    <div className="relative w-5 h-5">
                                        <Image
                                            src={item.icon}
                                            alt={item.name}
                                            fill
                                            className={`object-contain ${isActive(item.path) ? "brightness-0" : "brightness-0 invert"}`}
                                        />
                                    </div>
                                    <span className={`text-sm ${isActive(item.path) ? "font-bold" : "font-medium"}`}>
                                        {item.name}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </nav>


                    <div className="mt-auto pt-6 border-t border-white/10 mb-16 lg:mb-0">
                        <button
                            onClick={() => window.location.href = '/driver/auth/login'}
                            className="flex items-center gap-3 px-4 py-2 text-white/70 hover:text-white transition-colors w-full cursor-pointer"
                        >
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
        </>
    );
}
