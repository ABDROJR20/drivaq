"use client";

import Image from "next/image";
import { useState } from "react";

export default function AdminDashboard() {
    const [hoveredPoint, setHoveredPoint] = useState<{ x: number, y: number, value: string, label: string } | null>(null);

    const labelStyle = {
        fontFamily: '"Segoe UI", sans-serif',
        fontWeight: 900,
        fontSize: '16px',
        lineHeight: '100%',
        letterSpacing: '0.9px',
    };

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div>
                <h1 className="text-[32px] font-bold text-[#110028] mb-1">Admin Dashboard</h1>
                <p className="text-black text-sm">Welcome back! Here's your business overview.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Users"
                    value="2,543"
                    icon="/Assets/admin user.png"
                />
                <StatCard
                    title="Orders"
                    value="1,234"
                    icon="/Assets/cart.png"
                />
                <StatCard
                    title="Total Revenue"
                    value="£45,231.89"
                    icon="/Assets/dollar.png"
                    iconSize={10}
                />
                <StatCard
                    title="Active Sessions"
                    value="573"
                    icon="/Assets/file report.png"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column (Charts) */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Total Drivers Chart */}
                    <div>
                        <h2
                            className="text-[#110028] mb-4"
                            style={{
                                fontFamily: '"Segoe UI", sans-serif',
                                fontWeight: 700,
                                fontSize: '25px',
                                lineHeight: '100%',
                                letterSpacing: '0%'
                            }}
                        >
                            Total Drivers
                        </h2>
                        <div className="bg-white rounded-[20px] p-6 shadow-sm border border-gray-100">
                            <div className="h-[300px] w-full relative">
                                {/* Mock Chart using SVG for pixel-perfect design match */}
                                <svg viewBox="0 0 800 300" className="w-full h-full overflow-visible">
                                    <defs>
                                        <linearGradient id="driverGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#5D7DF3" stopOpacity="0.8" />
                                            <stop offset="100%" stopColor="#5D7DF3" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>

                                    {/* Grid Lines */}
                                    <line x1="40" y1="250" x2="800" y2="250" stroke="#CBD5E1" strokeWidth="1.2" /> {/* 0.5 */}
                                    <line x1="40" y1="190" x2="800" y2="190" stroke="#CBD5E1" strokeWidth="1.2" /> {/* 0.6 */}
                                    <line x1="40" y1="130" x2="800" y2="130" stroke="#CBD5E1" strokeWidth="1.2" /> {/* 0.7 */}
                                    <line x1="40" y1="70" x2="800" y2="70" stroke="#CBD5E1" strokeWidth="1.2" />  {/* 0.8 */}
                                    <line x1="40" y1="10" x2="800" y2="10" stroke="#CBD5E1" strokeWidth="1.2" />  {/* 0.9 */}
                                    <line x1="40" y1="-50" x2="800" y2="-50" stroke="#CBD5E1" strokeWidth="1.2" /> {/* 1.0 */}

                                    {/* Y-Axis Labels */}
                                    <text x="30" y="255" textAnchor="end" style={labelStyle} className="fill-[#110028]">0.5</text>
                                    <text x="30" y="195" textAnchor="end" style={labelStyle} className="fill-[#110028]">0.6</text>
                                    <text x="30" y="135" textAnchor="end" style={labelStyle} className="fill-[#110028]">0.7</text>
                                    <text x="30" y="75" textAnchor="end" style={labelStyle} className="fill-[#110028]">0.8</text>
                                    <text x="30" y="15" textAnchor="end" style={labelStyle} className="fill-[#110028]">0.9</text>
                                    <text x="30" y="-45" textAnchor="end" style={labelStyle} className="fill-[#110028]">1</text>

                                    {/* X-Axis Labels */}
                                    <text x="135" y="280" textAnchor="middle" style={labelStyle} className="fill-[#110028]">Jan</text>
                                    <text x="325" y="280" textAnchor="middle" style={labelStyle} className="fill-[#110028]">Feb</text>
                                    <text x="515" y="280" textAnchor="middle" style={labelStyle} className="fill-[#110028]">Mar</text>
                                    <text x="705" y="280" textAnchor="middle" style={labelStyle} className="fill-[#110028]">Apr</text>

                                    {/* Area Path */}
                                    <path
                                        d="M135,180 C230,130 280,100 325,80 C420,40 470,30 515,25 C610,15 660,10 705,5 L705,250 L135,250 Z"
                                        fill="url(#driverGradient)"
                                    />
                                    {/* Line Path */}
                                    <path
                                        d="M135,180 C230,130 280,100 325,80 C420,40 470,30 515,25 C610,15 660,10 705,5"
                                        fill="none"
                                        stroke="#5D7DF3"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                    />

                                    {/* Points with Interaction */}
                                    {[
                                        { cx: 135, cy: 180, val: "0.71", label: "Jan" },
                                        { cx: 325, cy: 80, val: "0.86", label: "Feb" },
                                        { cx: 515, cy: 25, val: "0.94", label: "Mar" },
                                        { cx: 705, cy: 5, val: "0.98", label: "Apr" }
                                    ].map((point, i) => (
                                        <g key={i}
                                            onMouseEnter={() => setHoveredPoint({ x: point.cx, y: point.cy, value: point.val, label: point.label })}
                                            onMouseLeave={() => setHoveredPoint(null)}
                                            className="cursor-pointer"
                                        >
                                            <circle cx={point.cx} cy={point.cy} r="6" fill="#5D7DF3" stroke="white" strokeWidth="2" className="transition-all hover:r-8" />
                                            <circle cx={point.cx} cy={point.cy} r="20" fill="transparent" />
                                        </g>
                                    ))}

                                    {/* Tooltip */}
                                    {hoveredPoint && (
                                        <g transform={`translate(${hoveredPoint.x}, ${hoveredPoint.y - 50})`} className="pointer-events-none">
                                            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                                                <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.3" />
                                            </filter>
                                            <rect x="-35" y="-30" width="70" height="35" rx="8" fill="#110028" filter="url(#shadow)" />
                                            <text x="0" y="-8" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontFamily="Segoe UI">
                                                {hoveredPoint.value}
                                            </text>
                                            <path d="M-6,5 L0,11 L6,5 Z" fill="#110028" />
                                        </g>
                                    )}
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Total Ratings Chart */}
                    <div>
                        <h2
                            className="text-[#110028] mb-4"
                            style={{
                                fontFamily: '"Segoe UI", sans-serif',
                                fontWeight: 700,
                                fontSize: '25px',
                                lineHeight: '100%',
                                letterSpacing: '0%'
                            }}
                        >
                            Total Ratings
                        </h2>
                        <div className="bg-white rounded-[20px] p-6 shadow-sm border border-gray-100">
                            <div className="h-[300px] w-full flex items-end justify-between px-4 sm:px-10 pb-4 gap-2">
                                <Bar label="Jan" height="30%" />
                                <Bar label="Feb" height="80%" />
                                <Bar label="Mar" height="50%" />
                                <Bar label="Apr" height="65%" />
                                <Bar label="May" height="10%" />
                            </div>
                        </div>
                    </div>

                </div>

                {/* Right Column (Jobs Posting) */}
                <div className="space-y-10">
                    <div>
                        {/* Invisible heading for alignment with Left Column */}
                        <h2
                            className="invisible mb-4"
                            style={{
                                fontFamily: '"Segoe UI", sans-serif',
                                fontWeight: 700,
                                fontSize: '25px',
                                lineHeight: '100%',
                                letterSpacing: '0%'
                            }}
                        >
                            Placeholder
                        </h2>
                        <div className="bg-white rounded-[20px] p-6 shadow-sm border border-gray-100 flex flex-col">
                            <h2
                                className="text-[#110028] mb-6 text-center"
                                style={{
                                    fontFamily: '"Segoe UI", sans-serif',
                                    fontWeight: 700,
                                    fontSize: '25px',
                                    lineHeight: '100%',
                                    letterSpacing: '0%'
                                }}
                            >
                                Jobs Posting
                            </h2>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="border border-blue-200 rounded-lg p-3 flex flex-col items-center justify-center gap-2 hover:bg-blue-50 transition-colors cursor-pointer text-center h-28 shadow-sm">
                                    <div className="w-10 h-10 relative rounded-full overflow-hidden shrink-0">
                                        <Image
                                            src="/Assets/female drivers.png"
                                            alt="Female Drivers"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <span className="text-xs font-bold text-gray-700">Female Drivers</span>
                                </div>

                                <div className="border border-blue-200 rounded-lg p-3 flex flex-col items-center justify-center gap-2 hover:bg-blue-50 transition-colors cursor-pointer text-center h-28 shadow-sm">
                                    <div className="w-10 h-10 relative rounded-full overflow-hidden shrink-0">
                                        <Image
                                            src="/Assets/male drivers.png"
                                            alt="Male Drivers"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <span className="text-xs font-bold text-gray-700">Male Drivers</span>
                                </div>
                            </div>

                            <button className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/20 mt-17">
                                Add Jobs
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

