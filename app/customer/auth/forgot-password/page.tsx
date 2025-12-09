"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function ForgotPassword() {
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
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between h-full gap-16">

                {/* Left Side - Form */}
                <div className="w-full md:w-5/12 flex flex-col justify-center p-4">
                    <div className="mb-12">
                        <h1 className="text-4xl font-bold text-white tracking-tight">Forgot Password</h1>
                    </div>

                    <form className="space-y-8 w-full max-w-md">
                        {/* New Password */}
                        <div className="space-y-2">
                            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider">New Password</label>
                            <input
                                type="password"
                                className="w-full px-0 py-2 bg-transparent border-b border-blue-600/50 focus:border-blue-500 text-white outline-none transition-all text-sm placeholder-transparent"
                                placeholder="New Password"
                            />
                        </div>

                        {/* Confirm Password */}
                        <div className="space-y-2">
                            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider">Confirm Password</label>
                            <input
                                type="password"
                                className="w-full px-0 py-2 bg-transparent border-b border-blue-600/50 focus:border-blue-500 text-white outline-none transition-all text-sm placeholder-transparent"
                                placeholder="Confirm Password"
                            />
                        </div>

                        {/* Update Button */}
                        <div className="pt-4">
                            <Link href="/customer/auth/login">
                                <button
                                    type="button"
                                    className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 text-sm"
                                >
                                    Update Password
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
