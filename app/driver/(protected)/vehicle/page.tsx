"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { FaChevronLeft, FaCheck } from "react-icons/fa";
import { useState } from "react";

export default function VehiclePage() {
    const router = useRouter();
    const [showSuccess, setShowSuccess] = useState(false);

    const [details, setDetails] = useState([
        { label: "Car Model", value: "2025" },
        { label: "Reg Number", value: "QVZQ37" },
        { label: "Make", value: "Toyota" },
        { label: "Toyota Camry", value: "Basic" },
        { label: "Car Capacity", value: "4 Persons" },
        { label: "Car Capacity", value: "" },
    ]);

    const handleChange = (index: number, newValue: string) => {
        const newDetails = [...details];
        newDetails[index].value = newValue;
        setDetails(newDetails);
    };

    const handleSave = () => {
        console.log("Saving vehicle details:", details);
        // In a real app, you would send 'details' to your backend here
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2000);
    };

    return (
        <div className="w-full max-w-md mx-auto py-6 font-sans">

            {/* Success Modal */}
            {showSuccess && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200 px-4">
                    <div className="bg-white rounded-3xl p-8 flex flex-col items-center shadow-2xl transform scale-100 animate-in zoom-in-95 duration-200 w-full max-w-xs">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4 text-green-500">
                            <FaCheck className="text-3xl" />
                        </div>
                        <h3 className="text-xl font-bold text-[#110028] mb-2">Success!</h3>
                        <p className="text-gray-500 text-center mb-6 text-sm">Vehicle details saved successfully.</p>
                        <button
                            onClick={() => setShowSuccess(false)}
                            className="bg-[#5D7DF3] text-white font-bold py-2.5 px-8 rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                        >
                            Awesome
                        </button>
                    </div>
                </div>
            )}

            <div className="mb-6">
                <button
                    onClick={() => router.back()}
                    className="w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors"
                >
                    <FaChevronLeft />
                </button>
            </div>


            <div className={`flex flex-col items-center transition-all duration-300 ${showSuccess ? 'blur-sm scale-[0.98]' : ''}`}>
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-black mb-1">Your Vehicle</h1>
                    <p className="text-black font-semibold text-sm">Toyota Camry - QVZQ37</p>
                </div>


                <div className="relative w-full h-48 mb-8">
                    <Image
                        src="/Assets/vehicle.png"
                        alt="Toyota Camry"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>


                <div className="w-full space-y-1 mb-12">
                    {details.map((item, index) => (
                        <div key={index} className="w-full">
                            <div className="flex justify-between items-end py-2 px-1">
                                <span className="text-black text-sm">{item.label}</span>
                                <input
                                    type="text"
                                    value={item.value}
                                    onChange={(e) => handleChange(index, e.target.value)}
                                    className="text-black text-sm font-medium text-right bg-transparent border-none focus:outline-none w-1/2 placeholder-gray-400"
                                    placeholder="Enter value"
                                />
                            </div>
                            <div className="h-[1px] w-full bg-[#5D7DF3]" />
                        </div>
                    ))}
                </div>


                <button
                    onClick={handleSave}
                    className="w-48 bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-600/20 transition-all text-sm"
                >
                    Save Vehicle
                </button>
            </div>

        </div>
    );
}
