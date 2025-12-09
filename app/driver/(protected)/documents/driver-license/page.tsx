"use client";

import { useRouter } from "next/navigation";
import { FaChevronLeft, FaCamera } from "react-icons/fa";

export default function DriverLicensePage() {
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
            <h1 className="text-2xl md:text-3xl font-bold text-black mt-16 mb-12 text-center">
                Valid UK Driver’s License
            </h1>

            {/* Upload Areas Container */}
            <div className="w-full max-w-4xl flex flex-col md:flex-row gap-8 justify-center items-center mb-12">

                {/* Front Side */}
                <div className="flex flex-col items-center gap-2 w-full max-w-sm">
                    <span className="text-black font-bold text-sm">Driving License- Front Side</span>
                    <div className="w-full aspect-[1.6/1] bg-black rounded-3xl flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
                        <FaCamera className="text-white text-4xl" />
                    </div>
                </div>

                {/* Back Side */}
                <div className="flex flex-col items-center gap-2 w-full max-w-sm">
                    <span className="text-black font-bold text-sm">Driving License- Back Side</span>
                    <div className="w-full aspect-[1.6/1] bg-black rounded-3xl flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
                        <FaCamera className="text-white text-4xl" />
                    </div>
                </div>

            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col items-center gap-6 w-full max-w-sm">

                {/* Upload Button */}
                <button className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all">
                    Upload from Camera
                </button>

            </div>

        </div>
    );
}
