"use client";

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { FaCheckCircle } from 'react-icons/fa';
import Link from 'next/link';

function SuccessContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const jobId = searchParams?.get('jobId');
    const sessionId = searchParams?.get('session_id');

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-xl text-center animate-in fade-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                    <FaCheckCircle className="text-5xl" />
                </div>

                <h1 className="text-3xl font-bold text-[#110028] mb-2">Payment Successful!</h1>
                <p className="text-gray-500 mb-8">
                    Your recovery request has been confirmed and paid. Our drivers are being notified.
                </p>

                <div className="space-y-3">
                    <Link
                        href="/customer/booking?view=tracking"
                        className="block w-full py-4 bg-[#5D7DF3] text-white font-bold rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                    >
                        View My Bookings
                    </Link>
                    <Link
                        href="/customer/dashboard"
                        className="block w-full py-4 bg-gray-50 text-gray-600 font-bold rounded-xl hover:bg-gray-100 transition-colors"
                    >
                        Go to Dashboard
                    </Link>
                </div>
            </div>
        </div >
    );
}

export default function BookingSuccessPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
            <SuccessContent />
        </Suspense>
    );
}
