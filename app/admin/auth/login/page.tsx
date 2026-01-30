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
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, requiredRole: 'admin' }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Login failed');
            }

            toast.success('Login successful!');

            // Update user context with login data
            updateUser({
                name: data.user.name,
                email: data.user.email,
                phone: data.user.phone,
                location: data.user.location,
                isVerified: data.user.isVerified,
                documents: data.user.documents,
                vehicleDetails: data.user.vehicleDetails,
                role: 'admin'
            });

            // Redirect to admin dashboard
            router.push('/admin/dashboard');
        } catch (err: any) {
            console.error("Login error:", err);
            const errorMessage = err.message || 'Something went wrong. Please try again.';
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen md:h-screen w-full relative overflow-x-hidden md:overflow-hidden flex items-center justify-center bg-[#110028] dark:bg-[#0a0a0a]">
            {/* Theme Toggle - Top Right */}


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


            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-center md:justify-between h-full gap-10">


                <div className="w-full md:w-5/12 flex flex-col justify-center p-4 md:p-8">
                    <div className="mb-12">
                        <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">Login</h1>
                    </div>

                    <form className="space-y-8 w-full max-w-md" onSubmit={handleLogin}>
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
                            {/* <div className="flex justify-end pt-2">
                                <Link href="/admin/auth/verify-email" className="text-xs font-medium text-blue-500 hover:text-blue-400 transition-colors">
                                    Forgot Password
                                </Link>
                            </div> */}
                        </div>


                        {error && <div className="text-red-500 text-sm font-medium">{error}</div>}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 px-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Logging in...' : 'Login'}
                        </button>


                    </form>
                </div>


                <div className="w-full md:w-7/12 relative flex items-center justify-center p-4 md:p-0 h-[50vh] md:h-auto">
                    <div className="relative w-full max-w-lg aspect-3/4 md:aspect-4/5 flex items-center justify-center">
                        {/* Gradient Background */}
                        <div className="absolute inset-0 z-0">
                            <Image
                                src="/Assets/gradient.png"
                                alt="Gradient"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>

                        {/* Logo */}
                        <div className="absolute top-[8%] left-1/2 -translate-x-1/2 z-20 w-40 h-12 md:w-64 md:h-20">
                            <Image
                                src="/Assets/Drivaq_Logo-White 1.png"
                                alt="Drivaq Logo"
                                fill
                                className="object-contain"
                            />
                        </div>

                        {/* Truck */}
                        <div className="absolute bottom-[8%] left-1/2 -translate-x-1/2 z-20 w-[85%] h-[45%] md:h-[50%]">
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
