"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { FaChevronDown, FaChevronUp, FaRoute, FaCrown, FaPoundSign } from "react-icons/fa";
import { BsInfoCircle, BsChatDots } from "react-icons/bs";
import { useUser } from "@/components/UserContext";
import { useNotifications } from "@/components/NotificationProvider";

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

interface NavItem {
    name: string;
    path?: string;
    icon?: string;
    iconComponent?: React.ReactNode;
    children?: NavItem[];
    isButton?: boolean;
    badge?: number;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, logout } = useUser();
    const { chatUnreadCount } = useNotifications();
    const [expandedItems, setExpandedItems] = useState<string[]>([]);

    const toggleExpand = (name: string) => {
        setExpandedItems(prev =>
            prev.includes(name)
                ? prev.filter(item => item !== name)
                : [...prev, name]
        );
    };

    const isActive = (path?: string) => path ? pathname === path : false;

    const handleNavigation = (path?: string) => {
        if (path) {
            router.push(path);
            if (onClose) onClose();
        }
    };

    const navItems: NavItem[] = [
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
            name: "Active Jobs",
            path: "/driver/active-jobs",
            icon: "/Assets/tabler_car.png",
        },
        {
            name: "Chat",
            path: "/driver/chat",
            iconComponent: <BsChatDots className="text-xl" />,
            badge: chatUnreadCount
        },
        {
            name: "Earnings",
            path: "/driver/earnings",
            // icon: "/Assets/iconoir_dollar.svg", // Using an existing wallet-like icon path if found, or simple dollar icon
            iconComponent: <FaPoundSign className="text-xl" />,
        },
        {
            name: "Subscription",
            path: "/driver/subscription",
            iconComponent: <FaCrown className="text-xl" />,
        },
        {
            name: "Help",
            iconComponent: <BsInfoCircle className="text-xl" />,
            children: [
                {
                    name: "How Drivaq Works",
                    path: "/driver/how-it-works",
                    icon: "/Assets/guard.png",
                },
                {
                    name: "Customer Support",
                    path: "/driver/contact",
                    icon: "/Assets/phone.png",
                }
            ]
        },
        {
            name: "Planned Routes",
            path: "/driver/planned-routes",
            iconComponent: <FaRoute className="text-xl" />,
            children: [
                {
                    name: "+ Add New Route",
                    path: "/driver/planned-routes/add",
                    icon: "", // No icon shown in screenshot for this button, seemingly 
                }
            ]
        },
        {
            name: "My Account",
            path: "/driver/profile",
            icon: "/Assets/user.png",
        },
        {
            name: "Terms & Conditions",
            path: "/terms",
            iconComponent: <BsInfoCircle className="text-xl" />, // Using Info icon for T&C
        },
        {
            name: "FAQ",
            path: "/driver/faq",
            icon: "/Assets/faq.png",
        },
        // {
        //     name: "Waiting List",
        //     path: "/driver/waiting-list",
        //     iconComponent: <FaClipboardList className="text-xl" />,
        // },
    ];

    return (
        <>

            <div
                className={`fixed inset-0 z-55 bg-black/50 transition-opacity lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />


            <div className={`
                fixed inset-y-0 left-0 z-60 w-72 bg-[#110028] dark:bg-[#050505] text-white flex flex-col transition-all duration-300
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

                    <div className="relative w-full h-10 mb-6 mx-auto shrink-0">
                        <Image
                            src="/Assets/Drivaq_Logo-White 1.png"
                            alt="Drivaq"
                            fill
                            className="object-contain"
                        />
                    </div>

                    <div className="flex-1 overflow-y-auto custom-scrollbar min-h-0 flex flex-col">
                        <nav className="space-y-2">
                            {navItems.map((item) => (
                                <div key={item.name}>
                                    {item.children ? (
                                        // Collapsible Item
                                        <div className="space-y-2">
                                            <div
                                                onClick={() => {
                                                    toggleExpand(item.name);
                                                    handleNavigation(item.path);
                                                }}
                                                className={`flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition-colors ${item.path && isActive(item.path)
                                                    ? "bg-[#EBEFFF] dark:bg-white/20 text-[#110028] dark:text-white"
                                                    : "text-white/70 hover:text-white hover:bg-white/10"
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="relative w-5 h-5 flex items-center justify-center">
                                                        {item.icon ? (
                                                            <Image
                                                                src={item.icon}
                                                                alt={item.name}
                                                                fill
                                                                className={`object-contain ${item.path && isActive(item.path) ? "brightness-0 dark:brightness-0 dark:invert" : "brightness-0 invert"}`}
                                                            />
                                                        ) : item.iconComponent ? (
                                                            <span className={item.path && isActive(item.path) ? "text-[#110028] dark:text-white" : "text-white"}>
                                                                {item.iconComponent}
                                                            </span>
                                                        ) : null}
                                                    </div>
                                                    <span className="font-bold text-sm">
                                                        {item.name}
                                                    </span>
                                                </div>
                                                {expandedItems.includes(item.name) ? <FaChevronUp className="text-xs" /> : <FaChevronDown className="text-xs" />}
                                            </div>

                                            {/* Dropdown Content */}
                                            {expandedItems.includes(item.name) && (
                                                <div className="pl-4 pr-1 space-y-3 pt-2 pb-4">
                                                    {item.children.map((child, idx) => (
                                                        <div key={idx}>
                                                            <div onClick={() => handleNavigation(child.path)}>
                                                                <div className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors ${isActive(child.path)
                                                                    ? "bg-[#5D7DF3] text-white font-bold shadow-sm"
                                                                    : "text-white/70 hover:text-white hover:bg-white/10 font-medium"
                                                                    }`}>
                                                                    {child.icon ? (
                                                                        <div className="relative w-5 h-5">
                                                                            <Image
                                                                                src={child.icon}
                                                                                alt=""
                                                                                fill
                                                                                className={`object-contain ${isActive(child.path) ? "brightness-0 invert" : "brightness-0 invert"}`}
                                                                            />
                                                                        </div>
                                                                    ) : (
                                                                        <div className="w-5" /> // spacer
                                                                    )}
                                                                    <span className="text-sm">{child.name}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        // Regular Item
                                        <div onClick={() => handleNavigation(item.path)}>
                                            <div
                                                className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors ${isActive(item.path)
                                                    ? "bg-white dark:bg-white/20 text-[#110028] dark:text-white shadow-lg"
                                                    : "text-white/70 hover:text-white hover:bg-white/10"
                                                    }`}
                                            >
                                                <div className="flex items-center justify-center min-w-[20px] w-5 h-5">
                                                    {item.icon ? (
                                                        <Image
                                                            src={item.icon}
                                                            alt={item.name}
                                                            width={20}
                                                            height={20}
                                                            className={`object-contain ${isActive(item.path) ? "brightness-0 dark:brightness-0 dark:invert" : "brightness-0 invert"}`}
                                                        />
                                                    ) : item.iconComponent ? (
                                                        <span className={`block w-5 text-center ${isActive(item.path) ? "text-[#110028] dark:text-white" : "text-white"}`}>
                                                            {item.iconComponent}
                                                        </span>
                                                    ) : null}
                                                </div>
                                                <span className={`text-sm flex-1 ${isActive(item.path) ? "font-bold" : "font-medium"}`}>
                                                    {item.name}
                                                </span>
                                                {item.badge && item.badge > 0 ? (
                                                    <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                                                        {item.badge}
                                                    </span>
                                                ) : null}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </nav>

                        <div className="mt-auto pt-6 border-t border-white/10 shrink-0">
                            <button
                                onClick={() => { logout(); router.push('/driver/auth/login'); }}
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
            </div>
        </>
    );
}
