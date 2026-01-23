"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { FaChevronLeft, FaCloudUploadAlt, FaFile, FaTrash } from "react-icons/fa";
import { toast } from "react-hot-toast";
import { useUser } from "@/components/UserContext";

const DOC_TYPES: Record<string, { title: string; subtitle: string }> = {
    "mot": {
        title: "MOT Certificate",
        subtitle: "if vehicle is over 3 years old"
    },
    "v5c": {
        title: "V5C Logbook",
        subtitle: "proof of vehicle ownership"
    },
    "proof-of-address": {
        title: "Proof of Address",
        subtitle: "e.g., utility bill or bank statement"
    },
    "right-to-work": {
        title: "Right to Work in the UK",
        subtitle: "if applicable"
    }
};

export default function DocumentUploadPage() {
    const params = useParams();
    const router = useRouter();
    const docType = params?.docType as string;
    const docInfo = DOC_TYPES[docType];

    const { user } = useUser();
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    const toCamelCase = (str: string) => {
        return str.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
    };

    const camelCaseDocType = docType ? toCamelCase(docType) : ""; // Handled if docType is valid
    // @ts-ignore - Indexing user.documents with dynamic key
    const existingDoc = user?.documents?.[camelCaseDocType];
    const rejectionReason = existingDoc?.status === 'rejected' ? existingDoc.declineReason : null;

    if (!docInfo) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#E0E7FF]">
                <p className="text-gray-500">Document type not found.</p>
            </div>
        );
    }

    const validateFile = (file: File) => {
        const MAX_SIZE = 5 * 1024 * 1024; // 5MB
        const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp', 'application/pdf'];

        if (file.size > MAX_SIZE) {
            toast.error("File is too large. Max size is 5MB.");
            return false;
        }

        if (!allowedTypes.includes(file.type)) {
            toast.error("Invalid file format. Please upload JPG, PNG, or PDF.");
            return false;
        }
        return true;
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            if (validateFile(selectedFile)) {
                setFile(selectedFile);
            } else {
                // Reset input so user can try again with same file if they want (though invalid)
                e.target.value = "";
            }
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const droppedFile = e.dataTransfer.files[0];
            if (validateFile(droppedFile)) {
                setFile(droppedFile);
            }
        }
    };

    const handleSubmit = async () => {
        if (loading) return;
        if (!user || !user.email) {
            toast.error("You must be logged in to upload documents.");
            return;
        }

        if (!file) {
            toast.error("Please select a file to upload");
            return;
        }

        setLoading(true);
        try {
            const formData = new FormData();
            if (user?.email) formData.append('email', user.email);
            formData.append('documentType', camelCaseDocType);
            formData.append('file', file);

            const res = await fetch('/api/driver/documents', {
                method: 'POST',
                body: formData,
            });

            if (!res.ok) throw new Error('Upload failed');

            // Save status to local storage for UI state persistence in the list view
            const currentDocs = JSON.parse(localStorage.getItem('driverDocuments') || '{}');
            currentDocs[docType] = {
                status: 'completed',
                fileName: file.name,
                url: URL.createObjectURL(file) // temporary local preview
            };
            localStorage.setItem('driverDocuments', JSON.stringify(currentDocs));

            toast.success(`${docInfo.title} uploaded successfully!`);
            router.back();
        } catch (error) {
            console.error(error);
            toast.error("Failed to upload document");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#E0E7FF] dark:bg-[#111111] flex items-center justify-center p-4 font-sans">
            <div className="w-full max-w-md bg-white dark:bg-[#1a1a1a] rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">

                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => router.back()}
                        className="w-10 h-10 bg-[#E0E7FF] dark:bg-gray-800 rounded-full flex items-center justify-center text-[#5D7DF3] dark:text-gray-200 hover:bg-blue-100 dark:hover:bg-gray-700 transition-colors"
                    >
                        <FaChevronLeft />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold text-black dark:text-white leading-tight">{docInfo.title}</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{docInfo.subtitle}</p>
                    </div>
                </div>

                {/* Rejection Alert */}
                {rejectionReason && (
                    <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                        <p className="text-red-800 dark:text-red-300 text-sm font-bold mb-1">Document Declined</p>
                        <p className="text-red-600 dark:text-red-400 text-xs">{rejectionReason}</p>
                    </div>
                )}

                {/* Upload Area */}
                <div className="mb-8">
                    {!file ? (
                        <div
                            className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#5D7DF3] hover:bg-blue-50/50 dark:hover:bg-gray-800 transition-all min-h-[200px]"
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={handleDrop}
                            onClick={() => document.getElementById('file-upload')?.click()}
                        >
                            <input
                                type="file"
                                id="file-upload"
                                className="hidden"
                                onChange={handleFileChange}
                                accept="image/*,.pdf"
                            />
                            <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-4 text-[#5D7DF3] dark:text-blue-400">
                                <FaCloudUploadAlt className="text-3xl" />
                            </div>
                            <p className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Click to upload or drag and drop</p>
                            <p className="text-xs text-gray-400">PDF, JPG or PNG (max. 5MB)</p>
                        </div>
                    ) : (
                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3 overflow-hidden">
                                <div className="w-10 h-10 bg-white dark:bg-[#1a1a1a] rounded-lg flex items-center justify-center text-[#5D7DF3] shrink-0">
                                    <FaFile />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-sm font-bold text-gray-800 dark:text-white truncate">{file.name}</p>
                                    <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setFile(null)}
                                className="text-red-500 p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                            >
                                <FaTrash />
                            </button>
                        </div>
                    )}
                </div>

                {/* Submit Buttom */}
                <button
                    onClick={handleSubmit}
                    disabled={loading || !file}
                    className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {loading ? "Saving..." : "Save & Continue"}
                </button>

            </div>
        </div>
    );
}
