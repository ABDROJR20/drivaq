"use client";

import { useState, useEffect } from "react";
import { useUser } from "@/components/UserContext";
import {
    FaWallet,
    FaHistory,
    FaArrowUp,
    FaCheckCircle,
    FaClock,
    FaExternalLinkAlt,
    FaMoneyBillWave
} from "react-icons/fa";
import { toast } from "react-hot-toast";
import { formatDateToUK } from "@/lib/dateUtils";

export default function DriverEarningsPage() {
    const { user } = useUser();
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<any>(null);
    const [actionLoading, setActionLoading] = useState(false);
    const [timeRange, setTimeRange] = useState<'all' | 'week' | 'month'>('all');

    const fetchEarnings = async () => {
        if (!user?.email) return;
        try {
            const res = await fetch(`/api/driver/earnings?email=${user.email}`);
            const result = await res.json();
            if (res.ok) {
                setData(result);
            }
        } catch (error) {
            console.error("Failed to fetch earnings:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEarnings();
    }, [user?.email]);

    const handleStripeDashboard = async () => {
        if (!user?.email) return;
        setActionLoading(true);
        try {
            const res = await fetch('/api/stripe/connect/login-link', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: user.email })
            });
            const result = await res.json();
            if (res.ok && result.url) {
                window.open(result.url, '_blank');
            } else {
                toast.error(result.message || "Could not open dashboard");
            }
        } catch (error) {
            toast.error("Something went wrong");
        } finally {
            setActionLoading(false);
        }
    };

    const handleConnectStripe = async () => {
        if (!user?.email) return;
        setActionLoading(true);
        try {
            const res = await fetch('/api/stripe/connect/onboarding', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: user.email })
            });
            const result = await res.json();
            if (res.ok && result.url) {
                window.location.href = result.url;
            } else {
                toast.error(result.message || "Could not start onboarding");
            }
        } catch (error) {
            toast.error("Something went wrong");
        } finally {
            setActionLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#5D7DF3]"></div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-[#110028] dark:text-white">My Earnings</h1>
                    <p className="text-gray-500 dark:text-gray-400">Track and manage your payouts</p>

                    <div className="flex gap-2 mt-4">
                        {(['all', 'week', 'month'] as const).map((range) => (
                            <button
                                key={range}
                                onClick={() => setTimeRange(range)}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize transition-colors ${timeRange === range
                                    ? 'bg-[#110028] dark:bg-white text-white dark:text-[#110028]'
                                    : 'bg-white dark:bg-[#1e1e1e] text-gray-500 dark:text-gray-400 border border-gray-100 dark:border-gray-700 hover:bg-gray-50'
                                    }`}
                            >
                                {range === 'all' ? 'All Time' : `This ${range}`}
                            </button>
                        ))}
                    </div>
                </div>
                {data?.summary.stripeConnected ? (
                    <button
                        onClick={handleStripeDashboard}
                        disabled={actionLoading}
                        className="flex items-center gap-2 px-6 py-3 bg-[#110028] dark:bg-white text-white dark:text-[#110028] rounded-xl font-bold hover:bg-black dark:hover:bg-gray-200 transition-all shadow-lg"
                    >
                        <FaExternalLinkAlt size={14} />
                        {actionLoading ? "Loading..." : "Stripe Dashboard"}
                    </button>
                ) : (
                    <button
                        onClick={handleConnectStripe}
                        disabled={actionLoading}
                        className="flex items-center gap-2 px-6 py-3 bg-[#5D7DF3] text-white rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg"
                    >
                        <FaMoneyBillWave />
                        {actionLoading ? "Starting..." : "Setup Payouts"}
                    </button>
                )}
            </div>



            {/* Filter Logic */}
            {
                (() => {
                    const now = new Date();
                    const filteredHistory = data?.history.filter((job: any) => {
                        if (timeRange === 'all') return true;
                        const jobDate = new Date(job.date);
                        if (timeRange === 'week') {
                            const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                            return jobDate >= weekAgo;
                        }
                        if (timeRange === 'month') {
                            const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
                            return jobDate >= monthAgo;
                        }
                        return true;
                    }) || [];

                    const filteredTotalEarned = filteredHistory.reduce((acc: number, job: any) => acc + (parseFloat(job.amount) || 0), 0).toFixed(2);

                    return (
                        <>
                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                                <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
                                    <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 text-[#5D7DF3] dark:text-blue-400 rounded-2xl flex items-center justify-center mb-4">
                                        <FaWallet size={24} />
                                    </div>
                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                        {timeRange === 'all' ? 'Total Earned' : `Earned this ${timeRange}`}
                                    </p>
                                    <p className="text-3xl font-bold text-[#110028] dark:text-white">
                                        £{timeRange === 'all' ? data?.summary.totalEarned : filteredTotalEarned}
                                    </p>
                                    <div className="mt-2 flex items-center gap-1 text-green-500 text-xs font-bold">
                                        <FaArrowUp />
                                        <span>{timeRange === 'all' ? 'Lifetime' : 'Period'}</span>
                                    </div>
                                </div>

                                <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
                                    <div className="w-12 h-12 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-2xl flex items-center justify-center mb-4">
                                        <FaCheckCircle size={24} />
                                    </div>
                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Paid Out</p>
                                    <p className="text-3xl font-bold text-[#110028] dark:text-white">£{data?.summary.totalPaid}</p>
                                    <p className="mt-2 text-xs text-gray-400 font-medium tracking-tight">Sent to your bank</p>
                                </div>

                                <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
                                    <div className="w-12 h-12 bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-2xl flex items-center justify-center mb-4">
                                        <FaClock size={24} />
                                    </div>
                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Pending Payout</p>
                                    <p className="text-3xl font-bold text-[#110028] dark:text-white">£{data?.summary.totalPending}</p>
                                    <p className="mt-2 text-xs text-gray-400 font-medium tracking-tight">Available after job completion</p>
                                </div>
                            </div>

                            {/* History Table */}
                            <div className="bg-white dark:bg-[#1e1e1e] rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
                                <div className="p-6 border-b border-gray-50 dark:border-gray-800 flex items-center gap-3">
                                    <FaHistory className="text-[#5D7DF3]" />
                                    <h2 className="text-xl font-bold text-[#110028] dark:text-white">Transaction History ({timeRange})</h2>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="bg-gray-50 dark:bg-[#2a2a2a] text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider transition-colors">
                                                <th className="px-6 py-4">Job Info</th>
                                                <th className="px-6 py-4 text-center">Date</th>
                                                <th className="px-6 py-4 text-center">Amount</th>
                                                <th className="px-6 py-4 text-center">Job Status</th>
                                                <th className="px-6 py-4 text-center">Payout Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                                            {filteredHistory.length > 0 ? (
                                                filteredHistory.map((job: any) => (
                                                    <tr key={job.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                                        <td className="px-6 py-4">
                                                            <div className="text-sm font-bold text-[#110028] dark:text-white">{job.pickup.split(',')[0]}</div>
                                                            <div className="text-xs text-gray-400 tracking-tight">to {job.dropoff.split(',')[0]}</div>
                                                        </td>
                                                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400 text-center">
                                                            {formatDateToUK(job.date)}
                                                        </td>
                                                        <td className="px-6 py-4 text-center">
                                                            <span className="text-sm font-bold text-[#110028] dark:text-white">£{job.amount}</span>
                                                        </td>
                                                        <td className="px-6 py-4 text-center">
                                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${job.paymentStatus === 'paid'
                                                                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                                                                : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400'
                                                                }`}>
                                                                {job.paymentStatus === 'paid' ? 'Paid by Customer' : 'Payment Pending'}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-center">
                                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${job.status === 'paid'
                                                                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400'
                                                                : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300'
                                                                }`}>
                                                                {job.status === 'paid' ? 'Transferred' : 'Processing'}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400 font-medium">
                                                        No transactions found for this period.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </>
                    )
                })()
            }
        </div >
    );
}
