"use client";

import { useState, useEffect } from "react";
import { useUser } from "@/components/UserContext";
import SummaryCard from "@/components/dashboard/SummaryCard";
import BookRideForm from "@/components/dashboard/BookRideForm";
import RecentRides from "@/components/dashboard/RecentRides";
import { FaMapMarkerAlt, FaDollarSign, FaClock } from "react-icons/fa";

export default function CustomerDashboard() {
    const { user } = useUser();
    const [stats, setStats] = useState({
        totalRides: "0",
        totalSpent: "0.00",
        hoursTravelled: "0"
    });
    const [recentRides, setRecentRides] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            if (!user?.email) return;

            try {
                const res = await fetch(`/api/customer/dashboard-stats?email=${user.email}`);
                if (res.ok) {
                    const data = await res.json();
                    setStats({
                        totalRides: data.stats.totalRides.toString(),
                        totalSpent: data.stats.totalSpent,
                        hoursTravelled: data.stats.hoursTravelled
                    });
                    setRecentRides(data.recentRides || []);
                }
            } catch (error) {
                console.error("Error fetching dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user?.email) {
            fetchDashboardData();
        } else {
            // If user is not immediately available
            const timer = setTimeout(() => setLoading(false), 2000);
            return () => clearTimeout(timer);
        }
    }, [user?.email]);

    return (
        <div className="flex flex-col gap-8">

            <div>
                <h1 className="text-4xl font-bold text-[#110028] dark:text-white mb-2">Dashboard</h1>
                <p className="text-[#110028] dark:text-gray-300 font-medium">Book a ride and get where you need to go</p>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <SummaryCard
                    icon={<FaMapMarkerAlt />}
                    title="Total Rides"
                    value={loading ? "..." : stats.totalRides}
                    iconBgColor="bg-[linear-gradient(135deg,#6359E8_0%,#110028_100%)]"
                />
                <SummaryCard
                    icon={<FaDollarSign />}
                    title="Total Spent"
                    value={loading ? "..." : `£${stats.totalSpent}`}
                    iconBgColor="bg-[linear-gradient(135deg,#6359E8_0%,#110028_100%)]"
                />
                <SummaryCard
                    icon={<FaClock />}
                    title="Hours Travelled"
                    value={loading ? "..." : stats.hoursTravelled}
                    iconBgColor="bg-[linear-gradient(135deg,#6359E8_0%,#110028_100%)]"
                />
            </div>


            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                <div className="lg:col-span-5">
                    <BookRideForm />
                </div>


                <div className="lg:col-span-7">
                    <RecentRides jobs={recentRides} />
                </div>
            </div>
        </div>
    );
}
