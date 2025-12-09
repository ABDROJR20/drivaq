"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export default function DriverLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen w-full bg-[#E0E7FF] font-sans">
            <Sidebar />
            {/* Main Content */}
            <div className="flex-1 p-8 overflow-y-auto">
                <Header />
                {children}
            </div>
        </div>
    );
}
