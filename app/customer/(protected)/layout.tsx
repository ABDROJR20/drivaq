"use client";

import CustomerSidebar from "@/components/CustomerSidebar";
import Header from "@/components/Header";
import { useState, useEffect } from "react";
import { useUser } from "@/components/UserContext";
import { useRouter } from "next/navigation";

export default function CustomerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { user, loading } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/customer/auth/login');
        }
    }, [user, loading, router]);

    if (loading) {
        return <div className="min-h-screen w-full flex items-center justify-center bg-[#E0E7FF] text-[#110028]">Loading...</div>;
    }

    if (!user) return null;

    return (
        <div className="flex min-h-screen w-full bg-[#E0E7FF] font-sans">
            <CustomerSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="flex-1 p-4 lg:p-8 min-w-0 flex flex-col">
                <Header onMenuClick={() => setSidebarOpen(true)} />
                <main className="flex-1 flex flex-col min-h-0">
                    {children}
                </main>
            </div>
        </div>
    );
}
