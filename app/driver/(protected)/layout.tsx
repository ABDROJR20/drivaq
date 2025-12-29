"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { useState, useEffect } from "react";
import { useUser } from "@/components/UserContext";
import { useRouter } from "next/navigation";

export default function DriverLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { user, loading } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!user) {
                router.push('/driver/auth/login');
            } else if (user.role !== 'driver') {
                // Optional: redirect strict role check, though login might handle it.
                // For now, strict login check is key.
                // router.push('/driver/auth/login'); // Or unauthorized page
            }
        }
    }, [user, loading, router]);

    if (loading) {
        return <div className="h-screen w-full flex items-center justify-center bg-[#E0E7FF] text-[#110028]">Loading...</div>;
    }

    if (!user) return null;

    return (
        <div className="flex h-screen w-full bg-[#E0E7FF] font-sans overflow-hidden">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            {/* Main Content */}
            <div className="flex-1 p-4 lg:p-8 overflow-y-auto w-full h-full">
                <Header onMenuClick={() => setSidebarOpen(true)} showStatusToggle={true} />
                {children}
            </div>
        </div>
    );
}
