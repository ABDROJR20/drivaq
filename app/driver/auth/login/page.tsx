"use client";

import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from "@/components/UserContext";
import { toast } from 'react-hot-toast';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import ThemeToggle from '@/components/ThemeToggle';

export default function LoginPage() {
    const router = useRouter();
    const { updateUser } = useUser();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Login failed');
            }

            if (data.user.role !== 'driver') {
                throw new Error("Unauthorized access. Driver account required.");
            }

            updateUser({
                id: data.user.id,
                name: data.user.name,
                email: data.user.email,
                phone: data.user.phone,
                location: data.user.location,
                isVerified: data.user.isVerified,
                documents: data.user.documents,
                vehicleDetails: data.user.vehicleDetails,
                role: 'driver'
            });

            toast.success('Login successful!');

            // Redirect based on verification status
            if (!data.user.isVerified) {
                router.push('/driver/documents');
            } else {
                router.push('/driver/dashboard');
            }
        } catch (err: any) {
            console.error("Login error:", err);
            toast.error(err.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full relative overflow-hidden flex items-center justify-center bg-[#110028] dark:bg-[#0a0a0a]">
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


            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-between h-full min-h-screen gap-2 md:gap-10 py-4 md:py-10">


                <div className="w-full md:w-5/12 flex flex-col justify-center p-4 md:p-8">
                    <div className="mb-6 md:mb-12">
                        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight">Login</h1>
                    </div>

                    <form className="space-y-4 md:space-y-8 w-full max-w-md" onSubmit={handleLogin}>
                        <div className="space-y-2 relative group">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-0 py-3 bg-transparent border-b-2 border-blue-600/50 focus:border-blue-500 text-white placeholder-transparent outline-none transition-all dark-autofill"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <div className="space-y-2 relative group">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-300">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-0 py-3 bg-transparent border-b-2 border-blue-600/50 focus:border-blue-500 text-white placeholder-transparent outline-none transition-all pr-10 dark-autofill"
                                    placeholder="Enter your password"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors p-2"
                                >
                                    {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                                </button>
                            </div>
                            <div className="flex justify-end pt-2">
                                <Link href="/driver/auth/verify-email" className="text-xs font-medium text-blue-500 hover:text-blue-400 transition-colors">
                                    Forgot Password
                                </Link>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 px-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Logging in...' : 'Login'}
                        </button>

                        <div className="text-center mt-6">
                            <p className="text-sm text-gray-400">
                                Don't have an account?{" "}
                                <Link href="/driver/auth/sign-up" className="text-blue-500 hover:text-blue-400 font-medium transition-colors">
                                    Sign Up
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>


                <div className="w-full md:w-7/12 relative h-[25vh] md:h-[80vh] flex items-center justify-center">

                    <div className="absolute inset-0 flex items-center justify-center z-0">
                        <div className="relative w-full h-full max-w-2xl max-h-[700px]">
                            <Image
                                src="/Assets/gradient.png"
                                alt="Gradient"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>



                    <div className="absolute top-[0%] left-1/2 transform -translate-x-1/2 z-20 w-48 h-14 md:w-64 md:h-20 lg:w-72 lg:h-24 flex items-center justify-center">
                        <Image
                            src="/Assets/Drivaq_Logo-White 1.png"
                            alt="Drivaq Logo"
                            fill
                            className="object-contain"
                        />
                    </div>


                    <div className="relative z-20 w-full h-full flex items-end justify-center pb-10">
                        <div className="relative w-[65%] h-[70%] -mr-20 mt-10 translate-y-10 md:mt-32 md:translate-y-24">
                            <Image
                                src="/Assets/truck.png"
                                alt="Truck"
                                fill
                                className="object-contain drop-shadow-2xl"
                                priority
                            />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
