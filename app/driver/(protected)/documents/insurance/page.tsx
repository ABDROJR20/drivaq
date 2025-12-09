"use client";

import { useRouter } from "next/navigation";
import { FaChevronLeft, FaCamera } from "react-icons/fa";

export default function InsurancePage() {
    const router = useRouter();

    return (
        <div className="min-h-screen w-full bg-[#E0E7FF] p-6 font-sans relative flex flex-col items-center">

            {/* Back Button */}
            <button
                onClick={() => router.back()}
                className="absolute top-6 left-6 w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors z-10"
            >
                <FaChevronLeft />
            </button>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-bold text-black mt-20 mb-16 text-center">
                Valid UK Motor Insurance Certificate
            </h1>

            {/* Upload Area */}
            <div className="w-full max-w-md aspect-[1.6/1] bg-black rounded-3xl flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity mb-12 shadow-2xl">
                <FaCamera className="text-white text-5xl" />
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col items-center gap-8 w-full max-w-sm">

                {/* Circular Shutter Button
                <button className="w-16 h-16 rounded-full bg-[#5D7DF3] border-4 border-[#E0E7FF] ring-2 ring-[#5D7DF3] shadow-lg hover:scale-105 transition-transform flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#5D7DF3] border-2 border-white" />
                </button> */}

                {/* Upload Button */}
                <button className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all">
                    Upload from Camera
                </button>

            </div>

        </div>
    );
}
