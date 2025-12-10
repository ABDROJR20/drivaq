"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface CustomDatePickerProps {
    value: string;
    onChange: (date: string) => void;
    label: string;
}

export default function CustomDatePicker({ value, onChange, label }: CustomDatePickerProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [viewDate, setViewDate] = useState(new Date());
    const containerRef = useRef<HTMLDivElement>(null);

    // Initialize viewDate from value if present
    useEffect(() => {
        if (value) {
            setViewDate(new Date(value));
        }
    }, []);

    // Close on click outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const daysInMonth = (date: Date) => {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    };

    const firstDayOfMonth = (date: Date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    };

    const handlePrevMonth = () => {
        setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
    };

    const handleDateClick = (day: number) => {
        const selectedDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
        // Format to YYYY-MM-DD (safe for local time sticking)
        // We use string manipulation to avoid timezone shifts
        const year = selectedDate.getFullYear();
        const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
        const d = String(day).padStart(2, '0');

        onChange(`${year}-${month}-${d}`);
        setIsOpen(false);
    };

    const isToday = (day: number) => {
        const today = new Date();
        return day === today.getDate() &&
            viewDate.getMonth() === today.getMonth() &&
            viewDate.getFullYear() === today.getFullYear();
    };

    const isSelected = (day: number) => {
        if (!value) return false;
        const selected = new Date(value);
        return day === selected.getDate() &&
            viewDate.getMonth() === selected.getMonth() &&
            viewDate.getFullYear() === selected.getFullYear();
    };

    const renderDays = () => {
        const days = [];
        const totalDays = daysInMonth(viewDate);
        const startDay = firstDayOfMonth(viewDate);

        // Branding colors
        const bgSelected = "bg-[#5D7DF3]";
        const textSelected = "text-white";
        const bgHover = "hover:bg-blue-50";
        const textToday = "text-[#5D7DF3] font-bold";

        // Empty slots for previous month
        for (let i = 0; i < startDay; i++) {
            days.push(<div key={`empty-${i}`} className="w-8 h-8 md:w-10 md:h-10"></div>);
        }

        for (let day = 1; day <= totalDays; day++) {
            const selected = isSelected(day);
            const today = isToday(day);

            days.push(
                <button
                    key={day}
                    onClick={() => handleDateClick(day)}
                    className={`
                        w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-sm transition-all
                        ${selected ? `${bgSelected} ${textSelected} shadow-lg shadow-blue-500/30` : `${bgHover} text-gray-700`}
                        ${!selected && today ? textToday : ""}
                    `}
                >
                    {day}
                </button>
            );
        }
        return days;
    };

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    return (
        <div className="space-y-3 w-full" ref={containerRef}>
            <label className="flex items-center gap-2 text-base font-bold text-[#110028]">
                <div className="relative w-5 h-5">
                    <Image
                        src="/Assets/calender.png"
                        alt="Date"
                        fill
                        className="object-contain"
                    />
                </div>
                {label}
            </label>
            <div className="relative">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none z-10">
                    <Image
                        src="/Assets/calender.png"
                        alt="Date"
                        fill
                        className="object-contain opacity-40"
                    />
                </div>

                {/* Trigger Button pretending to be Input */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full pl-14 pr-6 py-4 rounded-xl border border-[#5D7DF3] bg-[#E0E7FF] text-left text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 relative transition-all"
                >
                    {value ? value : <span className="text-gray-500">Select Date</span>}
                </button>

                {isOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4 lg:absolute lg:inset-auto lg:top-full lg:left-0 lg:block lg:bg-transparent lg:p-0 lg:mt-2 animate-in fade-in zoom-in-95 duration-200">
                        {/* Mobile Backdrop */}
                        <div className="absolute inset-0 lg:hidden" onClick={() => setIsOpen(false)} />

                        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 w-full max-w-[360px] lg:w-[360px] p-6 relative z-10">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-6">
                                <button
                                    onClick={(e) => { e.stopPropagation(); handlePrevMonth(); }}
                                    className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors"
                                >
                                    <FaChevronLeft size={14} />
                                </button>
                                <h3 className="text-lg font-bold text-[#110028]">
                                    {monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}
                                </h3>
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleNextMonth(); }}
                                    className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors"
                                >
                                    <FaChevronRight size={14} />
                                </button>
                            </div>

                            {/* Weekday Headers */}
                            <div className="grid grid-cols-7 mb-2 text-center">
                                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                                    <div key={day} className="text-xs font-bold text-gray-400 py-1">
                                        {day}
                                    </div>
                                ))}
                            </div>

                            {/* Calendar Grid */}
                            <div className="grid grid-cols-7 gap-y-1 justify-items-center">
                                {renderDays()}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
