"use client";

import { useRouter } from "next/navigation";
import { FaChevronLeft } from "react-icons/fa";

export default function ApprovalPage() {
    const router = useRouter();

    return (
        <div className="w-full max-w-lg mx-auto py-6 font-sans">

            <div className="mb-8">
                <button
                    onClick={() => router.back()}
                    className="w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors"
                >
                    <FaChevronLeft />
                </button>
            </div>

            <div className="flex flex-col items-center text-center px-4 mt-8">
                <h1 className="text-3xl font-bold text-black mb-2">
                    Approval in process
                </h1>

                <p className="text-gray-600 text-sm mb-12">
                    We're Reviewing your documents
                </p>

                <p className="text-black text-lg leading-relaxed mb-16">
                    Please be patient, We’ll notify<br />
                    you as soon as your process<br />
                    complete.
                </p>

                <button className="w-48 bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-600/20 transition-all text-sm">
                    Need Help ?
                </button>
            </div>
        </div>
    );
}
