"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { FaChevronDown } from "react-icons/fa";

interface Option {
    value: string | number;
    label: string | number;
}

interface CustomSelectProps {
    value: string | number;
    onChange: (value: string | number) => void;
    options: Option[];
    label: string;
    iconSrc?: string;
    placeholder?: string;
}

export default function CustomSelect({ value, onChange, options, label, iconSrc, placeholder }: CustomSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const selectedOption = options.find(opt => opt.value == value);
    const displayValue = selectedOption ? selectedOption.label : value;

    return (
        <div className="space-y-3 w-full" ref={containerRef}>
            <label className="flex items-center gap-2 text-base font-bold text-[#110028] dark:text-white">
                {iconSrc && (
                    <div className="relative w-5 h-5">
                        <Image
                            src={iconSrc}
                            alt={label}
                            fill
                            className="object-contain dark:invert"
                        />
                    </div>
                )}
                {label}
            </label>
            <div className="relative">
                {iconSrc && (
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none z-10">
                        <Image
                            src={iconSrc}
                            alt={label}
                            fill
                            className="object-contain opacity-40 dark:invert"
                        />
                    </div>
                )}

                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none z-10 text-gray-400">
                    <FaChevronDown size={12} />
                </div>

                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className={`w-full ${iconSrc ? "pl-14" : "pl-6"} pr-12 h-[56px] flex items-center rounded-xl border border-[#5D7DF3] dark:border-gray-600 bg-[#E0E7FF] dark:bg-[#2a2a2a] text-left text-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 relative transition-all`}
                >
                    <span className="truncate w-full">
                        {(displayValue !== "" && displayValue !== undefined && displayValue !== null) ? displayValue : <span className="text-gray-500 dark:text-gray-400">{placeholder || "Select"}</span>}
                    </span>
                </button>

                {isOpen && (
                    <>
                        {/* Mobile Modal */}
                        <div className="lg:hidden fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4 animate-in fade-in duration-200">
                            <div className="absolute inset-0" onClick={() => setIsOpen(false)} />
                            <div className="relative z-10 w-full max-w-[360px] bg-white dark:bg-[#1e1e1e] rounded-2xl shadow-xl overflow-hidden max-h-[300px] overflow-y-auto custom-scrollbar">
                                {options.map((option) => (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onChange(option.value);
                                            setIsOpen(false);
                                        }}
                                        className={`w-full text-left px-6 py-3 text-sm font-medium transition-colors hover:bg-blue-50 dark:hover:bg-white/5 flex items-center justify-between
                                            ${value == option.value ? "bg-blue-50 dark:bg-white/10 text-[#5D7DF3] dark:text-blue-400" : "text-gray-700 dark:text-gray-200"}
                                        `}
                                    >
                                        {option.label}
                                        {value == option.value && (
                                            <span className="w-2 h-2 rounded-full bg-[#5D7DF3] dark:bg-blue-400"></span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Desktop Dropdown */}
                        <div className="hidden lg:block absolute bottom-full left-0 mb-2 z-[99] w-full bg-white dark:bg-[#1e1e1e] rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden max-h-[300px] overflow-y-auto custom-scrollbar animate-in fade-in zoom-in-95 duration-200">
                            {options.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onChange(option.value);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full text-left px-6 py-3 text-sm font-medium transition-colors hover:bg-blue-50 dark:hover:bg-white/5 flex items-center justify-between
                                            ${value == option.value ? "bg-blue-50 dark:bg-white/10 text-[#5D7DF3] dark:text-blue-400" : "text-gray-700 dark:text-gray-200"}
                                        `}
                                >
                                    {option.label}
                                    {value == option.value && (
                                        <span className="w-2 h-2 rounded-full bg-[#5D7DF3] dark:bg-blue-400"></span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
