"use client";

import Image from "next/image";
import { FaChevronRight, FaCheck } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useUser } from "@/components/UserContext";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const { user, updateUser } = useUser();
    const [name, setName] = useState(user?.name || "");
    const [companyName, setCompanyName] = useState("");
    const [loading, setLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [docStatus, setDocStatus] = useState("Pending");
    const [vehicleStatus, setVehicleStatus] = useState("Pending");

    const fileInputRef = useRef<HTMLInputElement>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    // Change Password Modal State
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmNewPassword, setConfirmNewPassword] = useState("");
    const [passwordLoading, setPasswordLoading] = useState(false);
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const router = useRouter();

    useEffect(() => {

        const fetchProfile = async () => {
            if (!user || !user.email) return;

            try {
                const res = await fetch(`/api/driver/profile?email=${user.email}`);
                const data = await res.json();

                if (res.ok) {
                    setName(data.user.name);
                    setCompanyName(data.user.companyName || "");
                    updateUser({
                        name: data.user.name,
                        email: data.user.email,
                        documents: data.user.documents,
                        isVerified: data.user.isVerified,
                        avatar: data.user.profileImage, // Map API profileImage to context avatar
                        // @ts-ignore - vehicleDetails might not be in UserType yet but it's fine to store
                        vehicleDetails: data.user.vehicleDetails
                    });

                    if (data.user.profileImage) {
                        setImagePreview(data.user.profileImage);
                    }

                    // Check Documents Status
                    // Check Documents Status
                    if (data.user.isVerified) {
                        setDocStatus("Approved");
                    } else if (data.user.documents) {
                        const docs = data.user.documents;
                        const totalDocs = 4; // License, Insurance, Address, Right to Work
                        const uploadedDocs = Object.values(docs).filter((d: any) => d.url || (d.frontUrl && d.backUrl)).length;

                        // If all docs uploaded but not verified yet
                        if (uploadedDocs >= totalDocs) {
                            setDocStatus("Pending");
                        } else {
                            setDocStatus(`${uploadedDocs}/${totalDocs} Uploaded`);
                        }
                    } else {
                        setDocStatus("0/6 Uploaded");
                    }


                    if (data.user.vehicleDetails && Object.keys(data.user.vehicleDetails).length > 1) {

                        if (data.user.vehicleDetails.carModel) {
                            setVehicleStatus("Completed");
                        } else {
                            setVehicleStatus("Missing");
                        }
                    } else {
                        setVehicleStatus("Missing");
                    }
                }
            } catch (error) {
                console.error("Error fetching profile:", error);
            }
        };



        fetchProfile();
    }, [user?.email]); // Depend on email to fetch when available

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('email', user?.email || '');
            formData.append('name', name);
            formData.append('companyName', companyName);
            if (imageFile) {
                formData.append('profileImage', imageFile);
            }

            const res = await fetch('/api/driver/profile', {
                method: 'POST',
                body: formData,
            });

            if (res.ok) {
                const data = await res.json();
                updateUser({
                    name: data.user.name,
                    avatar: data.user.profileImage
                });
                setImagePreview(null);

                setShowSuccess(true);
                setTimeout(() => setShowSuccess(false), 2000);
            } else {
                import('react-hot-toast').then(({ toast }) => toast.error("Failed to save profile"));
            }
        } catch (error) {
            console.error("Error saving:", error);
            import('react-hot-toast').then(({ toast }) => toast.error("Something went wrong"));
        } finally {
            setLoading(false);
        }
    };

    const handleChangePassword = async () => {
        if (!currentPassword || !newPassword || !confirmNewPassword) {
            import('react-hot-toast').then(({ toast }) => toast.error("Please fill all fields"));
            return;
        }

        if (newPassword !== confirmNewPassword) {
            import('react-hot-toast').then(({ toast }) => toast.error("New passwords do not match"));
            return;
        }

        setPasswordLoading(true);
        try {
            const res = await fetch("/api/auth/change-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: user?.email, currentPassword, newPassword }),
            });

            const data = await res.json();

            if (res.ok) {
                import('react-hot-toast').then(({ toast }) => toast.success("Password updated successfully"));
                setIsPasswordModalOpen(false);
                setCurrentPassword("");
                setNewPassword("");
                setConfirmNewPassword("");
            } else {
                import('react-hot-toast').then(({ toast }) => toast.error(data.message || "Failed to update password"));
            }
        } catch (error) {
            import('react-hot-toast').then(({ toast }) => toast.error("Something went wrong"));
        } finally {
            setPasswordLoading(false);
        }
    };

    const handleNavigation = (path: string, status: string, isDocument: boolean = false) => {
        if (isDocument && status === "Pending") {
            router.push("/driver/approval");
        } else {
            router.push(path);
        }
    };

    const handleConnectStripe = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/stripe/connect/onboarding', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: user?.email })
            });

            if (res.ok) {
                const { url } = await res.json();
                window.location.href = url;
            } else {
                import('react-hot-toast').then(({ toast }) => toast.error("Failed to start bank setup"));
            }
        } catch (error) {
            console.error("Stripe Connect error:", error);
            import('react-hot-toast').then(({ toast }) => toast.error("Something went wrong"));
        } finally {
            setLoading(false);
        }
    };

    const menuItems = [
        { label: "Email", href: null, value: user?.email || "" },
        { label: "Documents", onClick: () => handleNavigation("/driver/documents", docStatus, true), value: docStatus },
        { label: "Vehicle Details", href: "/driver/vehicle", value: vehicleStatus },
        { label: "Subscription", href: "/driver/subscription" },
        { label: "Payout Settings (Bank)", onClick: handleConnectStripe },
        { label: "Change Password", onClick: () => setIsPasswordModalOpen(true) },
        { label: "Support", href: "/driver/how-it-works" }
    ];

    return (
        <div className="min-h-screen w-full bg-[#E0E7FF] dark:bg-[#111111] flex items-center justify-center p-4 font-sans relative">

            {/* Success Modal */}
            {showSuccess && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 flex flex-col items-center shadow-2xl transform scale-100 animate-in zoom-in-95 duration-200 w-80">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4 text-green-500">
                            <FaCheck className="text-3xl" />
                        </div>
                        <h3 className="text-xl font-bold text-[#110028] dark:text-white mb-2">Success!</h3>
                        <p className="text-gray-500 text-center mb-6 text-sm">Profile details updated successfully.</p>
                        <button
                            onClick={() => setShowSuccess(false)}
                            className="bg-[#5D7DF3] text-white font-bold py-2.5 px-8 rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                        >
                            Awesome
                        </button>
                    </div>
                </div>
            )}

            <div className={`w-full max-w-md flex flex-col items-center bg-white/50 dark:bg-[#1a1a1a] backdrop-blur-sm p-8 rounded-3xl shadow-sm transition-all duration-300 ${showSuccess ? 'blur-sm scale-[0.98]' : ''}`}>


                <div
                    className="relative w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-white dark:border-gray-800 shadow-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center cursor-pointer group"
                    onClick={() => fileInputRef.current?.click()}
                >
                    {imagePreview || user?.avatar ? (
                        <Image
                            src={imagePreview || user?.avatar || ""}
                            alt="Profile"
                            fill
                            className="object-cover group-hover:opacity-80 transition-opacity"
                            unoptimized
                        />
                    ) : (
                        <span className="text-4xl font-bold text-gray-400 uppercase">
                            {user?.name?.charAt(0) || "U"}
                        </span>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white text-xs font-bold">Change</span>
                    </div>
                </div>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    className="hidden"
                    accept="image/*"
                />


                <div className="w-full mb-8">
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-400 mb-1 ml-1 text-center">Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full text-center text-2xl font-bold text-black dark:text-white bg-transparent border-b-2 border-transparent hover:border-gray-200 dark:hover:border-gray-700 focus:border-[#5D7DF3] focus:outline-none transition-colors px-2 py-1"
                    />
                </div>

                <div className="w-full mb-8">
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-400 mb-1 ml-1 text-center">Company Name (Optional)</label>
                    <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Enter company name"
                        className="w-full text-center text-lg font-medium text-black dark:text-white bg-transparent border-b-2 border-transparent hover:border-gray-200 dark:hover:border-gray-700 focus:border-[#5D7DF3] focus:outline-none transition-colors px-2 py-1"
                    />
                </div>




                <div className="w-full space-y-1 mb-12">
                    {menuItems.map((item, index) => (
                        <div
                            key={index}
                            className="group cursor-pointer"
                            onClick={() => item.onClick ? item.onClick() : (item.href && router.push(item.href))}
                        >
                            <div className="flex justify-between items-center py-3 px-2">
                                <span className={`text-gray-700 dark:text-gray-300 font-medium text-sm ${item.href || item.onClick ? 'group-hover:text-[#5D7DF3] transition-colors' : ''}`}>{item.label}</span>
                                <div className="flex items-center gap-2">
                                    {/* @ts-ignore - explicitly ignoring value prop check here as it's ad-hoc */}
                                    {item.value && <span className="text-xs text-gray-500">{item.value}</span>}
                                    <FaChevronRight className={`text-black dark:text-white text-xs ${item.href || item.onClick ? 'group-hover:text-[#5D7DF3] transition-colors' : ''}`} />
                                </div>
                            </div>

                            <div className="h-px w-full bg-[#5D7DF3]/20" />
                        </div>
                    ))}
                </div>


                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="w-48 bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-600/20 transition-all text-sm disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {loading ? "Saving..." : "Save Changes"}
                </button>

            </div>

            {/* Change Password Modal */}
            {isPasswordModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-2xl w-full max-w-sm mx-4 transform scale-100 animate-in zoom-in-95 duration-200">
                        <h3 className="text-2xl font-bold text-[#110028] dark:text-white mb-6 text-center">Change Password</h3>

                        <div className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Current Password</label>
                                <div className="relative">
                                    <input
                                        type={showCurrentPassword ? "text" : "password"}
                                        value={currentPassword}
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                        className="w-full bg-transparent border-b border-gray-300 dark:border-gray-700 py-2 text-gray-800 dark:text-white focus:border-[#5D7DF3] outline-none pr-8"
                                        placeholder="Enter current password"
                                    />
                                    <button
                                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                        className="absolute right-0 top-2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showCurrentPassword ? <FiEyeOff /> : <FiEye />}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-gray-500 uppercase">New Password</label>
                                <div className="relative">
                                    <input
                                        type={showNewPassword ? "text" : "password"}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="w-full bg-transparent border-b border-gray-300 dark:border-gray-700 py-2 text-gray-800 dark:text-white focus:border-[#5D7DF3] outline-none pr-8"
                                        placeholder="Enter new password"
                                    />
                                    <button
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                        className="absolute right-0 top-2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showNewPassword ? <FiEyeOff /> : <FiEye />}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Confirm New Password</label>
                                <div className="relative">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        value={confirmNewPassword}
                                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                                        className="w-full bg-transparent border-b border-gray-300 dark:border-gray-700 py-2 text-gray-800 dark:text-white focus:border-[#5D7DF3] outline-none pr-8"
                                        placeholder="Confirm new password"
                                    />
                                    <button
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-0 top-2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-8">
                            <button
                                onClick={() => setIsPasswordModalOpen(false)}
                                className="flex-1 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleChangePassword}
                                disabled={passwordLoading}
                                className="flex-1 py-3 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors disabled:opacity-70"
                            >
                                {passwordLoading ? 'Updating...' : 'Update'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
