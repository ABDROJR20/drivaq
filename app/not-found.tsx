"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";


export default function NotFound() {
    const pathname = usePathname();
    const router = useRouter();
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        if (pathname) {
            const lowerPath = pathname.toLowerCase();

            // Smart redirects for common typos or plurals
            if (lowerPath.includes("driver") || lowerPath.includes("drver")) {
                router.replace("/driver");
                return;
            }
            if (lowerPath.includes("customer") || lowerPath.includes("custmer") || lowerPath.includes("client")) {
                router.replace("/customer");
                return;
            }
            if (lowerPath.includes("admin") || lowerPath.includes("manger")) {
                router.replace("/admin");
                return;
            }
        }
        setChecking(false);
    }, [pathname, router]);

    if (checking) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#E0E7FF] dark:bg-[#0a0a0a]">
                <div className="w-12 h-12 border-4 border-[#5D7DF3] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-[#0a0a0a] text-[#110028] dark:text-gray-100 px-4">
            <h1 className="text-6xl font-bold mb-4 text-[#5D7DF3]">404</h1>
            <h2 className="text-2xl font-semibold mb-6">Page Not Found</h2>
            <p className="mb-8 text-center max-w-md text-gray-600 dark:text-gray-400">
                We couldn't find the page you were looking for. It seems the link is incorrect or the page has been moved.
            </p>
            <Link href="/">
                <button className="bg-[#5D7DF3] hover:bg-[#4a63c2] text-white px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl">
                    Return Home
                </button>
            </Link>
        </div>
    );
}
