"use client";

import { useRouter } from "next/navigation";
import { FaChevronLeft } from "react-icons/fa";
import { useEffect } from "react";
import { useUser } from "@/components/UserContext";
import { toast } from "react-hot-toast";

export default function ApprovalPage() {
    const router = useRouter();
    const { user, logout } = useUser();

    useEffect(() => {
        if (!user?.email) return;

        // Poll for approval status
        const interval = setInterval(async () => {
            try {
                const res = await fetch(`/api/driver/profile?email=${user.email}`);
                if (res.ok) {
                    const data = await res.json();
                    const updatedUser = data.user;

                    // If user becomes approved
                    if (updatedUser && (updatedUser.status === 'approved' || updatedUser.isVerified)) {
                        clearInterval(interval);
                        toast.success("Congratulations! Your account has been approved. Please login to continue.", { duration: 5000 });

                        // Force logout and redirect to login as requested
                        setTimeout(() => {
                            logout();
                            router.push('/driver/auth/login');
                        }, 2000);
                    }
                    if (updatedUser?.status === 'rejected') {
                        clearInterval(interval);
                        // If rejected, maybe refresh to show rejection UI or redirect out
                        // Currently staying on approval page might be confusing if UI doesn't handle rejection state well.
                        // But for now, user asked about approval flow. 
                        // Check documents page handles rejection well, so maybe redirect there?
                        // Or just let them see status if this page supports it. This page is static "In Process".
                        // We'll let them stay for now or the user might handle manual refresh.
                    }
                }
            } catch (error) {
                console.error("Polling error:", error);
            }
        }, 5000); // Poll every 5 seconds

        return () => clearInterval(interval);
    }, [user, logout, router]);

    return (
        <div className="fixed inset-0 bg-[#E8E8FF] z-50 flex flex-col items-center justify-center font-sans overflow-hidden">
            <div className="absolute top-8 left-8">
                <button
                    onClick={() => router.back()}
                    className="w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors"
                >
                    <FaChevronLeft />
                </button>
            </div>

            <div className="flex flex-col items-center text-center px-4 max-w-lg">
                <h1 className="text-3xl md:text-4xl font-bold text-[#110028] mb-2">
                    Approval in process
                </h1>

                <p className="text-[#110028] text-sm md:text-base font-medium mb-12">
                    We're Reviewing your documents
                </p>

                <p className="text-[#110028] text-lg md:text-xl leading-relaxed mb-16 max-w-xs md:max-w-md">
                    Please be patient, We'll notify you as soon as your process is complete.
                </p>

                <button
                    onClick={() => router.push('/driver/how-it-works')}
                    className="w-56 bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all text-sm uppercase tracking-wide"
                >
                    Need Help ?
                </button>
            </div>
        </div>
    );
}
