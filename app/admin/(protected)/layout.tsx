"use client";

import AdminSidebar from "@/components/AdminSidebar";
import Header from "@/components/Header";
import { useState, useEffect } from "react";
import { useUser } from "@/components/UserContext";
import { useRouter } from "next/navigation";
import { AdminSearchProvider } from "@/components/AdminSearchContext";

import { NotificationProvider } from "@/components/NotificationProvider";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { user, loading } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!user || user.role !== 'admin') {
                router.push('/admin/auth/login');
            }
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div className="min-h-screen w-full flex items-center justify-center bg-[#E0E7FF]">
                <div className="w-12 h-12 border-4 border-[#5D7DF3] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!user) return null;

    return (
        <NotificationProvider>
            <AdminSearchProvider>
                <div className="flex min-h-screen w-full bg-[#E0E7FF] dark:bg-[#0a0a0a] font-sans text-[#110028] dark:text-gray-100">
                    <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

                    <div className="flex-1 p-4 lg:p-8 overflow-y-auto w-full">
                        <Header onMenuClick={() => setSidebarOpen(true)} />
                        {children}
                    </div>
                </div>
            </AdminSearchProvider>
        </NotificationProvider>
    );
}
