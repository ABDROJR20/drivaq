"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaChevronLeft, FaCheckCircle, FaChevronRight } from "react-icons/fa";

import { useUser } from "@/components/UserContext";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

export default function DocumentsPage() {
    const router = useRouter();
    const { user } = useUser();
    const [localDocs, setLocalDocs] = useState<Record<string, any>>({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const storedDocs = localStorage.getItem('driverDocuments');
        if (storedDocs) {
            setLocalDocs(JSON.parse(storedDocs));
        }
    }, []);

    const getDocStatus = (dbKey: string, localKey: string) => {
        if (!user) return 'pending';
        // If the driver is fully verified by admin, show all docs as completed (Green)
        if (user.isVerified) return 'completed';

        // Prioritize User Context (Server Data)
        if (user.documents && user.documents[dbKey]) {
            const doc = user.documents[dbKey];
            // If it has a status of approved or pending, or if it has a URL, consider it done/pending
            if (doc.status === 'approved') return 'completed';
            if (doc.status === 'pending' || doc.url || doc.frontUrl) return 'pending'; // or 'uploaded'
        }
        // Fallback to local storage (legacy flow)
        return localDocs[localKey]?.status === 'completed' ? 'completed' : 'pending';
    };

    const documents = [
        {
            id: 'terms', // No upload page for this yet
            title: "Terms and Conditions",
            subtitle: "Recommended next step",
            status: "completed",
        },
        {
            id: 'driver-license',
            title: "Valid UK Driver's License",
            subtitle: "Front and Back",
            status: getDocStatus('driverLicense', 'driver-license'),
            hasArrow: true,
            href: "/driver/documents/driver-license",
        },
        {
            id: 'insurance',
            title: "Proof of Insurance (Valid UK motor insurance certificate)",
            subtitle: "Recommended next step",
            status: getDocStatus('insurance', 'insurance'),
            hasArrow: true,
            href: "/driver/documents/insurance",
        },
        {
            id: 'mot',
            title: "MOT Certificate (if vehicle is over 3 years old)",
            subtitle: "Recommended next step",
            status: getDocStatus('mot', 'mot'),
            hasArrow: true,
            href: "/driver/documents/mot",
        },
        {
            id: 'v5c',
            title: "V5C Logbook (proof of vehicle ownership)",
            subtitle: "Recommended next step",
            status: getDocStatus('v5c', 'v5c'),
            hasArrow: true,
            href: "/driver/documents/v5c",
        },
        {
            id: 'proof-of-address',
            title: "Proof of Address (e.g., utility bill or bank statement)",
            subtitle: "Recommended next step",
            status: getDocStatus('proofOfAddress', 'proof-of-address'),
            hasArrow: true,
            href: "/driver/documents/proof-of-address",
        },
        {
            id: 'right-to-work',
            title: "Right to Work in the UK (if applicable)",
            subtitle: "Recommended next step",
            status: getDocStatus('rightToWork', 'right-to-work'),
            hasArrow: true,
            href: "/driver/documents/right-to-work",
        },
    ];

    const handleSubmitDocuments = async () => {
        setLoading(true);
        try {
            // Documents are already uploaded individually to the server in previous steps.
            // We only need to submit vehicle details if they exist in local storage.

            // 1. Submit Vehicle Details (if any in storage)
            const storedVehicle = JSON.parse(localStorage.getItem('driverVehicle') || 'null');
            if (storedVehicle && user?.email) {
                await fetch('/api/driver/vehicle', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: user?.email, vehicleDetails: storedVehicle }),
                });
            }

            toast.success("Documents and Vehicle details submitted successfully!");

            // Clear temporary storage
            localStorage.removeItem('driverDocuments');
            localStorage.removeItem('driverVehicle');

            // Redirect to profile or approval
            router.push("/driver/profile");

        } catch (error) {
            console.error("Submission error:", error);
            toast.error("Failed to submit details.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto py-6 font-sans">
            <div className="mb-6">
                <button
                    onClick={() => router.back()}
                    className="w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors"
                >
                    <FaChevronLeft />
                </button>
            </div>

            <div className="w-full flex flex-col items-center">

                <h1 className="text-3xl font-bold text-black mb-12">Document</h1>

                <div className="w-full mb-6">
                    <h2 className="text-[#5D7DF3] font-bold text-lg mb-1">Document Needed</h2>
                    <p className="text-gray-600 text-sm">Here's what you need to do to set up your account.</p>
                </div>

                <div className="w-full space-y-0 mb-12">
                    {documents.map((doc, index) => {
                        const Content = () => (
                            <div className={`flex items-center gap-4 py-4 px-2 ${doc.hasArrow ? 'hover:bg-blue-50/50 transition-colors rounded-lg -mx-2 px-4' : ''}`}>

                                <div className={`text-2xl ${doc.status === 'completed' ? 'text-green-500' : (doc.status === 'pending' ? 'text-yellow-500' : 'text-gray-300')}`}>
                                    <FaCheckCircle />
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-black font-bold text-sm">{doc.title}</h3>
                                    <p className="text-xs text-[#5D7DF3] font-medium">
                                        {doc.subtitle}
                                    </p>
                                </div>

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

                                <div className="h-px w-full bg-[#5D7DF3]/30" />
                            </div>
                        );
                    })}
                </div>

                <button
                    onClick={handleSubmitDocuments}
                    disabled={loading}
                    className="w-full max-w-md bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all disabled:opacity-50"
                >
                    {loading ? "Submitting..." : "Submit Documents"}
                </button>

            </div>
        </div>
    );
}
