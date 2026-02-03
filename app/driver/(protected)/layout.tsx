"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { useState, useEffect } from "react";
import { useUser } from "@/components/UserContext";
import { useRouter, usePathname } from "next/navigation";
import { DriverSearchProvider } from "@/components/DriverSearchContext";
import { Toaster } from "react-hot-toast";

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

    const isOnboarding = !loading && user && !user.isVerified && user.status !== 'rejected';

    useEffect(() => {
        if (!loading) {
            if (!user || user.role !== 'driver') {
                router.push('/driver/auth/login');
                return;
            }

            // Enforce Onboarding Flow for Unverified Drivers
            if (!user.isVerified && user.status !== 'rejected') {
                // Check if ALL mandatory documents are uploaded
                // We strictly require a URL (uploaded file) or an 'approved' status.
                // Merely 'pending' status without a URL is not enough (avoids backend default-state issues).
                const docs = user.documents || {};
                const checkDoc = (doc: any) => {
                    return doc && ((doc.url || doc.frontUrl) || doc.status === 'approved');
                };

                const hasDocuments = (
                    checkDoc(docs.driverLicense) &&
                    checkDoc(docs.insurance) &&
                    checkDoc(docs.v5c) &&
                    checkDoc(docs.proofOfAddress)
                );

                // Check for vehicle details
                const hasVehicleDetails = user.vehicleDetails && (
                    user.vehicleDetails.regNumber &&
                    user.vehicleDetails.carModel // changed from 'make' to 'carModel' to match vehicle page logic
                );

                // 1. Missing Documents -> Redirect to Documents
                if (!hasDocuments) {
                    // Allow access to documents pages
                    if (!pathname?.startsWith('/driver/documents')) {
                        router.push('/driver/documents');
                    }
                }
                // 2. Missing Vehicle -> Redirect to Vehicle
                else if (!hasVehicleDetails) {
                    if (!pathname?.startsWith('/driver/vehicle')) {
                        router.push('/driver/vehicle');
                    }
                }
                // 3. Document & Vehicle DONE -> Redirect to Approval
                else {
                    if (pathname !== '/driver/approval') {
                        router.push('/driver/approval');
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

    if (isOnboarding) {
        return (
            <DriverSearchProvider>
                <NotificationProvider>
                    <div className="min-h-screen w-full bg-[#E0E7FF] dark:bg-[#0a0a0a] font-sans text-[#110028] dark:text-gray-100 overflow-y-auto">
                        {/* No Sidebar or Header for Onboarding */}
                        <div className="w-full min-h-screen">
                            {children}
                        </div>
                    </div>
                </NotificationProvider>
            </DriverSearchProvider>
        );
    }

    return (
        <DriverSearchProvider>
            <NotificationProvider>
                <div className="flex h-screen w-full bg-[#E0E7FF] dark:bg-[#0a0a0a] font-sans overflow-hidden text-[#110028] dark:text-gray-100">
                    <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                    {/* Main Content */}
                    <div className="flex-1 p-4 lg:p-8 overflow-y-auto w-full h-full">
                        <Toaster
                            position="top-right"
                            toastOptions={{
                                style: {
                                    background: '#110028',
                                    color: '#fff',
                                    border: '1px solid #5D7DF3',
                                    padding: '16px',
                                    borderRadius: '12px',
                                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
                                    fontSize: '14px',
                                },
                                success: {
                                    iconTheme: {
                                        primary: '#5D7DF3',
                                        secondary: '#fff',
                                    },
                                },
                                error: {
                                    iconTheme: {
                                        primary: '#EF4444',
                                        secondary: '#fff',
                                    },
                                    style: {
                                        border: '1px solid #EF4444',
                                    }
                                },
                            }}
                        />
                        <Header onMenuClick={() => setSidebarOpen(true)} showStatusToggle={true} />
                        {children}
                    </div>
                </div>
            </NotificationProvider>
        </DriverSearchProvider>
    );
}
