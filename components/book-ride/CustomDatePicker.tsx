"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface CustomDatePickerProps {
    value: string;
    onChange: (date: string) => void;
    label: string;
    iconSrc?: string;
}

export default function CustomDatePicker({ value, onChange, label, iconSrc = "/Assets/calender.png" }: CustomDatePickerProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [viewDate, setViewDate] = useState(new Date());
    const containerRef = useRef<HTMLDivElement>(null);

    // Initialize viewDate from value if present
    useEffect(() => {
        if (value) {
            setViewDate(new Date(value));
        }
    }, [value]);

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

    const [showYearPicker, setShowYearPicker] = useState(false);
    const scrollRef = useRef<HTMLButtonElement>(null);

    // Scroll to current year when picker opens
    useEffect(() => {
        if (showYearPicker && scrollRef.current) {
            scrollRef.current.scrollIntoView({ block: "center", behavior: "auto" });
        }
    }, [showYearPicker]);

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
        // Format to YYYY-MM-DD
        const year = selectedDate.getFullYear();
        const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
        const d = String(day).padStart(2, '0');

        onChange(`${year}-${month}-${d}`);
        setIsOpen(false);
    };

    const handleYearClick = (year: number) => {
        const newDate = new Date(viewDate);
        newDate.setFullYear(year);
        setViewDate(newDate);
        setShowYearPicker(false);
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

    const renderYears = () => {
        const currentYear = new Date().getFullYear();
        const startYear = currentYear; // Only current year and future
        const endYear = currentYear + 10; // Limit to 10 years ahead
        const years = [];

        for (let year = startYear; year <= endYear; year++) {
            const isActiveYear = year === viewDate.getFullYear();
            years.push(
                <button
                    key={year}
                    ref={isActiveYear ? scrollRef : null}
                    onClick={(e) => { e.stopPropagation(); handleYearClick(year); }}
                    className={`
                        px-4 py-2 text-sm font-semibold rounded-full transition-colors
                        ${isActiveYear ? 'bg-[#5D7DF3] text-white shadow-md' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10'}
                    `}
                >
                    {year}
                </button>
            );
        }
        return years;
    };

    const renderDays = () => {
        const days = [];
        const totalDays = daysInMonth(viewDate);
        const startDay = firstDayOfMonth(viewDate);
        const todayDate = new Date();
        todayDate.setHours(0, 0, 0, 0);

        const bgSelected = "bg-[#5D7DF3]";
        const textSelected = "text-white";
        const bgHover = "hover:bg-blue-50";
        const textToday = "border-2 border-[#5D7DF3] text-[#5D7DF3] font-bold";
        const disabledClass = "opacity-30 cursor-not-allowed text-gray-400";

        for (let i = 0; i < startDay; i++) {
            days.push(<div key={`empty-${i}`} className="w-8 h-8 md:w-10 md:h-10"></div>);
        }

        for (let day = 1; day <= totalDays; day++) {
            const currentDayDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
            const isPast = currentDayDate < todayDate;
            const selected = isSelected(day);
            const today = isToday(day);

            days.push(
                <button
                    key={day}
                    onClick={() => !isPast && handleDateClick(day)}
                    disabled={isPast}
                    className={`
                        w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-sm transition-all
                        ${isPast ? disabledClass : (selected ? `${bgSelected} ${textSelected} shadow-lg shadow-blue-500/30` : `${bgHover} dark:hover:bg-white/10 text-gray-700 dark:text-gray-300`)}
                        ${!selected && today && !isPast ? textToday : ""}
                    `}
                >
                    {day}
                </button>
            );
        }
        return days;
    };

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    const CalendarContent = () => (
        <>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                {!showYearPicker && (
                    <button
                        onClick={(e) => { e.stopPropagation(); handlePrevMonth(); }}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-600 dark:text-gray-400 transition-colors"
                    >
                        <FaChevronLeft size={14} />
                    </button>
                )}

                <div className={`flex items-center gap-2 ${showYearPicker ? 'w-full justify-center' : ''}`}>
                    <span className="text-lg font-bold text-[#110028] dark:text-white">
                        {!showYearPicker ? monthNames[viewDate.getMonth()] : 'Select Year'}
                    </span>
                    <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setShowYearPicker(!showYearPicker); }}
                        className="text-lg font-bold text-[#110028] dark:text-white hover:text-[#5D7DF3] transition-colors flex items-center gap-1"
                    >
                        {viewDate.getFullYear()}
                        <FaChevronRight className={`text-xs transition-transform ${showYearPicker ? 'rotate-90' : ''}`} />
                    </button>
                </div>

                {!showYearPicker && (
                    <button
                        onClick={(e) => { e.stopPropagation(); handleNextMonth(); }}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-600 dark:text-gray-400 transition-colors"
                    >
                        <FaChevronRight size={14} />
                    </button>
                )}
            </div>

            {showYearPicker ? (
                <div className="h-[280px] overflow-y-auto grid grid-cols-3 gap-2 px-2 custom-scrollbar">
                    {renderYears()}
                </div>
            ) : (
                <>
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
                </>
            )}
        </>
    );

    const formatDisplayDate = (dateStr: string) => {
        if (!dateStr) return "";
        const parts = dateStr.split(/[-/]/);
        if (parts.length === 3 && parts[0].length === 4) {
            return `${parts[2]}/${parts[1]}/${parts[0]}`;
        }
        return dateStr;
    };

    return (
        <div className="space-y-3 w-full" ref={containerRef}>
            <label className="flex items-center gap-2 text-base font-bold text-[#110028] dark:text-white">
                <div className="relative w-5 h-5">
                    <Image
                        src={iconSrc}
                        alt="Date"
                        fill
                        className="object-contain dark:invert"
                    />
                </div>
                {label}
            </label>
            <div className="relative">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none z-10">
                    <Image
                        src={iconSrc}
                        alt="Date"
                        fill
                        className="object-contain opacity-40 dark:invert"
                    />
                </div>

                {/* Trigger Button pretending to be Input */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full pl-14 pr-6 h-[56px] flex items-center rounded-xl border border-[#5D7DF3] dark:border-gray-600 bg-[#E0E7FF] dark:bg-[#2a2a2a] text-left text-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 relative transition-all whitespace-nowrap overflow-hidden"
                >
                    {value ? formatDisplayDate(value) : <span className="text-gray-500 dark:text-gray-400">Select Date</span>}
                </button>

                {isOpen && (
                    <>
                        {/* Mobile Modal */}
                        <div className="lg:hidden fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4 animate-in fade-in duration-200">
                            <div className="absolute inset-0" onClick={() => setIsOpen(false)} />
                            <div className="relative z-10 w-full max-w-[360px] bg-white dark:bg-[#1e1e1e] rounded-2xl shadow-xl p-6">
                                <CalendarContent />
                            </div>
                        </div>

                        {/* Desktop Dropdown */}
                        <div className="hidden lg:block absolute bottom-full left-0 mb-2 z-[99] w-[320px] bg-white dark:bg-[#1e1e1e] rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 p-5 animate-in fade-in zoom-in-95 duration-200">
                            <CalendarContent />
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
