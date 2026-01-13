"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { useState, useEffect } from "react";
import { useUser } from "@/components/UserContext";
import { useRouter, usePathname } from "next/navigation";
import { DriverSearchProvider } from "@/components/DriverSearchContext";

import { NotificationProvider } from "@/components/NotificationProvider";

export default function DriverLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { user, loading } = useUser();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!loading) {
            if (!user || user.role !== 'driver') {
                router.push('/driver/auth/login');
                return;
            }

            // Enforce Onboarding Flow for Unverified Drivers
            if (!user.isVerified && user.status !== 'rejected') {
                // Check if profile is complete (Documents + Vehicle)
                const hasDocuments = user.documents && (
                    user.documents.driverLicense?.status === 'pending' ||
                    user.documents.driverLicense?.frontUrl ||
                    user.documents.insurance?.url
                );

                // Check for vehicle details
                const hasVehicleDetails = user.vehicleDetails && (
                    user.vehicleDetails.regNumber ||
                    user.vehicleDetails.carModel
                );

                const isProfileComplete = hasDocuments && hasVehicleDetails;

                // 1. Profile Complete (Pending Review) -> Lock to Approval Page
                if (isProfileComplete) {
                    if (pathname !== '/driver/approval') {
                        router.push('/driver/approval');
                    }
                }
                // 2. Profile Incomplete -> Lock to Profile/Documents/Vehicle
                else {
                    const allowedPaths = [
                        '/driver/profile',
                        '/driver/documents',
                        '/driver/documents/driver-license',
                        '/driver/documents/insurance',
                        '/driver/documents/mot',
                        '/driver/documents/v5c',
                        '/driver/documents/proof-of-address',
                        '/driver/documents/right-to-work',
                        '/driver/vehicle'
                    ];

                    // Allow sub-paths handling (simple startsWith check)
                    const isAllowed = allowedPaths.some(path => pathname === path || pathname?.startsWith(path + '/'));

                    if (!isAllowed) {
                        router.push('/driver/profile');
                    }
                }
            } else {
                // If Verified, prevent access to Approval page
                if (pathname === '/driver/approval') {
                    router.replace('/driver/dashboard');
                }
            }
        }
    }, [user, loading, router, pathname]);

    if (loading) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-[#E0E7FF] dark:bg-[#0a0a0a]">
                <div className="w-12 h-12 border-4 border-[#5D7DF3] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!user) return null;

    return (
        <DriverSearchProvider>
            <NotificationProvider>
                <div className="flex h-screen w-full bg-[#E0E7FF] dark:bg-[#0a0a0a] font-sans overflow-hidden text-[#110028] dark:text-gray-100">
                    <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                    {/* Main Content */}
                    <div className="flex-1 p-4 lg:p-8 overflow-y-auto w-full h-full">
                        <Header onMenuClick={() => setSidebarOpen(true)} showStatusToggle={true} />
                        {children}
                    </div>
                </div>
            </NotificationProvider>
        </DriverSearchProvider>
    );
}
