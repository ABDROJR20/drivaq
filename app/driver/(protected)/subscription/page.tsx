"use client";

import { useState, useEffect } from "react";
import { FaCheckCircle, FaInfoCircle, FaCrown, FaCreditCard, FaCalendarAlt, FaExclamationTriangle } from "react-icons/fa";
import { useUser } from "@/components/UserContext";
import { toast } from "react-hot-toast";

import { useSearchParams } from "next/navigation";

export default function SubscriptionPage() {
    const { user, updateUser } = useUser();
    const searchParams = useSearchParams();
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);

    useEffect(() => {
        if (searchParams?.get("success") === "true") {
            toast.success("Subscription Activated Successfully!");
            setIsSubscribed(true);
            // Optionally force a user reload or update context
        } else if (searchParams?.get("canceled") === "true") {
            toast('Subscription cancelled', { icon: 'ℹ️' });
        }

        if (user?.subscriptionStatus === 'active') {
            setIsSubscribed(true);
        }
    }, [user?.subscriptionStatus, searchParams]);

    const handleSubscribe = async () => {
        if (!user?.email) return;
        setLoading(true);
        try {
            const res = await fetch('/api/stripe/checkout/subscription', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: user.email })
            });
            const result = await res.json();
            if (res.ok && result.url) {
                window.location.href = result.url;
            } else {
                toast.error(result.message || "Could not start subscription");
            }
        } catch (error) {
            console.error("Subscription error:", error);
            toast.error("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    const confirmCancel = async () => {
        if (!user?.email) return;
        setLoading(true);
        try {
            const res = await fetch('/api/stripe/subscription/cancel', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: user.email })
            });
            const result = await res.json();
            if (res.ok) {
                toast.success("Subscription has been set to cancel at end of period");
                setShowCancelModal(false);
                // Ideally refresh user context here
                window.location.reload();
            } else {
                toast.error(result.message || "Could not cancel subscription");
            }
        } catch (error) {
            console.error("Cancel error:", error);
            toast.error("Failed to cancel subscription");
        } finally {
            setLoading(false);
        }
    };

    // Calculate dates for demo purposes
    const nextBillingDate = new Date();
    nextBillingDate.setDate(nextBillingDate.getDate() + 30);
    const dateString = nextBillingDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

    return (
        <div className="w-full min-h-[80vh] flex flex-col items-center justify-center p-4 relative">

            {/* Custom Cancellation Modal */}
            {showCancelModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-[#1a1a1a] rounded-3xl p-8 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-200 border border-gray-100 dark:border-gray-800">
                        <div className="w-16 h-16 bg-red-50 dark:bg-red-900/10 rounded-full flex items-center justify-center text-red-500 mx-auto mb-6">
                            <FaExclamationTriangle className="text-3xl" />
                        </div>
                        <h3 className="text-xl font-bold text-[#110028] dark:text-white text-center mb-2">Cancel Subscription?</h3>
                        <p className="text-gray-500 dark:text-gray-400 text-center text-sm mb-8">
                            Are you sure you want to cancel? You will lose access to job alerts and platform features at the end of your billing period.
                        </p>
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={confirmCancel}
                                disabled={loading}
                                className="w-full py-3 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600 transition-colors flex items-center justify-center"
                            >
                                {loading ? "Cancelling..." : "Yes, Cancel Subscription"}
                            </button>
                            <button
                                onClick={() => setShowCancelModal(false)}
                                disabled={loading}
                                className="w-full py-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                            >
                                Keep Subscription
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {isSubscribed ? (
                <div className="w-full max-w-2xl bg-white dark:bg-[#1a1a1a] rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-800">
                    {/* Status Badge */}
                    <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-[#E1F5E5] dark:bg-green-900/20 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
                                <FaCheckCircle className="text-xl" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-[#110028] dark:text-white">Standard Driver Plan</h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Subscription Active</p>
                            </div>
                        </div>
                        <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-bold px-4 py-1.5 rounded-full text-sm">
                            Active Trial
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        {/* Next Billing */}
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-5">
                            <div className="flex items-center gap-2 mb-2 text-gray-500 dark:text-gray-400 font-medium text-sm">
                                <FaCalendarAlt />
                                <span>Next Billing Date</span>
                            </div>
                            <p className="text-[#110028] dark:text-white font-bold text-lg">{dateString}</p>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Amount: £15.00</p>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-5">
                            <div className="flex items-center gap-2 mb-2 text-gray-500 dark:text-gray-400 font-medium text-sm">
                                <FaCreditCard />
                                <span>Payment Method</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="bg-white dark:bg-transparent px-2 py-1 rounded border border-gray-200 dark:border-gray-700 text-xs font-bold text-blue-800 dark:text-blue-400 italic">VISA</div>
                                <p className="text-[#110028] dark:text-white font-bold text-lg">**** 4242</p>
                            </div>
                            <button className="text-[#5D7DF3] text-sm font-bold mt-1 hover:underline">Update</button>
                        </div>
                    </div>

                    {/* Features List (Compact) */}
                    <div className="mb-8">
                        <h3 className="font-bold text-[#110028] dark:text-white mb-4">Current Plan Benefits</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <FaCheckCircle className="text-green-500" /> 10% Platform Commission
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <FaCheckCircle className="text-green-500" /> Unlimited Job Access
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <FaCheckCircle className="text-green-500" /> Priority Support
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <FaCheckCircle className="text-green-500" /> Exclusive job alerts
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-end pt-4 border-t border-gray-100 dark:border-gray-800">
                        <button
                            onClick={() => setShowCancelModal(true)}
                            disabled={loading}
                            className="px-6 py-3 rounded-xl border border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 font-bold hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
                        >
                            Cancel Subscription
                        </button>
                        <button className="px-6 py-3 rounded-xl bg-[#110028] dark:bg-white text-white dark:text-[#110028] font-bold hover:bg-[#2a1b4e] dark:hover:bg-gray-200 transition-colors shadow-lg">
                            Download Invoice
                        </button>
                    </div>

                </div>
            ) : (
                <>
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-[#110028] dark:text-white mb-4">Driver Subscription</h1>
                        <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
                            To start accepting jobs on the Drivaq platform, an active subscription is required.
                        </p>
                    </div>

                    <div className="relative w-full max-w-md bg-white dark:bg-[#1a1a1a] rounded-3xl p-8 shadow-2xl border-4 border-[#5D7DF3]/10 dark:border-gray-800/50 overflow-hidden">
                        {/* Header Banner */}
                        <div className="absolute top-0 left-0 w-full h-2 bg-[#5D7DF3]" />

                        <div className="flex justify-center mb-6">
                            <div className="w-16 h-16 bg-[#F0F3FF] dark:bg-blue-900/10 rounded-full flex items-center justify-center text-[#5D7DF3]">
                                <FaCrown className="text-3xl" />
                            </div>
                        </div>

                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-[#110028] dark:text-white mb-2">Standard Driver Plan</h2>
                            <div className="flex items-baseline justify-center gap-1">
                                <span className="text-4xl font-extrabold text-[#110028] dark:text-white">£15</span>
                                <span className="text-gray-400 font-medium">/month</span>
                            </div>
                            <p className="text-[#5D7DF3] font-bold text-sm mt-2 uppercase tracking-wide">First Month Free</p>
                        </div>

                        <div className="space-y-4 mb-8">
                            <div className="flex items-center gap-3">
                                <FaCheckCircle className="text-green-500 text-lg flex-shrink-0" />
                                <span className="text-gray-700 dark:text-gray-300">Unlimited Job Access</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <FaCheckCircle className="text-green-500 text-lg flex-shrink-0" />
                                <span className="text-gray-700 dark:text-gray-300">Low 10% Platform Services Fee per job</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <FaCheckCircle className="text-green-500 text-lg flex-shrink-0" />
                                <span className="text-gray-700 dark:text-gray-300">Monthly Recurring</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <FaCheckCircle className="text-green-500 text-lg flex-shrink-0" />
                                <span className="text-gray-700 dark:text-gray-300">Cancel Anytime</span>
                            </div>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl flex items-start gap-3 mb-8">
                            <FaInfoCircle className="text-[#5D7DF3] text-lg flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-blue-900 dark:text-blue-200">
                                <strong>Note:</strong> You won't be charged until your 1-month trial ends. You can cancel at any time from your settings.
                            </p>
                        </div>

                        <button
                            onClick={handleSubscribe}
                            disabled={loading}
                            className="w-full bg-[#110028] dark:bg-white hover:bg-[#2a1b4e] dark:hover:bg-gray-200 text-white dark:text-[#110028] font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-indigo-900/20 text-lg flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                "Start Free Trial"
                            )}
                        </button>
                    </div>

                    <p className="mt-8 text-gray-400 text-xs text-center">
                        Secure payment processing by Stripe. <br />
                        By subscribing, you agree to our Terms of Service.
                    </p>
                </>
            )}
        </div>
    );
}
