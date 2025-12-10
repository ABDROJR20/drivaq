"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { useState } from "react";

export default function DriverLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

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
