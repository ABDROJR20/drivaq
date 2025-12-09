"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaChevronLeft, FaCheckCircle, FaChevronRight } from "react-icons/fa";

export default function DocumentsPage() {
    const router = useRouter();

    const documents = [
        {
            title: "Terms and Conditions",
            subtitle: "Recommended next step",
            status: "completed", // blue check
        },
        {
            title: "Valid UK Driver's License",
            subtitle: "Front and Back",
            status: "pending", // black check
            hasArrow: true,
            href: "/driver/documents/driver-license",
        },
        {
            title: "Proof of Insurance (Valid UK motor insurance certificate)",
            subtitle: "Recommended next step",
            status: "pending",
            hasArrow: true,
            href: "/driver/documents/insurance",
        },
        {
            title: "MOT Certificate (if vehicle is over 3 years old)",
            subtitle: "Recommended next step",
            status: "pending",
        },
        {
            title: "V5C Logbook (proof of vehicle ownership)",
            subtitle: "Recommended next step",
            status: "pending",
        },
        {
            title: "Proof of Address (e.g., utility bill or bank statement)",
            subtitle: "Recommended next step",
            status: "pending",
        },
        {
            title: "Right to Work in the UK (if applicable)",
            subtitle: "Recommended next step",
            status: "pending",
        },
    ];

    return (
        <div className="min-h-screen w-full bg-[#E0E7FF] p-6 font-sans relative">

            {/* Back Button */}
            <button
                onClick={() => router.back()}
                className="absolute top-6 left-6 w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors"
            >
                <FaChevronLeft />
            </button>

            {/* Main Content */}
            <div className="w-full max-w-2xl mx-auto pt-12 flex flex-col items-center">

                {/* Title */}
                <h1 className="text-3xl font-bold text-black mb-12">Document</h1>

                {/* Header Text */}
                <div className="w-full mb-6">
                    <h2 className="text-[#5D7DF3] font-bold text-lg mb-1">Document Needed</h2>
                    <p className="text-gray-600 text-sm">Here's what you need to do to set up your account.</p>
                </div>

                {/* Documents List */}
                <div className="w-full space-y-0 mb-12">
                    {documents.map((doc, index) => {
                        const Content = () => (
                            <div className={`flex items-center gap-4 py-4 px-2 ${doc.hasArrow ? 'bg-blue-50/50 rounded-lg -mx-2 px-4' : ''}`}>
                                {/* Icon */}
                                <div className={`text-2xl ${doc.status === 'completed' ? 'text-[#5D7DF3]' : 'text-black'}`}>
                                    <FaCheckCircle />
                                </div>

                                {/* Text */}
                                <div className="flex-1">
                                    <h3 className="text-black font-bold text-sm">{doc.title}</h3>
                                    <p className={`text-xs ${doc.status === 'completed' ? 'text-gray-500' : 'text-[#5D7DF3]'}`}>
                                        {doc.subtitle}
                                    </p>
                                </div>

                                {/* Arrow (if applicable) */}
                                {doc.hasArrow && (
                                    <FaChevronRight className="text-black text-sm" />
                                )}
                            </div>
                        );

                        return (
                            <div key={index} className="group">
                                {doc.href ? (
                                    <Link href={doc.href} className="block">
                                        <Content />
                                    </Link>
                                ) : (
                                    <Content />
                                )}
                                {/* Separator Line */}
                                <div className="h-[1px] w-full bg-[#5D7DF3]/30" />
                            </div>
                        );
                    })}
                </div>

                {/* Submit Button */}
                <button className="w-full max-w-md bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all">
                    Submit Documents
                </button>

            </div>
        </div>
    );
}
