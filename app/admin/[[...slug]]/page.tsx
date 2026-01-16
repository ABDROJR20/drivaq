"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/components/UserContext";

export default function AdminCatchAll() {
    const router = useRouter();
    const { user, loading } = useUser();

    useEffect(() => {
        if (!loading) {
            if (user && user.role === 'admin') {
                router.replace("/admin/dashboard");
            } else {
                router.replace("/admin/auth/login");
            }
        }
    }, [user, loading, router]);

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#E0E7FF] dark:bg-[#0a0a0a]">
            <div className="w-12 h-12 border-4 border-[#5D7DF3] border-t-transparent rounded-full animate-spin"></div>
        </div>
    );
}
