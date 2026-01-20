"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { FiArrowLeft } from "react-icons/fi";
import ThemeToggle from '@/components/ThemeToggle';

export default function VerifyEmail() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const handleVerifySync = async () => {
        if (!email) {
            toast.error("Please enter email address");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/auth/send-otp", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success("OTP sent to your email!");
                router.push(`/driver/auth/otp?email=${encodeURIComponent(email)}`);
            } else {
                toast.error(data.message || "Failed to send OTP");
            }
        } catch (error) {
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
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


            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-between h-full min-h-screen gap-4 md:gap-10 py-6 md:py-10">


                <div className="w-full md:w-5/12 flex flex-col justify-center p-4">
                    <div className="mb-12">
                        <h1 className="text-4xl font-bold text-white tracking-tight">Forgot Password</h1>
                    </div>

                    <form className="space-y-8 w-full max-w-md">

                        <div className="space-y-2">
                            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider">Email Address</label>
                            <input
                                type="email"
                                className="w-full px-0 py-2 bg-transparent border-b border-blue-600/50 focus:border-blue-500 text-white outline-none transition-all text-sm placeholder-transparent"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>


                        <div className="pt-4">
                            <button
                                type="button"
                                onClick={handleVerifySync}
                                disabled={loading}
                                className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Verify Email
                            </button>

                            <div className="mt-6 text-center">
                                <Link
                                    href="/driver/auth/login"
                                    className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                                >
                                    <FiArrowLeft />
                                    <span>Back to Login</span>
                                </Link>
                            </div>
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
