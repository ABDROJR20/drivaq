"use client";

import { X, Truck, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface RoleSelectionModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const RoleSelectionModal = ({ isOpen, onClose }: RoleSelectionModalProps) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsVisible(true);
            document.body.style.overflow = "hidden";
        } else {
            const timer = setTimeout(() => setIsVisible(false), 300);
            document.body.style.overflow = "unset";
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isVisible && !isOpen) return null;

    return (
        <div
            className={`fixed inset-0 z-[100] overflow-y-auto transition-all duration-300 ${isOpen ? "bg-black/60 backdrop-blur-sm opacity-100" : "bg-transparent opacity-0 pointer-events-none"
                }`}
            onClick={onClose}
        >
            <div className="flex min-h-full items-center justify-center p-4">
                <div
                    className={`relative w-full max-w-2xl bg-[#0a001a] rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden border border-[#5868FF]/20 transition-all duration-300 transform ${isOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-8"
                        }`}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                        backgroundImage: "radial-gradient(circle at center, #1a0b3b 0%, #050014 100%)"
                    }}
                >
                    {/* Background Pattern (Simulated with faint circles/text if needed, or just dark gradient) */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                        style={{
                            backgroundImage: "url('/Assets/Drivaq_Logo-White 1.png')",
                            backgroundSize: "100px",
                            backgroundRepeat: "space"
                        }}
                    />

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                    >
                        <X size={24} />
                    </button>

                    <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-10 tracking-wide">
                        Please Select Your Role
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-lg mx-auto">
                        {/* Driver Option */}
                        <Link
                            href="/driver/auth/sign-up"
                            className="group flex flex-col items-center justify-center gap-4 py-10 px-6 rounded-xl border-2 border-[#5868FF] bg-transparent hover:bg-[#5868FF]/10 transition-all duration-300"
                        >
                            <Truck className="w-12 h-12 text-white group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
                            <span className="text-white font-bold text-lg tracking-widest uppercase">Driver</span>
                        </Link>

                        {/* Customer Option */}
                        <Link
                            href="/customer/auth/sign-up"
                            className="group flex flex-col items-center justify-center gap-4 py-10 px-6 rounded-xl border-2 border-[#5868FF] bg-transparent hover:bg-[#5868FF]/10 transition-all duration-300"
                        >
                            <ShieldCheck className="w-12 h-12 text-white group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
                            <span className="text-white font-bold text-lg tracking-widest uppercase">Customer</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RoleSelectionModal;
