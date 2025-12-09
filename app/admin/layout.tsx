"use client";

import AdminSidebar from "@/components/AdminSidebar";
import Header from "@/components/Header";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen w-full bg-[#E0E7FF] font-sans">
            <AdminSidebar />
            {/* Main Content */}
            <div className="flex-1 p-8 overflow-y-auto">
                <Header />
                {children}
            </div>
        </div>
    );
}
