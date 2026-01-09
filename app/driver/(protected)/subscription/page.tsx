"use client";

import { FaCheckCircle, FaInfoCircle } from "react-icons/fa";
import { FaCrown } from "react-icons/fa";

export default function SubscriptionPage() {
    return (
        <div className="w-full min-h-[80vh] flex flex-col items-center justify-center p-4">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-[#110028] mb-4">Driver Subscription</h1>
                <p className="text-gray-500 max-w-lg mx-auto">
                    To start accepting jobs on the Drivaq platform, an active subscription is required.
                </p>
            </div>

            <div className="relative w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl border-4 border-[#5D7DF3]/10 overflow-hidden">
                {/* Header Banner */}
                <div className="absolute top-0 left-0 w-full h-2 bg-[#5D7DF3]" />

                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-[#F0F3FF] rounded-full flex items-center justify-center text-[#5D7DF3]">
                        <FaCrown className="text-3xl" />
                    </div>
                </div>

                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-[#110028] mb-2">Standard Driver Plan</h2>
                    <div className="flex items-baseline justify-center gap-1">
                        <span className="text-4xl font-extrabold text-[#110028]">£15</span>
                        <span className="text-gray-400 font-medium">/month</span>
                    </div>
                    <p className="text-[#5D7DF3] font-bold text-sm mt-2 uppercase tracking-wide">First Month Free</p>
                </div>

                <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-3">
                        <FaCheckCircle className="text-green-500 text-lg flex-shrink-0" />
                        <span className="text-gray-700">Unlimited Job Access</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <FaCheckCircle className="text-green-500 text-lg flex-shrink-0" />
                        <span className="text-gray-700">Low 10% Platform Services Fee per job</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <FaCheckCircle className="text-green-500 text-lg flex-shrink-0" />
                        <span className="text-gray-700">Monthly Recurring</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <FaCheckCircle className="text-green-500 text-lg flex-shrink-0" />
                        <span className="text-gray-700">Cancel Anytime</span>
                    </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl flex items-start gap-3 mb-8">
                    <FaInfoCircle className="text-[#5D7DF3] text-lg flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-blue-900">
                        <strong>Note:</strong> You won't be charged until your 1-month trial ends. You can cancel at any time from your settings.
                    </p>
                </div>

                <button
                    className="w-full bg-[#110028] hover:bg-[#2a1b4e] text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-indigo-900/20 text-lg"
                >
                    Start Free Trial
                </button>
            </div>

            <p className="mt-8 text-gray-400 text-xs text-center">
                Secure payment processing by Stripe. <br />
                By subscribing, you agree to our Terms of Service.
            </p>
        </div>
    );
}
