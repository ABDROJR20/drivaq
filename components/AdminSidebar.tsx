"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useUser } from "@/components/UserContext";

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

export default function AdminSidebar({ isOpen, onClose }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const { logout } = useUser();

    const isActive = (path: string) => pathname === path;

    const handleNavigation = (path: string) => {
        router.push(path);
        if (onClose) onClose();
    };

    const menuItems = [
        {
            name: "Admin dashboard",
            path: "/admin/dashboard",
            icon: "/Assets/mage_dashboard-fill.png"
        },
        {
            name: "Driver Management",
            path: "/admin/driver-management",
            icon: "/Assets/tabler_car.png"
        },
        {
            name: "Customer Management",
            path: "/admin/customer-management",
            icon: "/Assets/admin user.png"
        },
        {
            name: "Jobs Management",
            path: "/admin/jobs-management",
            icon: "/Assets/file report.png"
        },
        {
            name: "Subscription Management",
            path: "/admin/subscription-management",
            icon: "/Assets/subscription.png"
        },
        {
            name: "Pricing Settings",
            path: "/admin/pricing",
            icon: "/Assets/uil_setting.png"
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
                fixed inset-y-0 left-0 z-50 w-80 bg-[#110028] dark:bg-[#050505] text-white flex flex-col font-sans transition-all duration-300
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


                <div className="relative z-10 flex flex-col h-full p-6">

                    <div className="relative w-40 h-12 mb-12 mx-auto shrink-0">
                        <Image
                            src="/Assets/Drivaq_Logo-White 1.png"
                            alt="Drivaq"
                            fill
                            className="object-contain"
                        />
                    </div>

                    <div className="flex-1 overflow-y-auto custom-scrollbar min-h-0 flex flex-col">
                        <nav className="space-y-2">
                            {menuItems.map((item) => (
                                <div key={item.path} onClick={() => handleNavigation(item.path)}>
                                    <div
                                        className={`flex items-center gap-4 px-4 py-4 rounded-xl cursor-pointer transition-all group ${isActive(item.path)
                                            ? "bg-white dark:bg-white/20 text-[#110028] dark:text-white shadow-lg"
                                            : "text-white/80 hover:text-white hover:bg-white/10"
                                            }`}
                                    >
                                        <div className="relative w-6 h-6 flex-shrink-0">
                                            <Image
                                                src={item.icon}
                                                alt={item.name}
                                                fill
                                                className={`object-contain transition-all opacity-100 ${isActive(item.path) ? "brightness-0 dark:brightness-0 dark:invert" : "brightness-0 invert"}`}
                                                unoptimized
                                            />
                                        </div>
                                        <span className={`text-[15px] whitespace-nowrap ${isActive(item.path) ? "font-bold" : "font-medium"}`}>
                                            {item.name}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </nav>


                        <div className="mt-auto pt-6 border-t border-white/10 mx-4 shrink-0">
                            <button
                                onClick={() => { logout(); router.push('/admin/auth/login'); }}
                                className="flex items-center gap-4 text-white/80 hover:text-white transition-colors w-full group cursor-pointer"
                            >
                                <div className="relative w-6 h-6">
                                    <Image
                                        src="/Assets/logout.png"
                                        alt="Logout"
                                        fill
                                        className="object-contain brightness-0 invert-[1]"
                                    />
                                </div>
                                <span className="font-medium text-[15px]">Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
