"use client";

import CustomerSidebar from "@/components/CustomerSidebar";
import Header from "@/components/Header";
import { useState } from "react";

export default function CustomerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen w-full bg-[#E0E7FF] font-sans">
            <CustomerSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="flex-1 p-4 lg:p-8 overflow-y-auto w-full">
                <Header onMenuClick={() => setSidebarOpen(true)} />
                {children}
            </div>
        </div>
    );
}
