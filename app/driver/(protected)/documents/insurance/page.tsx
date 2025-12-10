"use client";

import { useRouter } from "next/navigation";
import { FaChevronLeft, FaCamera } from "react-icons/fa";

export default function InsurancePage() {
    const router = useRouter();

    return (
        <div className="w-full max-w-4xl mx-auto py-6 font-sans">

            {/* Back Button */}
            <div className="mb-6">
                <button
                    onClick={() => router.back()}
                    className="w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors"
                >
                    <FaChevronLeft />
                </button>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-bold text-black mb-12 text-center max-w-xl mx-auto">
                Valid UK Motor Insurance Certificate
            </h1>

            {/* Upload Area */}
            <div className="flex flex-col items-center justify-center mb-12">
                <div className="w-full max-w-md aspect-[1.6/1] bg-black rounded-3xl flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity shadow-2xl">
                    <FaCamera className="text-white text-5xl" />
                </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col items-center gap-8 w-full max-w-sm mx-auto">
                {/* Upload Button */}
                <button className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all">
                    Upload from Camera
                </button>
            </div>

        </div>
    );
}
