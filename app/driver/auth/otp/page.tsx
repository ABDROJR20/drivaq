"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, useRef, useEffect } from "react";

function OTPContent() {
    const searchParams = useSearchParams();
    const phone = searchParams.get("phone") || "+44 456789"; // Default fallback

    // 5 digits to match the screenshot visual
    const [otp, setOtp] = useState(["", "", "", "", ""]);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (index: number, value: string) => {
        if (isNaN(Number(value))) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Move to next input if value is entered
        if (value !== "" && index < 4) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        // Move to previous input on Backspace if current is empty
        if (e.key === "Backspace" && otp[index] === "" && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    return (
        <div className="h-screen w-full relative overflow-hidden flex items-center justify-center bg-[#110028]">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/Assets/Background.png"
                    alt="Background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-[#110028] opacity-20 mix-blend-multiply" />
            </div>

            {/* Main Content Container */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between h-full gap-10">

                {/* Left Side - OTP Form */}
                <div className="w-full md:w-5/12 flex flex-col justify-center p-4">
                    <div className="mb-10">
                        <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">OTP Verification</h1>
                        <p className="text-gray-300 text-sm">
                            Please enter 6-digit code we have sent you on your phone {phone}
                        </p>
                    </div>

                    <form className="space-y-8 w-full max-w-md mx-auto">
                        {/* OTP Inputs */}
                        <div className="flex gap-8 justify-center">
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(el) => { inputRefs.current[index] = el }}
                                    type="text"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    className="w-14 h-14 text-center text-3xl font-bold bg-white text-black rounded-xl outline-none focus:ring-2 focus:ring-blue-500 shadow-lg transition-all"
                                />
                            ))}
                        </div>

                        <div className="space-y-6">
                            {/* Resend Timer */}
                            <div className="w-full max-w-[200px] mx-auto">
                                <button
                                    type="button"
                                    className="w-full py-3 px-4 rounded-xl border border-blue-600/50 bg-[#0a0a20]/50 text-white font-medium hover:bg-blue-600/10 transition-all backdrop-blur-sm"
                                >
                                    Resend in 00:48
                                </button>
                            </div>

                            {/* Continue Button */}
                            <Link href="/driver/subscription">
                                <button
                                    type="button"
                                    className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 px-4 rounded-xl transition-all shadow-lg shadow-blue-600/20"
                                >
                                    Continue
                                </button>
                            </Link>
                        </div>
                    </form>
                </div>

                {/* Right Side - Visuals */}
                <div className="w-full md:w-7/12 relative h-[50vh] md:h-[80vh] flex items-center justify-center">
                    {/* Simple Gradient Background */}
                    <div className="absolute inset-0 flex items-center justify-center z-0">
                        <div className="relative w-full h-full max-w-2xl max-h-[700px]">
                            <Image
                                src="/Assets/simple gradient.png"
                                alt="Gradient"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>

                    {/* Logo centered inside Gradient */}
                    <div className="relative z-20 w-64 h-20">
                        <Image
                            src="/Assets/Drivaq_Logo-White 1.png"
                            alt="Drivaq Logo"
                            fill
                            className="object-contain"
                        />
                    </div>
                </div>

            </div>
        </div>
    );
}

export default function OTPPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#110028] flex items-center justify-center text-white">Loading...</div>}>
            <OTPContent />
        </Suspense>
    );
}
