"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaChevronLeft, FaCheckCircle, FaChevronRight, FaClock, FaRegCircle } from "react-icons/fa";

import { useUser } from "@/components/UserContext";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import ValidationModal from "@/components/book-ride/ValidationModal";

export default function DocumentsPage() {
    const router = useRouter();
    const { user } = useUser();
    const [localDocs, setLocalDocs] = useState<Record<string, any>>({});
    const [loading, setLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [validationModal, setValidationModal] = useState({
        isOpen: false,
        title: "Missing Information",
        message: ""
    });

    useEffect(() => {
        const storedDocs = localStorage.getItem('driverDocuments');
        if (storedDocs) {
            setLocalDocs(JSON.parse(storedDocs));
        }

        // Trigger expiry check
        const checkExpiry = async () => {
            if (!user?.email) return;
            try {
                const formData = new FormData();
                formData.append('email', user.email);
                formData.append('action', 'check_expiry');
                const res = await fetch('/api/driver/documents', { method: 'POST', body: formData });
                const data = await res.json();

                if (data.updates && data.updates.length > 0) {
                    toast.error("Attention: One or more documents have expired. Please update them immediately.", { duration: 5000 });
                }
            } catch (e) {
                console.error("Expiry check failed", e);
            }
        };

        if (user?.email) {
            checkExpiry();
        }
    }, [user?.email]);

    const getDocStatus = (dbKey: string, localKey: string) => {
        if (!user) return 'missing';

        // 0. Global Override: If user is fully approved, show all docs as verified
        if (user.status === 'approved' || user.isVerified) return 'completed';

        // 1. Check Server Data (Prioritized)
        if (user.documents && user.documents[dbKey]) {
            const doc = user.documents[dbKey];
            if (doc.status === 'rejected') return 'rejected';
            if (doc.status === 'approved') return 'completed';
            // If status is pending, it means it's uploaded and waiting for review
            // We check for URL existence to be sure it's not just a default empty state with 'pending'
            if (doc.status === 'pending' && (doc.url || doc.frontUrl)) return 'uploaded';
        }

        // 2. Check Local Storage (For session-based uploads not yet submitted to 'documents' object fully, though usually they are)
        if (localDocs[localKey]?.status === 'completed') return 'uploaded'; // Locally completed means ready for submission/uploaded

        return 'missing';
    };

    const getDeclineReason = (dbKey: string) => {
        if (user?.documents?.[dbKey]?.status === 'rejected') {
            return user.documents[dbKey].declineReason;
        }
        return null;
    };

    const documents = [
        {
            id: 'terms',
            dbKey: 'terms', // Not really in DB yet
            title: "Terms and Conditions",
            subtitle: "Recommended next step",
            status: "completed",
        },
        {
            id: 'driver-license',
            dbKey: 'driverLicense',
            title: "Valid UK Driver's License",
            subtitle: "Front and Back",
            hasArrow: true,
            href: "/driver/documents/driver-license",
        },
        {
            id: 'insurance',
            dbKey: 'insurance',
            title: "Proof of Insurance (Valid UK motor insurance certificate)",
            subtitle: "Recommended next step",
            hasArrow: true,
            href: "/driver/documents/insurance",
        },
        {
            id: 'proof-of-address',
            dbKey: 'proofOfAddress',
            title: "Proof of Address (e.g., utility bill or bank statement)",
            subtitle: "Recommended next step",
            hasArrow: true,
            href: "/driver/documents/proof-of-address",
        },
        {
            id: 'right-to-work',
            dbKey: 'rightToWork',
            title: "UK Right to Work / Proof of Identity",
            subtitle: "Recommended next step",
            hasArrow: true,
            href: "/driver/documents/right-to-work",
        },
    ];

    const handleSubmitDocuments = async () => {
        if (loading) return;
        // Validation: Check mandatory documents
        const mandatoryIds = ['driver-license', 'insurance', 'proof-of-address'];
        const missing = mandatoryIds.filter(id => {
            const docDef = documents.find(d => d.id === id);
            if (!docDef) return false;

            const dbKey = docDef.dbKey;

            // Check Server data
            const serverDoc = user?.documents?.[dbKey];
            // Consider uploaded if status is present or urls are present
            const hasServer = serverDoc && (serverDoc.status === 'pending' || serverDoc.status === 'approved' || serverDoc.url || serverDoc.frontUrl);

            // Check Local storage (newly uploaded in this session)
            const localDoc = localDocs[id];
            const hasLocal = localDoc && localDoc.status === 'completed';

            return !hasServer && !hasLocal;
        });

        if (missing.length > 0) {
            setValidationModal({
                isOpen: true,
                title: "Missing Documents",
                message: "Please upload all mandatory documents: License, Insurance, and Proof of Address to proceed."
            });
            return;
        }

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
            setIsSubmitted(true);
            // router.push("/driver/profile");

        } catch (error) {
            console.error("Submission error:", error);
            setValidationModal({
                isOpen: true,
                title: "Submission Failed",
                message: "Failed to submit your documents at this time. Please try again later."
            });
        } finally {
            setLoading(false);
        }
    };



    if (isSubmitted) {
        return (
            <div className="w-full max-w-2xl mx-auto py-6 font-sans px-4 sm:px-6 md:px-0 flex flex-col items-center justify-center min-h-[60vh] text-center animate-in fade-in zoom-in duration-300">
                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-500 mb-6 shadow-lg shadow-green-500/20">
                    <FaCheckCircle className="text-5xl" />
                </div>
                <h2 className="text-3xl font-bold text-[#110028] dark:text-white mb-4">Documents Submitted!</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-md mb-8 text-lg">
                    Thank you for submitting your documents. Our team will review them shortly. You will be notified once your account is approved.
                </p>
                <div className="flex gap-4">
                    <button
                        onClick={() => router.push("/driver/profile")}
                        className="bg-[#5D7DF3] text-white font-bold py-3 px-8 rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                    >
                        Go to Profile
                    </button>
                    <button
                        onClick={() => router.push("/driver/dashboard")}
                        className="bg-white dark:bg-transparent border border-[#5D7DF3] text-[#5D7DF3] dark:text-white font-bold py-3 px-8 rounded-xl hover:bg-blue-50 dark:hover:bg-white/10 transition-colors"
                    >
                        Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-2xl mx-auto py-6 font-sans px-4 sm:px-6 md:px-0">
            <div className="mb-6">
                <button
                    onClick={() => router.back()}
                    className="w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors"
                >
                    <FaChevronLeft />
                </button>
            </div>

            <ValidationModal
                isOpen={validationModal.isOpen}
                onClose={() => setValidationModal(prev => ({ ...prev, isOpen: false }))}
                title={validationModal.title}
                message={validationModal.message}
            />

            <div className="w-full flex flex-col items-center">

                <h1 className="text-3xl font-bold text-black dark:text-white mb-12">Document</h1>

                {/* Global Rejection Banner */}
                {user?.status === 'rejected' && (
                    <div className="w-full bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r">
                        <div className="flex">
                            <div className="shrink-0">
                                <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-red-700">
                                    <span className="font-bold">Verification Failed:</span>
                                    {' '}{user.declineReason || "Your account verification was declined. Please check the documents below."}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="w-full mb-6">
                    <h2 className="text-[#5D7DF3] font-bold text-lg mb-1">Document Needed</h2>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Here's what you need to do to set up your account.</p>
                </div>

                <div className="w-full space-y-0 mb-12">
                    {documents.map((doc, index) => {
                        const status = doc.id === 'terms' ? 'completed' : getDocStatus(doc.dbKey, doc.id);
                        const reason = doc.id !== 'terms' ? getDeclineReason(doc.dbKey) : null;

                        // Determine status visuals
                        let StatusIcon = FaRegCircle;
                        let statusColor = "text-gray-300 dark:text-gray-600";
                        let statusText = doc.subtitle;

                        if (status === 'completed') {
                            StatusIcon = FaCheckCircle;
                            statusColor = "text-green-500";
                            statusText = "Verified";
                        } else if (status === 'uploaded') { // Pending Review
                            StatusIcon = FaClock;
                            statusColor = "text-blue-500";
                            statusText = "Under Review";
                        } else if (status === 'rejected') {
                            // StatusIcon handled below with SVG
                            statusColor = "text-red-500";
                            statusText = "Action Required";
                        } else {
                            // missing
                            StatusIcon = FaRegCircle;
                            statusColor = "text-gray-300 dark:text-gray-600";
                            statusText = "Recommended next step";
                        }

                        const Content = () => (
                            <div className={`flex items-center gap-4 py-4 px-2 ${doc.hasArrow ? 'hover:bg-blue-50/50 dark:hover:bg-gray-800 transition-colors rounded-lg -mx-2 px-4' : ''}`}>

                                <div className={`text-2xl ${statusColor}`}>
                                    {status === 'rejected' ? (
                                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                        </svg>
                                    ) : (
                                        <StatusIcon />
                                    )}
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-black dark:text-white font-bold text-sm">{doc.title}</h3>
                                    <p className={`text-xs font-medium ${status === 'uploaded' ? 'text-blue-500 uppercase' : 'text-[#5D7DF3]'}`}>
                                        {statusText}
                                    </p>
                                    {status === 'rejected' && reason && (
                                        <p className="text-xs text-red-500 font-bold mt-1 bg-red-50 p-2 rounded">
                                            Reason: {reason}
                                        </p>
                                    )}
                                </div>

                                {doc.hasArrow && (
                                    <FaChevronRight className="text-black dark:text-white text-sm" />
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
