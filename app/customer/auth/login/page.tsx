"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from "@/components/UserContext";
import { toast } from 'react-hot-toast';
import { FaEye, FaEyeSlash } from 'react-icons/fa';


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

            if (data.user.role !== 'customer') {
                throw new Error("Unauthorized access. Customer account required.");
            }

            toast.success('Login successful!');

            // Update user context with login data
            updateUser({
                id: data.user.id,
                name: data.user.name,
                email: data.user.email,
                phone: data.user.phone,
                location: data.user.location,
                isVerified: data.user.isVerified,
                documents: data.user.documents,
                vehicleDetails: data.user.vehicleDetails,
                role: 'customer'
            });

            router.push('/customer/dashboard');
        } catch (err: any) {
            console.error("Login error:", err);
            toast.error(err.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-screen w-full relative overflow-hidden flex items-center justify-center bg-[#110028] dark:bg-[#0a0a0a]">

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


            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-center md:justify-between h-full md:h-screen gap-0 md:gap-4 overflow-y-auto md:overflow-hidden">


                <div className="w-full md:w-5/12 flex flex-col justify-center p-4 md:p-8 h-auto md:h-full z-20">
                    <div className="mb-4 md:mb-8">
                        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight">Login</h1>
                    </div>

                    <form className="space-y-4 md:space-y-6 w-full max-w-md" onSubmit={handleLogin}>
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
                                <Link href="/customer/auth/verify-email" className="text-xs font-medium text-blue-500 hover:text-blue-400 transition-colors">
                                    Forgot Password
                                </Link>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Logging in...' : 'Login'}
                        </button>

                        <div className="text-center mt-4">
                            <p className="text-sm text-gray-400">
                                Don't have an account?{" "}
                                <Link href="/customer/auth/sign-up" className="text-blue-500 hover:text-blue-400 font-medium transition-colors">
                                    Sign Up
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>


                <div className="flex bg w-full md:w-6/12 h-[30vh] md:h-screen items-center justify-center relative shrink-0">
                    <div className="relative w-[90%] md:w-[85%] h-full md:h-[75vh]">
                        <Image
                            src="/Assets/customer new image.svg"
                            alt="Customer Experience"
                            fill
                            className="object-contain"
                            priority
                        />
                        {/* Logo positioned centered at the top, overlapping slightly */}
                        <div className="absolute top-2 md:top-44 lg:-top-6 left-1/2 transform -translate-x-1/2 z-30 w-32 md:w-48 h-12 md:h-16">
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
        </div>
    );
}
