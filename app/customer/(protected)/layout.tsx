"use client";

import CustomerSidebar from "@/components/CustomerSidebar";
import Header from "@/components/Header";
import { useState, useEffect } from "react";
import { useUser } from "@/components/UserContext";
import { useRouter } from "next/navigation";
import { Toaster } from "react-hot-toast";
import { CustomerSearchProvider } from "@/components/CustomerSearchContext";

import { NotificationProvider } from "@/components/NotificationProvider";

export default function CustomerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const { user, loading } = useUser();
    const router = useRouter();

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!loading) {
            if (!user || user.role !== 'customer') {
                router.push('/customer/auth/login');
            }
        }
    }, [user, loading, router]);

    // Prevent hydration mismatch by not rendering until mounted on client
    if (!isMounted) return null;

    if (loading) {
        return (
            <div className="min-h-screen w-full flex items-center justify-center bg-[#E0E7FF] dark:bg-[#0a0a0a] transition-colors">
                <div className="w-12 h-12 border-4 border-[#5D7DF3] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!user) return null;

    return (
        <CustomerSearchProvider>
            <NotificationProvider>
                <div className="flex min-h-screen w-full bg-[#E0E7FF] dark:bg-[#0a0a0a] font-sans text-[#110028] dark:text-gray-100">
                    <CustomerSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

                    <div className="flex-1 p-4 lg:p-8 min-w-0 flex flex-col">
                        <Header onMenuClick={() => setSidebarOpen(true)} />
                        <main className="flex-1 flex flex-col min-h-0">
                            {children}
                        </main>
                    </div>
                </div>
            </NotificationProvider>
        </CustomerSearchProvider>
    );
}
