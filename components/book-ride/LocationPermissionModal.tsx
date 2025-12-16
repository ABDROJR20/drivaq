import Image from "next/image";
import React from "react";
import { FaMapMarkerAlt, FaTimes } from "react-icons/fa";

interface LocationPermissionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAllow: (type: 'precise' | 'approximate') => void;
}

export default function LocationPermissionModal({ isOpen, onClose, onAllow }: LocationPermissionModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="relative w-full max-w-md bg-[#EBEFFF] rounded-3xl p-6 md:p-8 flex flex-col items-center shadow-xl">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-[#110028] hover:text-gray-600 transition-colors"
                >
                    <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center text-white text-xs">
                        <FaTimes />
                    </div>
                </button>

                {/* Title */}
                <h2 className="text-xl md:text-2xl font-bold text-[#110028] text-center mb-8 px-4 leading-tight">
                    Allow Maps to Access this device&apos;s precise location?
                </h2>

                {/* Map Circles */}
                <div className="flex justify-center gap-6 mb-8 w-full">
                    {/* Precise */}
                    <div className="flex flex-col items-center gap-3">
                        <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-[#110028] overflow-hidden bg-gray-200">
                            {/* Mock Map BG */}
                            <div className="absolute inset-0 opacity-50">
                                <Image
                                    src="/Assets/Background.png"
                                    alt="Map"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Pin Icon for Precise */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <FaMapMarkerAlt className="text-3xl text-[#110028]" />
                            </div>
                        </div>
                        <span className="text-[#110028] font-bold text-sm">Precise</span>
                    </div>

                    {/* Approximate */}
                    <div className="flex flex-col items-center gap-3">
                        <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full border border-gray-400 overflow-hidden bg-white opacity-60">
                            {/* Mock Map BG */}
                            <div className="absolute inset-0 opacity-40">
                                <Image
                                    src="/Assets/Background.png"
                                    alt="Map"
                                    fill
                                    className="object-cover scale-150"
                                />
                            </div>
                            {/* No pin or distinct marker for approximate */}
                        </div>
                        <span className="text-[#110028] font-bold text-sm">Approximate</span>
                    </div>
                </div>

                {/* Buttons */}
                <div className="w-full space-y-3">
                    <button
                        onClick={() => onAllow('precise')}
                        className="w-full py-3.5 rounded-xl bg-[#5D7DF3] text-white font-bold text-sm hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                    >
                        While using this time
                    </button>
                    <button
                        onClick={() => onAllow('precise')}
                        className="w-full py-3.5 rounded-xl bg-[#110028] text-white font-bold text-sm hover:bg-black transition-colors shadow-lg"
                    >
                        Only this time
                    </button>
                    <button
                        onClick={onClose}
                        className="w-full py-3.5 rounded-xl border border-[#5D7DF3] text-[#110028] font-bold text-sm hover:bg-blue-50 transition-colors"
                    >
                        Don&apos;t Allow
                    </button>
                </div>
            </div>
        </div>
    );
}
