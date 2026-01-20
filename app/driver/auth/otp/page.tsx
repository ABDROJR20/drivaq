"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, useRef, useEffect } from "react";
import { toast } from "react-hot-toast";
import ThemeToggle from '@/components/ThemeToggle';

function OTPContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const email = searchParams?.get("email") || "";
    // const phone = searchParams.get("phone") || "+44 456789";


    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const [loading, setLoading] = useState(false);
    const [timeLeft, setTimeLeft] = useState(60);

    useEffect(() => {
        if (timeLeft <= 0) return;

        const intervalId = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(intervalId);
    }, [timeLeft]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
        const secs = (seconds % 60).toString().padStart(2, '0');
        return `${mins}:${secs}`;
    };

    const handleResend = async () => {
        if (timeLeft > 0) return;

        try {
            const res = await fetch("/api/auth/send-otp", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            if (res.ok) {
                toast.success("OTP sent again!");
                setTimeLeft(60); // Reset timer
            } else {
                toast.error("Failed to resend OTP");
            }
        } catch (error) {
            toast.error("Something went wrong");
        }
    };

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


        if (value !== "" && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleVerify = async () => {
        const otpValue = otp.join("");
        if (otpValue.length !== 6) {
            toast.error("Please enter a valid 6-digit OTP");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/auth/verify-otp", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, otp: otpValue }),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success("OTP verified!");
                router.push(`/driver/auth/forgot-password?email=${encodeURIComponent(email)}&otp=${encodeURIComponent(otpValue)}`);
            } else {
                toast.error(data.message || "Invalid OTP");
            }
        } catch (error) {
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {

        if (e.key === "Backspace" && otp[index] === "" && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    return (
        <div className="min-h-screen w-full relative overflow-x-hidden flex items-center justify-center bg-[#110028] dark:bg-[#0a0a0a]">
            {/* Theme Toggle - Top Right */}
            <div className="absolute top-6 right-6 z-50">
                <ThemeToggle />
            </div>

            <div className="absolute inset-0 z-0">
                <Image
                    src="/Assets/Background.png"
                    alt="Background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-[#110028] opacity-20 dark:bg-black/40 mix-blend-multiply" />
            </div>


            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-between h-full gap-4 md:gap-10 py-6 md:py-0">


                <div className="w-full md:w-5/12 flex flex-col justify-center p-4">
                    <div className="mb-10">
                        <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">OTP Verification</h1>
                        <p className="text-gray-300 text-sm">
                            Please enter 6-digit code we have sent you on your email {email}
                        </p>
                    </div>

                    <form className="space-y-8 w-full max-w-md mx-auto">

                        <div className="flex gap-2 sm:gap-4 justify-center">
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(el) => { inputRefs.current[index] = el }}
                                    type="text"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    className="w-10 h-10 sm:w-14 sm:h-14 text-center text-xl sm:text-3xl font-bold bg-white text-black rounded-xl outline-none focus:ring-2 focus:ring-blue-500 shadow-lg transition-all"
                                />
                            ))}
                        </div>

                        <div className="space-y-6">

                            <div className="w-full max-w-[200px] mx-auto">
                                <button
                                    type="button"
                                    onClick={handleResend}
                                    disabled={timeLeft > 0}
                                    className="w-full py-3 px-4 rounded-xl border border-blue-600/50 bg-[#0a0a20]/50 text-white font-medium hover:bg-blue-600/10 transition-all backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {timeLeft > 0 ? `Resend in ${formatTime(timeLeft)}` : "Resend OTP"}
                                </button>
                            </div>


                            {/* <Link href="/driver/subscription"> */}
                            <button
                                type="button"
                                onClick={handleVerify}
                                disabled={loading}
                                className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 px-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? "Verifying..." : "Continue"}
                            </button>
                            {/* </Link> */}
                        </div>
                    </form>
                </div>


                <div className="w-full md:w-7/12 relative h-[30vh] md:h-[80vh] flex items-center justify-center">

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


                    <div className="relative z-20 w-48 h-14 md:w-64 md:h-20 lg:w-72 lg:h-24 flex items-center justify-center">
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
        <Suspense fallback={<div className="min-h-screen bg-[#110028] dark:bg-[#0a0a0a] flex items-center justify-center text-white">Loading...</div>}>
            <OTPContent />
        </Suspense>
    );
}
