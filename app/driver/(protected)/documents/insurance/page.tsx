"use client";

import { useRouter } from "next/navigation";
import { FaChevronLeft, FaCamera } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useUser } from "@/components/UserContext";
import CameraCapture from "@/components/CameraCapture";
import { toast } from "react-hot-toast";

export default function InsurancePage() {
    const router = useRouter();
    const { user } = useUser();
    const [image, setImage] = useState<string | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [isCameraOpen, setIsCameraOpen] = useState(false);

    useEffect(() => {
        // use user context data if available
        if (user?.documents?.insurance?.url) {
            setImage(user.documents.insurance.url);
        } else {
            // Fallback to local storage if user context not ready (optional, but keeping legacy feeling)
            const storedDocs = JSON.parse(localStorage.getItem('driverDocuments') || '{}');
            if (storedDocs['insurance']?.url) {
                setImage(storedDocs['insurance'].url);
            }
        }
    }, [user]);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleSave = async () => {
        if (loading) return;

        if (!image && !file) {
            toast.error("Please take a photo of the certificate");
            return;
        }

        setLoading(true);
        try {
            if (file) {
                const formData = new FormData();
                if (user?.email) formData.append('email', user.email);
                formData.append('documentType', 'insurance');
                formData.append('file', file);

                const res = await fetch('/api/driver/documents', {
                    method: 'POST',
                    body: formData,
                });

                if (!res.ok) throw new Error('Upload failed');
            }


            const currentDocs = JSON.parse(localStorage.getItem('driverDocuments') || '{}');
            currentDocs['insurance'] = {
                status: 'completed',
                url: file ? URL.createObjectURL(file) : image
            };
            localStorage.setItem('driverDocuments', JSON.stringify(currentDocs));

            toast.success("Insurance certificate saved successfully!");
            router.back();
        } catch (error) {
            console.error(error);
            toast.error("Failed to save document");
        } finally {
            setLoading(false);
        }
    };

    const handleCapture = (file: File) => {
        // Strictly check for image types
        const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
            toast.error("Invalid file type. Please take a photo.");
            return;
        }

        const imageUrl = URL.createObjectURL(file);
        setImage(imageUrl);
        setFile(file);
        setIsCameraOpen(false);
    };

    return (
        <div className="w-full max-w-4xl mx-auto py-6 font-sans text-black dark:text-white px-4 md:px-0">

            {/* Back Button */}
            <div className="mb-6">
                <button
                    onClick={() => router.back()}
                    className="w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors"
                >
                    <FaChevronLeft />
                </button>
            </div>

            {/* Rejection Alert */}
            {user?.documents?.insurance?.status === 'rejected' && user.documents.insurance.declineReason && (
                <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 max-w-xl mx-auto">
                    <p className="text-red-800 dark:text-red-300 text-sm font-bold mb-1">Document Declined</p>
                    <p className="text-red-600 dark:text-red-400 text-xs">{user.documents.insurance.declineReason}</p>
                </div>
            )}

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-bold text-black dark:text-white mb-12 text-center max-w-xl mx-auto">
                Valid UK Motor Insurance Certificate
            </h1>

            {/* Upload Area */}
            <div className="flex flex-col items-center justify-center mb-12">
                <div
                    onClick={() => setIsCameraOpen(true)}
                    className="w-full max-w-md aspect-[1.6/1] bg-black dark:bg-gray-800 rounded-3xl flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity shadow-2xl overflow-hidden relative mx-auto"
                >
                    {image ? (
                        <Image src={image} alt="Insurance Certificate" fill className="object-cover" />
                    ) : (
                        <FaCamera className="text-white text-5xl" />
                    )}
                </div>
                <p className="text-xs text-gray-500 mt-2">Tap to take photo</p>
            </div>


            {/* Bottom Actions */}
            <div className="flex flex-col items-center gap-8 w-full max-w-sm mx-auto">
                {/* Upload Button */}
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className={`w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? 'Saving...' : 'Save & Continue'}
                </button>
            </div>

            {
                isCameraOpen && (
                    <CameraCapture
                        onCapture={handleCapture}
                        onClose={() => setIsCameraOpen(false)}
                        label="Capture Insurance Certificate"
                    />
                )
            }

        </div >
    );
}
