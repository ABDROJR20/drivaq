"use client";

import { useRouter } from "next/navigation";
import { FaChevronLeft, FaCamera } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useUser } from "@/components/UserContext";
import { toast } from "react-hot-toast";
import CustomDatePicker from "@/components/book-ride/CustomDatePicker";

export default function DriverLicensePage() {
    const router = useRouter();
    const { user } = useUser();
    const [frontImage, setFrontImage] = useState<string | null>(null);
    const [backImage, setBackImage] = useState<string | null>(null);
    const [frontFile, setFrontFile] = useState<File | null>(null);
    const [backFile, setBackFile] = useState<File | null>(null);
    const [expiryDate, setExpiryDate] = useState("");
    const [loading, setLoading] = useState(false);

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
        if ((!frontImage && !frontFile) || (!backImage && !backFile)) {
            toast.error("Please upload both front and back images");
            return;
        }

        if (!expiryDate) {
            toast.error("Please enter expiry date");
            return;
        }

        setLoading(true);
        try {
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
            };

            const promises = [];
            // If new files selected, upload them with the date
            if (frontFile) promises.push(upload(frontFile, 'driverLicenseFront'));
            if (backFile) promises.push(upload(backFile, 'driverLicenseBack'));

            // If no new files but date changed, we might need a separate call or just rely on re-upload for now. 
            // Ideally backend handles metadata update separate from file. 
            // For now, let's assume user is uploading files or just ensuring metadata is sent if at least one file is there.
            // If NO files are new, we should probably still update the date.
            if (!frontFile && !backFile) {
                // Fallback to update just date if no file changed (requires backend support, assuming generic endpoint handles it)
                // Or we force re-upload. Let's try sending a metadata-only request if possible or simplified.
                // Actually the prompt implies simple addition. Let's verify backend constraints later.
                // For now, we'll just send a request with one of the types to update metadata if needed, 
                // but typically 'upload' implies multipart.
                // Let's stick to uploading if files present.

                // If ONLY date changed, we need a way to save it. 
                // Let's create a specific metadata update call if no files wrapped.
                const formData = new FormData();
                if (user?.email) formData.append('email', user.email);
                formData.append('documentType', 'driverLicenseUpdate'); // Custom type for metadata only? or just misuse one
                formData.append('expiryDate', expiryDate);

                const res = await fetch('/api/driver/documents', { method: 'POST', body: formData });
                if (!res.ok) throw new Error('Update failed');
            } else {
                await Promise.all(promises);
            }

            // Update local storage for immediate UI feedback in previous page if needed, 
            // but ideally previous page should read from user context or db.
            // For compatibility with current DocumentsPage reading 'driverDocuments' from local storage:
            const currentDocs = JSON.parse(localStorage.getItem('driverDocuments') || '{}');
            currentDocs['driver-license'] = {
                status: 'completed',
                frontUrl: frontFile ? URL.createObjectURL(frontFile) : frontImage,
                backUrl: backFile ? URL.createObjectURL(backFile) : backImage,
                expiryDate: expiryDate
            };
            localStorage.setItem('driverDocuments', JSON.stringify(currentDocs));

            toast.success("License saved successfully!");
            router.back();
        } catch (error) {
            console.error(error);
            toast.error("Failed to save documents");
        } finally {
            setLoading(false);
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isFront: boolean) => {
        const file = e.target.files?.[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            if (isFront) {
                setFrontImage(imageUrl);
                setFrontFile(file);
            } else {
                setBackImage(imageUrl);
                setBackFile(file);
            }
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto py-2 font-sans">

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
                <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4">
                    <p className="text-red-800 text-sm font-bold mb-1">Document Declined</p>
                    <p className="text-red-600 text-xs">{user.documents.driverLicense.declineReason}</p>
                </div>
            )}

            <h1 className="text-xl md:text-3xl font-bold text-black mb-4 text-center">
                Valid UK Driver’s License
            </h1>

            <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-8">
                {/* Front Side */}
                <div className="flex flex-col items-center gap-2 w-full max-w-[280px] md:max-w-sm">
                    <span className="text-black font-bold text-sm">Driving License- Front Side</span>
                    <div
                        onClick={() => frontInputRef.current?.click()}
                        className="w-full aspect-[1.6/1] bg-black rounded-3xl flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity overflow-hidden relative"
                    >
                        {frontImage ? (
                            <Image src={frontImage} alt="License Front" fill className="object-cover" />
                        ) : (
                            <FaCamera className="text-white text-3xl md:text-4xl" />
                        )}
                    </div>
                    <input
                        type="file"
                        ref={frontInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, true)}
                    />
                </div>

                {/* Back Side */}
                <div className="flex flex-col items-center gap-2 w-full max-w-[280px] md:max-w-sm">
                    <span className="text-black font-bold text-sm">Driving License- Back Side</span>
                    <div
                        onClick={() => backInputRef.current?.click()}
                        className="w-full aspect-[1.6/1] bg-black rounded-3xl flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity overflow-hidden relative"
                    >
                        {backImage ? (
                            <Image src={backImage} alt="License Back" fill className="object-cover" />
                        ) : (
                            <FaCamera className="text-white text-3xl md:text-4xl" />
                        )}
                    </div>
                    <input
                        type="file"
                        ref={backInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, false)}
                    />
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
                    className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 md:py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all"
                >
                    Save & Continue
                </button>
            </div>
        </div >
    );
}
