"use client";

import Image from "next/image";

import { useState, useEffect } from "react";

const getControlPoint = (current: any, previous: any, next: any, reverse?: boolean) => {
    const p = previous || current;
    const n = next || current;
    const smoothing = 0.2;
    const lengthX = n.x - p.x;
    const lengthY = n.y - p.y;
    const length = Math.sqrt(Math.pow(lengthX, 2) + Math.pow(lengthY, 2)) * smoothing;
    const angle = Math.atan2(lengthY, lengthX) + (reverse ? Math.PI : 0);
    const x = current.x + Math.cos(angle) * length;
    const y = current.y + Math.sin(angle) * length;
    return { x, y };
};

const getSmoothPath = (points: any[]) => {
    if (points.length === 0) return "";
    let d = `M ${points[0].x},${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
        const cp1 = getControlPoint(points[i - 1], points[i - 2], points[i]);
        const cp2 = getControlPoint(points[i], points[i - 1], points[i + 1], true);
        d += ` C ${cp1.x},${cp1.y} ${cp2.x},${cp2.y} ${points[i].x},${points[i].y}`;
    }
    return d;
};

export default function AdminDashboard() {
    const [hoveredPoint, setHoveredPoint] = useState<{ x: number, y: number, value: string, label: string } | null>(null);
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalOrders: 0,
        totalRevenue: 0,
        activeSessions: 0
    });
    const [driverChartData, setDriverChartData] = useState<any[]>([]);
    const [ratingChartData, setRatingChartData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const res = await fetch('/api/admin/dashboard');
                const data = await res.json();
                if (res.ok) {
                    setStats(data.stats);
                    setDriverChartData(data.charts.drivers);
                    setRatingChartData(data.charts.ratings);
                }
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
                import('react-hot-toast').then(({ toast }) => toast.error("Failed to load dashboard data"));
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    // Helper to generate SVG path for driver chart
    const getChartPath = (data: any[], width: number, height: number, isArea: boolean = false) => {
        if (!data || data.length === 0) return { d: "", points: [] };

        // Find max value to normalize, default to 10 if 0
        const maxVal = Math.max(...data.map(d => d.value), 10);
        // Padding
        const paddingX = 200;
        const drawingWidth = width - 400; // Keep centered
        const stepX = data.length > 1 ? drawingWidth / (data.length - 1) : 0;

        // Map points: value 0 is at y=250 (bottom line), value max is at y=5 (top)
        const points = data.map((d, i) => {
            const x = 200 + (i * stepX);
            // Normalize value to 0-1 range then map to height (250 down to 5)
            // y = 250 - (value / maxVal) * (245)
            const y = 250 - (d.value / maxVal) * 245;
            return { x, y, val: d.value, label: d.label };
        });

        const pathD = getSmoothPath(points);

        if (isArea) {
            const areaD = pathD + ` L${points[points.length - 1].x},250 L${points[0].x},250 Z`;
            return { d: areaD, points };
        }

        return { d: pathD, points };
    };

    const { d: linePath, points: chartPoints } = getChartPath(driverChartData, 1200, 300);
    const { d: areaPath } = getChartPath(driverChartData, 1200, 300, true);

    const labelStyle = {
        fontFamily: '"Segoe UI", sans-serif',
        fontWeight: 900,
        fontSize: '16px',
        lineHeight: '100%',
        letterSpacing: '0.9px',
    };

    return (
        <div className="space-y-8">

            <div>
                <h1 className="text-[32px] font-bold text-[#110028] mb-1">Admin Dashboard</h1>
                <p className="text-black text-sm">Welcome back! Here's your business overview.</p>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Users"
                    value={loading ? "..." : stats.totalUsers.toLocaleString()}
                    icon="/Assets/admin user.png"
                />
                <StatCard
                    title="Orders"
                    value={loading ? "..." : stats.totalOrders.toLocaleString()}
                    icon="/Assets/cart.png"
                />
                <StatCard
                    title="Total Revenue"
                    value={loading ? "..." : `£${stats.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                    icon="/Assets/dollar.png"
                    iconSize={10}
                />
                <StatCard
                    title="Active Sessions"
                    value={loading ? "..." : stats.activeSessions.toLocaleString()}
                    icon="/Assets/file report.png"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column (Charts) */}
                <div className="lg:col-span-3 space-y-8">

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
                                <svg viewBox="0 0 1200 300" className="w-full h-full overflow-visible">
                                    <defs>
                                        <linearGradient id="driverGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#5D7DF3" stopOpacity="0.8" />
                                            <stop offset="100%" stopColor="#5D7DF3" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>

                                    {/* Grid Lines */}
                                    <line x1="40" y1="250" x2="1160" y2="250" stroke="#CBD5E1" strokeWidth="1.2" /> {/* 0.5 */}
                                    <line x1="40" y1="190" x2="1160" y2="190" stroke="#CBD5E1" strokeWidth="1.2" /> {/* 0.6 */}
                                    <line x1="40" y1="130" x2="1160" y2="130" stroke="#CBD5E1" strokeWidth="1.2" /> {/* 0.7 */}
                                    <line x1="40" y1="70" x2="1160" y2="70" stroke="#CBD5E1" strokeWidth="1.2" />  {/* 0.8 */}
                                    <line x1="40" y1="10" x2="1160" y2="10" stroke="#CBD5E1" strokeWidth="1.2" />  {/* 0.9 */}
                                    <line x1="40" y1="-50" x2="1160" y2="-50" stroke="#CBD5E1" strokeWidth="1.2" /> {/* 1.0 */}

                                    {/* Y-Axis Labels */}
                                    <text x="30" y="255" textAnchor="end" style={labelStyle} className="fill-[#110028]">0.5</text>
                                    <text x="30" y="195" textAnchor="end" style={labelStyle} className="fill-[#110028]">0.6</text>
                                    <text x="30" y="135" textAnchor="end" style={labelStyle} className="fill-[#110028]">0.7</text>
                                    <text x="30" y="75" textAnchor="end" style={labelStyle} className="fill-[#110028]">0.8</text>
                                    <text x="30" y="15" textAnchor="end" style={labelStyle} className="fill-[#110028]">0.9</text>
                                    <text x="30" y="-45" textAnchor="end" style={labelStyle} className="fill-[#110028]">1</text>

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

                                    {/* X-Axis Labels - Dynamic */}
                                    {chartPoints && chartPoints.map((p: any, i: number) => (
                                        <text key={i} x={p.x} y="280" textAnchor="middle" style={labelStyle} className="fill-[#110028]">{p.label}</text>
                                    ))}

                                    {/* Area Path - Dynamic */}
                                    {areaPath && (
                                        <path
                                            d={areaPath}
                                            fill="url(#driverGradient)"
                                        />
                                    )}
                                    {/* Line Path - Dynamic */}
                                    {linePath && (
                                        <path
                                            d={linePath}
                                            fill="none"
                                            stroke="#5D7DF3"
                                            strokeWidth="3"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    )}

                                    {/* Points with Interaction - Dynamic */}
                                    {chartPoints && chartPoints.map((point: any, i: number) => (
                                        <g key={i}
                                            onMouseEnter={() => setHoveredPoint({ x: point.x, y: point.y, value: point.val.toString(), label: point.label })}
                                            onMouseLeave={() => setHoveredPoint(null)}
                                            className="cursor-pointer"
                                        >
                                            <circle cx={point.x} cy={point.y} r="6" fill="#5D7DF3" stroke="white" strokeWidth="2" className="transition-all hover:r-8" />
                                            <circle cx={point.x} cy={point.y} r="20" fill="transparent" />
                                        </g>
                                    ))}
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
                                {ratingChartData.length > 0 ? ratingChartData.map((d, i) => (
                                    <Bar key={i} label={d.label} height={`${(d.value / 5) * 100}%`} />
                                )) : (
                                    <p className="w-full text-center text-gray-400 self-center">No ratings data yet</p>
                                )}
                            </div>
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
