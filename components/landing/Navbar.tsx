"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import WaitingListModal from "./WaitingListModal";
import ThemeToggle from "@/components/ThemeToggle";

const Navbar = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <nav className="absolute top-0 w-full z-50 px-6 py-4 flex justify-between items-center max-w-7xl mx-auto left-0 right-0">
                <div className="flex items-center gap-2">
                    <Link href="/">
                        <div className="relative w-32 h-10 cursor-pointer">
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



                <div className="flex items-center gap-4">
                    <ThemeToggle />

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="px-6 py-2.5 rounded-[8px] bg-[#5D7DF3] text-white hover:bg-[#4b66d1] transition-all font-medium"
                    >
                        Join the Waiting List
                    </button>
                </div>
            </nav>
            <WaitingListModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
};

export default Navbar;