function StatCard({ title, value, icon, iconSize = 20 }: { title: string, value: string, icon: string, iconSize?: number }) {
    return (
        <div className="bg-white rounded-[20px] p-5 flex items-center gap-4 shadow-sm border border-gray-100">
            <div
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "linear-gradient(147.84deg, #6359E8 7.16%, #110028 92.84%)" }}
            >
                <Image
                    src={icon}
                    alt={title}
                    width={iconSize}
                    height={iconSize}
                    className="object-contain grayscale brightness-0 invert opacity-100"
                    unoptimized
                />
            </div>
            <div>
                <p className="text-xs font-bold text-[#110028] mb-0.5">{title}</p>
                <p className="text-lg font-bold text-[#110028]">{value}</p>
            </div>
        </div>
    );
}

function Bar({ label, height }: { label: string, height: string }) {
    return (
        <div className="flex flex-col items-center gap-2 sm:gap-3 flex-1 min-w-[40px] group">
            <div className="w-full bg-gray-100 rounded-t-lg h-[250px] relative flex items-end justify-center overflow-hidden bg-transparent">
                <div
                    className="w-full bg-[#5D7DF3] rounded-sm transition-all duration-500 group-hover:bg-blue-600"
                    style={{ height: height }}
                />
            </div>
            <span
                className="text-[#110028] text-[9px] sm:text-[10.77px] text-center w-full truncate px-1"
                style={{
                    fontFamily: '"Segoe UI", sans-serif',
                    fontWeight: 700,
                    lineHeight: '100%',
                    letterSpacing: '0.9px'
                }}
            >{label}</span>
        </div>
    );
}
