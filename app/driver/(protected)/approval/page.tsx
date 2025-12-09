"use client";

import { useRouter } from "next/navigation";
import { FaChevronLeft } from "react-icons/fa";

export default function ApprovalPage() {
    const router = useRouter();

    return (
        <div className="min-h-screen w-full bg-[#E0E7FF] p-6 font-sans relative flex flex-col items-center justify-center">

            {/* Back Button */}
            <button
                onClick={() => router.back()}
                className="absolute top-6 left-6 w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors z-10"
            >
                <FaChevronLeft />
            </button>

            {/* Content Container */}
            <div className="text-center max-w-md px-4">

                {/* Title */}
                <h1 className="text-3xl font-bold text-black mb-2">
                    Approval in process
                </h1>

                {/* Subtitle */}
                <p className="text-gray-600 text-sm mb-16">
                    We're Reviewing your documents
                </p>

                {/* Body Text */}
                <p className="text-black text-lg leading-relaxed mb-20">
                    Please be patience , We’ll notify<br />
                    you as soon as your process<br />
                    complete.
                </p>

                {/* Help Button */}
                <button className="w-48 bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-600/20 transition-all text-sm">
                    Need Help ?
                </button>

            </div>

        </div>
    );
}
