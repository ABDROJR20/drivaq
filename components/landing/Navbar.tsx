"use client";

import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { useState } from "react";
import RoleSelectionModal from "./RoleSelectionModal";

interface NavbarProps {
    onOpenWaitlist: () => void;
}

const Navbar = ({ onOpenWaitlist }: NavbarProps) => {
    const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);

    return (
        <>
            <nav className="absolute top-0 w-full z-50 px-4 md:px-6 py-4 flex justify-between items-center max-w-7xl mx-auto left-0 right-0">
                <div className="flex items-center gap-2">
                    <Link href="/">
                        <div className="relative w-24 md:w-32 h-8 md:h-10 cursor-pointer">
                            <Image
                                src="/Assets/Drivaq_Logo-White 1.png"
                                alt="Drivaq Logo"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </Link>
                </div>

                <div className="flex items-center gap-2 md:gap-4">
                    <button
                        onClick={() => setIsRoleModalOpen(true)}
                        className="px-5 py-2.5 bg-[#5D7DF3] hover:bg-[#4b66d1] text-white rounded-xl font-bold transition-all shadow-lg text-sm md:text-base"
                    >
                        Sign Up
                    </button>
                    <ThemeToggle />
                </div>
            </nav>
            <RoleSelectionModal isOpen={isRoleModalOpen} onClose={() => setIsRoleModalOpen(false)} />
        </>
    );
};

export default Navbar;
