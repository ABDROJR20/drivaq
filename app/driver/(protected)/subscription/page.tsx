"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaCheckCircle, FaRegCircle } from "react-icons/fa";
import { useUser } from "@/components/UserContext";

export default function SubscriptionPage() {
    const router = useRouter();
    const [selectedPlan, setSelectedPlan] = useState<"monthly" | "yearly">("monthly");
    const [autoRecurring, setAutoRecurring] = useState(true);
    const [isSubscribed, setIsSubscribed] = useState(false);

    const { user } = useUser();
    const [loading, setLoading] = useState(false);

    const handleSubscribe = async () => {
        if (!user?.email) {
            alert("Please log in to subscribe");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch('/api/stripe/checkout/subscription', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: user.email })
            });

            if (res.ok) {
                const { url } = await res.json();
                window.location.href = url;
            } else {
                const error = await res.json();
                alert(error.message || "Failed to initiate subscription");
            }
        } catch (error) {
            console.error("Subscription Error:", error);
            alert("An error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-screen w-full relative overflow-hidden flex items-center justify-center bg-[#110028]">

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


            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between h-full gap-16">


                <div className="w-full md:w-5/12 flex flex-col justify-center p-4">
                    {!isSubscribed ? (
                        <>
                            <div className="mb-8">
                                <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Choose Your Plan</h1>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    Be the chance to get exclusive offers and the latest news on our product directly in application.
                                </p>
                            </div>

                            <div className="space-y-6 w-full max-w-md">

                                <div
                                    onClick={() => setSelectedPlan("monthly")}
                                    className={`relative w-full bg-white rounded-2xl p-4 flex items-center gap-4 cursor-pointer transition-all ${selectedPlan === "monthly" ? "ring-4 ring-blue-500/30" : ""}`}
                                >

                                    <div className="absolute -top-3 -right-2 bg-[#5D7DF3] text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-md">
                                        £15
                                    </div>

                                    <div className="text-2xl text-[#5D7DF3]">
                                        {selectedPlan === "monthly" ? <FaCheckCircle /> : <FaRegCircle className="text-gray-300" />}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-black font-bold text-lg">Monthly</h3>
                                        <p className="text-gray-500 text-xs">Includes Insurance</p>
                                        <p className="text-[#5D7DF3] font-bold text-lg">£99.99/year</p>
                                    </div>
                                </div>

                                <div
                                    onClick={() => setSelectedPlan("yearly")}
                                    className={`relative w-full bg-white rounded-2xl p-4 flex items-center gap-4 cursor-pointer transition-all ${selectedPlan === "yearly" ? "ring-4 ring-blue-500/30" : ""}`}
                                >
                                    <div className="text-2xl text-[#5D7DF3]">
                                        {selectedPlan === "yearly" ? <FaCheckCircle /> : <FaRegCircle className="text-gray-300" />}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-black font-bold text-lg">Yearly</h3>
                                        <p className="text-gray-500 text-xs">Includes Insurance</p>
                                        <p className="text-[#5D7DF3] font-bold text-lg">£39.99</p>
                                    </div>
                                </div>


                                <div className="flex items-center justify-between pt-2">
                                    <span className="text-gray-300 text-sm">Auto recurring</span>
                                    <div
                                        onClick={() => setAutoRecurring(!autoRecurring)}
                                        className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${autoRecurring ? "bg-[#5D7DF3]" : "bg-gray-600"}`}
                                    >
                                        <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${autoRecurring ? "translate-x-6" : "translate-x-0"}`} />
                                    </div>
                                </div>


                                <div className="text-center pt-4">
                                    <p className="text-gray-400 text-sm">
                                        <span className="line-through mr-2">£79.99/year</span>
                                        <span className="text-white font-bold">£39.99/year</span>
                                        <span className="text-gray-400 ml-2">( £15 )</span>
                                    </p>
                                </div>


                                <button
                                    type="button"
                                    onClick={handleSubscribe}
                                    disabled={loading}
                                    className={`w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 px-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {loading ? "Processing..." : "Subscribe Now"}
                                </button>
                            </div>
                        </>
                    ) : (

                        <div className="w-full max-w-md flex flex-col items-center">

                            <button
                                onClick={() => setIsSubscribed(false)}
                                className="self-start mb-6 text-gray-400 hover:text-white flex items-center gap-2 text-sm transition-colors"
                            >
                                <span className="text-lg">←</span> Change Plan
                            </button>


                            <div className="w-full bg-white rounded-2xl p-6 shadow-xl mb-8">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-black font-bold text-lg">Total</span>
                                    <span className="text-black font-bold text-lg">
                                        {selectedPlan === "monthly" ? "£99.99" : "£39.99"}
                                    </span>
                                </div>
                                <div className="h-px bg-gray-200 w-full mb-4" />
                                <div className="space-y-2 mb-4">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-600">Subscription</span>
                                        <span className="text-black font-medium">
                                            {selectedPlan === "monthly" ? "£83.33" : "£33.33"}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-600">VAT (20%)</span>
                                        <span className="text-black font-medium">
                                            {selectedPlan === "monthly" ? "£16.66" : "£6.66"}
                                        </span>
                                    </div>
                                </div>
                                <div className="h-px bg-gray-200 w-full mb-4" />
                                <div className="flex justify-between items-center">
                                    <span className="text-black font-bold">Payment Method</span>
                                    <span className="text-black font-bold">Card **** 4242</span>
                                </div>
                            </div>


                            <div className="text-center space-y-1 mb-8">
                                <h2 className="text-4xl font-bold text-white">Thank you</h2>
                                <h3 className="text-xl font-bold text-white">Subscription renewed</h3>
                                <p className="text-lg font-bold text-white">
                                    Next payment - {new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                </p>
                                <p className="text-gray-400 text-[10px] max-w-xs mx-auto pt-2 leading-relaxed">
                                    Your Logo ipsum account is the easy, cots-effective way to collect payments from your clients around the world
                                </p>
                            </div>


                            <button
                                type="button"
                                onClick={() => router.push('/driver/auth/login')}
                                className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg shadow-blue-600/20"
                            >
                                Login
                            </button>
                        </div>
                    )}
                </div>


                <div className="w-full md:w-7/12 relative h-[60vh] md:h-[80vh] flex items-center justify-center">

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
