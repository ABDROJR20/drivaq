"use client";

import SummaryCard from "@/components/dashboard/SummaryCard";
import BookRideForm from "@/components/dashboard/BookRideForm";
import RecentRides from "@/components/dashboard/RecentRides";
import { FaMapMarkerAlt, FaDollarSign, FaClock } from "react-icons/fa";

export default function CustomerDashboard() {
    return (
        <div className="flex flex-col gap-8">
            {/* Header Section */}
            <div>
                <h1 className="text-4xl font-bold text-[#110028] mb-2">Dashboard</h1>
                <p className="text-[#110028] font-medium">Book a ride and get where you need to go</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <SummaryCard
                    icon={<FaMapMarkerAlt />}
                    title="Total Rides"
                    value="12"
                    iconBgColor="bg-[linear-gradient(135deg,#6359E8_0%,#110028_100%)]"
                />
                <SummaryCard
                    icon={<FaDollarSign />}
                    title="Total Spent"
                    value="£245.60"
                    iconBgColor="bg-[linear-gradient(135deg,#6359E8_0%,#110028_100%)]"
                />
                <SummaryCard
                    icon={<FaClock />}
                    title="Hours Traveled"
                    value="18.5"
                    iconBgColor="bg-[linear-gradient(135deg,#6359E8_0%,#110028_100%)]"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Book Ride Form - Takes 5 columns on large screens */}
                <div className="lg:col-span-5">
                    <BookRideForm />
                </div>

                {/* Recent Rides - Takes 7 columns on large screens */}
                <div className="lg:col-span-7">
                    <RecentRides />
                </div>
            </div>
        </div>
    );
}
