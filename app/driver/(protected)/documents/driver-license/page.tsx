"use client";

import { useRouter } from "next/navigation";
import { FaChevronLeft, FaCamera } from "react-icons/fa";

export default function DriverLicensePage() {
    const router = useRouter();

    return (
        <div className="w-full max-w-4xl mx-auto py-2 font-sans">

            <div className="mb-4">
                <button
                    onClick={() => router.back()}
                    className="w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors"
                >
                    <FaChevronLeft />
                </button>
            </div>

            <h1 className="text-xl md:text-3xl font-bold text-black mb-4 text-center">
                Valid UK Driver’s License
            </h1>

            <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-8">
                <div className="flex flex-col items-center gap-2 w-full max-w-[280px] md:max-w-sm">
                    <span className="text-black font-bold text-sm">Driving License- Front Side</span>
                    <div className="w-full aspect-[1.6/1] bg-black rounded-3xl flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
                        <FaCamera className="text-white text-3xl md:text-4xl" />
                    </div>
                </div>

                <div className="flex flex-col items-center gap-2 w-full max-w-[280px] md:max-w-sm">
                    <span className="text-black font-bold text-sm">Driving License- Back Side</span>
                    <div className="w-full aspect-[1.6/1] bg-black rounded-3xl flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
                        <FaCamera className="text-white text-3xl md:text-4xl" />
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center w-full max-w-[280px] md:max-w-sm mx-auto">
                <button className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 md:py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all">
                    Upload from Camera
                </button>
            </div>
        </div>
    );
}
