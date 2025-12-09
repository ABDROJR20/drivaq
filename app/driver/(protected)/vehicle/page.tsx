"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { FaChevronLeft } from "react-icons/fa";

export default function VehiclePage() {
    const router = useRouter();

    const vehicleDetails = [
        { label: "Car Model", value: "2025" },
        { label: "Reg Number", value: "QVZQ37" },
        { label: "Make", value: "Toyota" },
        { label: "Toyota Camry", value: "Basic" },
        { label: "Car Capacity", value: "4 Persons" },
        { label: "Car Capacity", value: "" }, // Empty field as per screenshot
    ];

    return (
        <div className="min-h-screen w-full bg-[#E0E7FF] p-6 font-sans relative flex flex-col items-center">

            {/* Back Button */}
            <button
                onClick={() => router.back()}
                className="absolute top-6 left-6 w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors z-10"
            >
                <FaChevronLeft />
            </button>

            {/* Header */}
            <div className="mt-12 mb-8 text-center">
                <h1 className="text-3xl font-bold text-black mb-1">Your Vehicle</h1>
                <p className="text-black font-semibold text-sm">Toyota Camry - QVZQ37</p>
            </div>

            {/* Vehicle Image */}
            <div className="relative w-full max-w-md h-48 mb-8">
                <Image
                    src="/Assets/vehicle.png"
                    alt="Toyota Camry"
                    fill
                    className="object-contain"
                    priority
                />
            </div>

            {/* Details List */}
            <div className="w-full max-w-md space-y-1 mb-12">
                {vehicleDetails.map((item, index) => (
                    <div key={index} className="w-full">
                        <div className="flex justify-between items-end py-2 px-1">
                            <span className="text-black text-sm">{item.label}</span>
                            <span className="text-black text-sm font-medium">{item.value}</span>
                        </div>
                        <div className="h-[1px] w-full bg-[#5D7DF3]" />
                    </div>
                ))}
            </div>

            {/* Save Button */}
            <button className="w-48 bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-600/20 transition-all text-sm">
                Save Vehicle
            </button>

        </div>
    );
}
