"use client";

import { useRouter } from "next/navigation";
import { FaChevronLeft, FaCamera } from "react-icons/fa";
import { useState, useRef } from "react";
import Image from "next/image";

export default function DriverLicensePage() {
    const router = useRouter();
    const [frontImage, setFrontImage] = useState<string | null>(null);
    const [backImage, setBackImage] = useState<string | null>(null);

    const frontInputRef = useRef<HTMLInputElement>(null);
    const backInputRef = useRef<HTMLInputElement>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isFront: boolean) => {
        const file = e.target.files?.[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            if (isFront) setFrontImage(imageUrl);
            else setBackImage(imageUrl);
        }
    };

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
                {/* Front Side */}
                <div className="flex flex-col items-center gap-2 w-full max-w-[280px] md:max-w-sm">
                    <span className="text-black font-bold text-sm">Driving License- Front Side</span>
                    <div
                        onClick={() => frontInputRef.current?.click()}
                        className="w-full aspect-[1.6/1] bg-black rounded-3xl flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity overflow-hidden relative"
                    >
                        {frontImage ? (
                            <Image src={frontImage} alt="License Front" fill className="object-cover" />
                        ) : (
                            <FaCamera className="text-white text-3xl md:text-4xl" />
                        )}
                    </div>
                    <input
                        type="file"
                        ref={frontInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, true)}
                    />
                </div>

                {/* Back Side */}
                <div className="flex flex-col items-center gap-2 w-full max-w-[280px] md:max-w-sm">
                    <span className="text-black font-bold text-sm">Driving License- Back Side</span>
                    <div
                        onClick={() => backInputRef.current?.click()}
                        className="w-full aspect-[1.6/1] bg-black rounded-3xl flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity overflow-hidden relative"
                    >
                        {backImage ? (
                            <Image src={backImage} alt="License Back" fill className="object-cover" />
                        ) : (
                            <FaCamera className="text-white text-3xl md:text-4xl" />
                        )}
                    </div>
                    <input
                        type="file"
                        ref={backInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, false)}
                    />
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
