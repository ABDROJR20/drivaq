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
    iconSrc: string;
}

export default function CustomSelect({ value, onChange, options, label, iconSrc }: CustomSelectProps) {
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

    const selectedLabel = options.find(opt => opt.value == value)?.label || value;

    return (
        <div className="space-y-3 w-full" ref={containerRef}>
            <label className="flex items-center gap-2 text-base font-bold text-[#110028]">
                <div className="relative w-5 h-5">
                    <Image
                        src={iconSrc}
                        alt={label}
                        fill
                        className="object-contain"
                    />
                </div>
                {label}
            </label>
            <div className="relative">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none z-10">
                    <Image
                        src={iconSrc}
                        alt={label}
                        fill
                        className="object-contain opacity-40"
                    />
                </div>

                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none z-10 text-gray-400">
                    <FaChevronDown size={12} />
                </div>

                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full pl-14 pr-12 py-4 rounded-xl border border-[#5D7DF3] bg-[#E0E7FF] text-left text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 relative transition-all truncate"
                >
                    {selectedLabel}
                </button>

                {isOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4 lg:absolute lg:inset-auto lg:top-full lg:left-0 lg:block lg:bg-transparent lg:p-0 lg:mt-2 animate-in fade-in zoom-in-95 duration-200">
                        {/* Mobile Backdrop */}
                        <div className="absolute inset-0 lg:hidden" onClick={() => setIsOpen(false)} />

                        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 w-full max-w-[360px] lg:w-full overflow-hidden relative z-10 max-h-[300px] overflow-y-auto custom-scrollbar">
                            {options.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onChange(option.value);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full text-left px-6 py-3 text-sm font-medium transition-colors hover:bg-blue-50 flex items-center justify-between
                                        ${value == option.value ? "bg-blue-50 text-[#5D7DF3]" : "text-gray-700"}
                                    `}
                                >
                                    {option.label}
                                    {value == option.value && (
                                        <span className="w-2 h-2 rounded-full bg-[#5D7DF3]"></span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
