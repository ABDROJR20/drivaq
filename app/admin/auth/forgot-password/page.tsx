"use client";

import Image from "next/image";
import Link from "next/link";

export default function ForgotPassword() {
    return (
        <div className="min-h-screen w-full relative overflow-hidden flex items-center justify-center bg-[#110028]">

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


            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-between h-full min-h-screen gap-10 py-10">


                <div className="w-full md:w-5/12 flex flex-col justify-center p-4">
                    <div className="mb-12">
                        <h1 className="text-4xl font-bold text-white tracking-tight">Forgot Password</h1>
                    </div>

                    <form className="space-y-8 w-full max-w-md">

                        <div className="space-y-2">
                            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider">New Password</label>
                            <input
                                type="password"
                                className="w-full px-0 py-2 bg-transparent border-b border-blue-600/50 focus:border-blue-500 text-white outline-none transition-all text-sm placeholder-transparent"
                                placeholder="New Password"
                            />
                        </div>


                        <div className="space-y-2">
                            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider">Confirm Password</label>
                            <input
                                type="password"
                                className="w-full px-0 py-2 bg-transparent border-b border-blue-600/50 focus:border-blue-500 text-white outline-none transition-all text-sm placeholder-transparent"
                                placeholder="Confirm Password"
                            />
                        </div>


                        <div className="pt-4">
                            <Link href="/admin/auth/login">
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


                <div className="w-full md:flex-1 relative h-[40vh] md:h-[80vh] flex items-center justify-center">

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


                    <div className="relative z-20 w-28 h-10 md:w-64 md:h-20 lg:w-72 lg:h-24 flex items-center justify-center md:ml-6">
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
