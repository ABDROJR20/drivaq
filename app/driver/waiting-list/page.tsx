"use client";

import Image from "next/image";
import { useState } from "react";
import { FaCheckCircle, FaClock, FaMoneyBillWave, FaShieldAlt } from "react-icons/fa";

export default function DriverWaitingList() {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        vehicleType: "Recovery Truck"
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 1500);
    };

    if (submitted) {
        return (
            <div className="min-h-screen bg-[#110028] flex items-center justify-center p-4 relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/Assets/Background.png"
                        alt="Background"
                        fill
                        className="object-cover opacity-30"
                        priority
                    />
                </div>

                <div className="bg-white relative z-10 p-8 md:p-12 rounded-3xl max-w-lg w-full text-center shadow-2xl animate-in zoom-in-95 duration-500">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                        <FaCheckCircle className="text-4xl" />
                    </div>
                    <h2 className="text-3xl font-bold text-[#110028] mb-4">You're on the list!</h2>
                    <p className="text-gray-600 mb-8">
                        Thank you for joining the Drivaq waiting list. We've reserved your <strong>1 Month Free Trail</strong>. We'll notify you via email as soon as we launch!
                    </p>
                    <button
                        onClick={() => window.location.href = '/'}
                        className="bg-[#5D7DF3] text-white font-bold py-3 px-8 rounded-xl hover:bg-blue-600 transition-colors"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative bg-[#110028] text-white overflow-hidden rounded-b-[3rem] md:rounded-b-[5rem]">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/Assets/Background.png"
                        alt="Background"
                        fill
                        className="object-cover opacity-40"
                        priority
                    />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 pt-8 pb-20 md:pt-12 md:pb-32">
                    <nav className="flex justify-between items-center mb-16">
                        <div className="relative w-32 h-10">
                            <Image
                                src="/Assets/Drivaq_Logo-White 1.png"
                                alt="Drivaq"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <a href="/driver/auth/login" className="text-white/80 hover:text-white font-medium text-sm transition-colors">
                            Already a driver? Login
                        </a>
                    </nav>

                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="w-full md:w-1/2 text-center md:text-left">
                            <div className="inline-block bg-[#5D7DF3]/20 border border-[#5D7DF3] rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
                                <span className="text-[#5D7DF3] font-bold text-sm tracking-wide uppercase">Coming Soon</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                                Drive Smarter. <br />
                                <span className="text-[#5D7DF3]">Earn Better.</span>
                            </h1>
                            <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
                                Join the network built for professional recovery drivers. Flexible hours, transparent earnings, and instant job alerts.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl flex items-center gap-3 border border-white/5">
                                    <div className="w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white font-bold">
                                        1
                                    </div>
                                    <div className="text-left">
                                        <p className="text-xs text-gray-400 uppercase font-bold">Launch Offer</p>
                                        <p className="font-bold">Month Free Trial</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sign Up Form */}
                        <div className="w-full md:w-1/2">
                            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl text-[#110028]">
                                <h3 className="text-2xl font-bold mb-2">Join the Waiting List</h3>
                                <p className="text-gray-500 mb-6 text-sm">Sign up early to lock in your free month.</p>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Full Name</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5D7DF3]"
                                            placeholder="John Doe"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email Address</label>
                                        <input
                                            type="email"
                                            required
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5D7DF3]"
                                            placeholder="john@example.com"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Phone Number</label>
                                        <input
                                            type="tel"
                                            required
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5D7DF3]"
                                            placeholder="07700 900000"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-[#110028] hover:bg-[#2a1b4e] text-white font-bold py-4 rounded-xl transition-all shadow-lg mt-2 disabled:opacity-70"
                                    >
                                        {loading ? "Joining..." : "Join Waiting List"}
                                    </button>
                                </form>
                                <p className="text-xs text-center text-gray-400 mt-4">
                                    By joining, you agree to receive updates about Drivaq.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Benefits Section */}
            <div className="max-w-7xl mx-auto px-4 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-[#110028] mb-4">Why Drive with Drivaq?</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        We are building a platform that puts drivers first. Fair fees, better jobs, and complete control over your schedule.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-gray-50 rounded-3xl p-8 hover:bg-[#F0F3FF] transition-colors group">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#5D7DF3] shadow-sm mb-6 group-hover:scale-110 transition-transform">
                            <FaMoneyBillWave className="text-2xl" />
                        </div>
                        <h3 className="text-xl font-bold text-[#110028] mb-3">Earn Extra Income</h3>
                        <p className="text-gray-500 leading-relaxed">
                            Boost your earnings with a steady stream of recovery jobs. We only take a small commission per completed job.
                        </p>
                    </div>

                    <div className="bg-gray-50 rounded-3xl p-8 hover:bg-[#F0F3FF] transition-colors group">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#5D7DF3] shadow-sm mb-6 group-hover:scale-110 transition-transform">
                            <FaClock className="text-2xl" />
                        </div>
                        <h3 className="text-xl font-bold text-[#110028] mb-3">Flexible Hours</h3>
                        <p className="text-gray-500 leading-relaxed">
                            Be your own boss. Go online whenever you want to work, and offline when you're done. No minimum hours.
                        </p>
                    </div>

                    <div className="bg-gray-50 rounded-3xl p-8 hover:bg-[#F0F3FF] transition-colors group">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#5D7DF3] shadow-sm mb-6 group-hover:scale-110 transition-transform">
                            <FaShieldAlt className="text-2xl" />
                        </div>
                        <h3 className="text-xl font-bold text-[#110028] mb-3">Transparent Fees</h3>
                        <p className="text-gray-500 leading-relaxed">
                            £15/month subscription after your trial, plus a transparent service fee per job. No hidden costs.
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer Mock */}
            <div className="border-t border-gray-100 py-8 text-center text-gray-400 text-sm">
                &copy; 2024 Drivaq. All rights reserved.
            </div>
        </div>
    );
}
