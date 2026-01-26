"use client";

import { useRouter } from "next/navigation";
import { FaChevronLeft, FaCamera } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useUser } from "@/components/UserContext";
import { toast } from "react-hot-toast";
import CustomDatePicker from "@/components/book-ride/CustomDatePicker";
import CameraCapture from "@/components/CameraCapture";

export default function DriverLicensePage() {
    const router = useRouter();
    const { user } = useUser();
    const [frontImage, setFrontImage] = useState<string | null>(null);
    const [backImage, setBackImage] = useState<string | null>(null);
    const [frontFile, setFrontFile] = useState<File | null>(null);
    const [backFile, setBackFile] = useState<File | null>(null);
    const [expiryDate, setExpiryDate] = useState("");
    const [loading, setLoading] = useState(false);
    const [activeCamera, setActiveCamera] = useState<'front' | 'back' | null>(null);

    useEffect(() => {
        // We could fetch from API here to show existing docs
        // For now, if we came from local nav, maybe we assume fresh or fetch user data
        if (user?.documents?.driverLicense) {
            if (user.documents.driverLicense.frontUrl) setFrontImage(user.documents.driverLicense.frontUrl);
            if (user.documents.driverLicense.backUrl) setBackImage(user.documents.driverLicense.backUrl);
            if (user.documents.driverLicense.expiryDate) setExpiryDate(user.documents.driverLicense.expiryDate.split('T')[0]);
        }
    }, [user]);

    const frontInputRef = useRef<HTMLInputElement>(null);
    const backInputRef = useRef<HTMLInputElement>(null);

    const handleSave = async () => {
        if (loading) return;

        if ((!frontImage && !frontFile) || (!backImage && !backFile)) {
            toast.error("Please take photos of both front and back");
            return;
        }

        if (!expiryDate) {
            toast.error("Please enter expiry date");
            return;
        }

        setLoading(true);
        try {
            let isUpdateAction = false;

            const upload = async (file: File, type: string) => {
                const formData = new FormData();
                if (user?.email) formData.append('email', user.email);
                formData.append('documentType', type);
                formData.append('expiryDate', expiryDate); // Append date
                formData.append('file', file);

                const res = await fetch('/api/driver/documents', {
                    method: 'POST',
                    body: formData,
                });
                if (!res.ok) throw new Error('Upload failed');
                const data = await res.json();
                if (data.isUpdate) isUpdateAction = true;
            };

            const promises = [];
            // If new files selected, upload them with the date
            if (frontFile) promises.push(upload(frontFile, 'driverLicenseFront'));
            if (backFile) promises.push(upload(backFile, 'driverLicenseBack'));

            // If no new files but date changed
            if (!frontFile && !backFile) {
                const formData = new FormData();
                if (user?.email) formData.append('email', user.email);
                formData.append('documentType', 'driverLicenseUpdate');
                formData.append('expiryDate', expiryDate);

                const res = await fetch('/api/driver/documents', { method: 'POST', body: formData });
                if (!res.ok) throw new Error('Update failed');
                const data = await res.json();
                if (data.isUpdate) isUpdateAction = true;
            } else {
                await Promise.all(promises);
            }

            // Update local storage
            const currentDocs = JSON.parse(localStorage.getItem('driverDocuments') || '{}');
            currentDocs['driver-license'] = {
                status: 'completed',
                frontUrl: frontFile ? URL.createObjectURL(frontFile) : frontImage,
                backUrl: backFile ? URL.createObjectURL(backFile) : backImage,
                expiryDate: expiryDate
            };
            localStorage.setItem('driverDocuments', JSON.stringify(currentDocs));

            if (isUpdateAction) {
                toast.success("License details updated and submitted for review.");
            } else {
                toast.success("License saved successfully!");
            }

            router.back();
        } catch (error) {
            console.error(error);
            toast.error("Failed to save documents");
        } finally {
            setLoading(false);
        }
    };


    const handleCameraCapture = (file: File) => {
        // Strictly check for image types
        const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
            toast.error("Invalid file type. Please take a photo.");
            return;
        }

        const imageUrl = URL.createObjectURL(file);
        if (activeCamera === 'front') {
            setFrontImage(imageUrl);
            setFrontFile(file);
        } else if (activeCamera === 'back') {
            setBackImage(imageUrl);
            setBackFile(file);
        }
        setActiveCamera(null);
    };

    return (
        <div className="w-full max-w-4xl mx-auto py-2 font-sans text-black dark:text-white px-4 md:px-0">

            <div className="mb-4">
                <button
                    onClick={() => router.back()}
                    className="w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors"
                >
                    <FaChevronLeft />
                </button>
            </div>

            {/* Rejection Alert */}
            {user?.documents?.driverLicense?.status === 'rejected' && user.documents.driverLicense.declineReason && (
                <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                    <p className="text-red-800 dark:text-red-300 text-sm font-bold mb-1">Document Declined</p>
                    <p className="text-red-600 dark:text-red-400 text-xs">{user.documents.driverLicense.declineReason}</p>
                </div>
            )}

            <h1 className="text-xl md:text-3xl font-bold text-black dark:text-white mb-4 text-center">
                Valid UK Driver’s License
            </h1>

            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-8 w-full">
                {/* Front Side */}
                <div className="flex flex-col items-center gap-2 w-full max-w-[280px] md:max-w-sm">
                    <span className="text-black dark:text-gray-300 font-bold text-sm">Driving License- Front Side</span>
                    <div
                        onClick={() => setActiveCamera('front')}
                        className="w-full aspect-[1.6/1] bg-black dark:bg-gray-800 rounded-3xl flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity overflow-hidden relative"
                    >
                        {frontImage ? (
                            <Image src={frontImage} alt="License Front" fill className="object-cover" />
                        ) : (
                            <FaCamera className="text-white text-3xl md:text-4xl" />
                        )}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Tap to take photo</p>
                </div>

                {/* Back Side */}
                <div className="flex flex-col items-center gap-2 w-full max-w-[280px] md:max-w-sm">
                    <span className="text-black dark:text-gray-300 font-bold text-sm">Driving License- Back Side</span>
                    <div
                        onClick={() => setActiveCamera('back')}
                        className="w-full aspect-[1.6/1] bg-black dark:bg-gray-800 rounded-3xl flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity overflow-hidden relative"
                    >
                        {backImage ? (
                            <Image src={backImage} alt="License Back" fill className="object-cover" />
                        ) : (
                            <FaCamera className="text-white text-3xl md:text-4xl" />
                        )}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Tap to take photo</p>
                </div>
            </div>


            {/* Expiry Date Input */}
            <div className="flex flex-col items-center w-full max-w-[280px] md:max-w-sm mx-auto mb-8">
                <CustomDatePicker
                    label="Expiry Date"
                    value={expiryDate}
                    onChange={(date) => setExpiryDate(date)}
                />
            </div>

            <div className="flex flex-col items-center w-full max-w-[280px] md:max-w-sm mx-auto">
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className={`w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 md:py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? 'Saving...' : 'Save & Continue'}
                </button>
            </div>

            {activeCamera && (
                <CameraCapture
                    onCapture={handleCameraCapture}
                    onClose={() => setActiveCamera(null)}
                    label={activeCamera === 'front' ? "Capture License Front" : "Capture License Back"}
                />
            )}
        </div >
    );
}
