"use client";

import CustomerSidebar from "@/components/CustomerSidebar";
import Header from "@/components/Header";

export default function CustomerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen w-full bg-[#E0E7FF] font-sans">
            <CustomerSidebar />
            {/* Main Content */}
            <div className="flex-1 p-8 overflow-y-auto">
                <Header />
                {children}
            </div>
        </div>
    );
}
