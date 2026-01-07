"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { FaChevronLeft, FaCheck, FaChevronDown, FaSearch } from "react-icons/fa";
import { useState, useMemo, useEffect, useRef } from "react";
import { useUser } from "@/components/UserContext";
import { toast } from "react-hot-toast";
import ValidationModal from "@/components/book-ride/ValidationModal";

const vehicleTypeOptions = [
    "Truck",
    "Sedan",
    "SUV",
    " Bike",
    "Van"
];

const recoveryTruckOptions = [
    "3.5t Flatbed",
    "7.5t Flatbed",
    "10t Flatbed",
    "12t+ Flatbed",
    "Spec Lift",
    "Tilt & Slide",
    "Low Loader",
    "Heavy Wrecker",
    "Service Van",
    "4x4 Unit",
    "Motorcycle Transporter"
];

const vehicleTypesCarriedOptions = [
    "Light Duty",
    "Medium Duty",
    "Heavy Duty"
];

export default function VehiclePage() {
    const router = useRouter();
    const { user } = useUser();
    const [showSuccess, setShowSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [validationModal, setValidationModal] = useState({
        isOpen: false,
        title: "Missing Information",
        message: ""
    });

    useEffect(() => {
        const fetchVehicleDetails = async () => {

            if (user?.email) {
                try {
                    const res = await fetch(`/api/driver/profile?email=${user?.email}`);
                    if (res.ok) {
                        const data = await res.json();
                        if (data.user?.vehicleDetails) {
                            setFormData(prev => ({ ...prev, ...data.user.vehicleDetails }));
                            return;
                        }
                    }
                } catch (error) {
                    console.error("Failed to fetch vehicle details", error);
                }
            }


            const storedVehicle = localStorage.getItem('driverVehicle');
            if (storedVehicle) {
                setFormData(prev => ({ ...prev, ...JSON.parse(storedVehicle) }));
            }
        };

        fetchVehicleDetails();
    }, [user?.email]);


    const [isVehicleTypeOpen, setIsVehicleTypeOpen] = useState(false);
    const [vehicleTypeSearch, setVehicleTypeSearch] = useState("");
    const vehicleTypeRef = useRef<HTMLDivElement>(null);

    const [isVehicleTypesCarriedOpen, setIsVehicleTypesCarriedOpen] = useState(false);
    const [vehicleTypesCarriedSearch, setVehicleTypesCarriedSearch] = useState("");
    const vehicleTypesCarriedRef = useRef<HTMLDivElement>(null);

    const [isRecoveryVehicleTypeOpen, setIsRecoveryVehicleTypeOpen] = useState(false);
    const [recoveryVehicleTypeSearch, setRecoveryVehicleTypeSearch] = useState("");
    const recoveryVehicleTypeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (isVehicleTypeOpen && vehicleTypeRef.current && !vehicleTypeRef.current.contains(event.target as Node)) {
                setIsVehicleTypeOpen(false);
            }
            if (isVehicleTypesCarriedOpen && vehicleTypesCarriedRef.current && !vehicleTypesCarriedRef.current.contains(event.target as Node)) {
                setIsVehicleTypesCarriedOpen(false);
            }
            if (isRecoveryVehicleTypeOpen && recoveryVehicleTypeRef.current && !recoveryVehicleTypeRef.current.contains(event.target as Node)) {
                setIsRecoveryVehicleTypeOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isVehicleTypeOpen, isVehicleTypesCarriedOpen, isRecoveryVehicleTypeOpen]);

    const [formData, setFormData] = useState({
        carModel: "",
        regNumber: "",
        recoveryTruckType: "",
        weightCapacity: "",
        winchType: "",
        rampType: "",
        winchAvailability: "",
        recoveryVehicleType: "",
        vehicleType: "",
        sizeLimits: "",
        vehicleTypesCarried: "",
        coverageArea: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;


        if (name === "weightCapacity") {
            if (!/^\d*$/.test(value)) return;
        }

        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleManualChange = (name: string, value: string) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    }

    const filteredVehicleTypes = useMemo(() => {
        return recoveryTruckOptions.filter(option =>
            option.toLowerCase().includes(vehicleTypeSearch.toLowerCase())
        );
    }, [vehicleTypeSearch]);

    const filteredVehicleTypesCarried = useMemo(() => {
        return vehicleTypesCarriedOptions.filter(option =>
            option.toLowerCase().includes(vehicleTypesCarriedSearch.toLowerCase())
        );
    }, [vehicleTypesCarriedSearch]);

    const filteredRecoveryVehicleTypes = useMemo(() => {
        return vehicleTypeOptions.filter(option =>
            option.toLowerCase().includes(recoveryVehicleTypeSearch.toLowerCase())
        );
    }, [recoveryVehicleTypeSearch]);

    const handleSave = async () => {
        // Validation
        const requiredFields = [
            'carModel', 'regNumber', 'weightCapacity', 'winchType', 'rampType',
            'winchAvailability', 'recoveryVehicleType', 'vehicleType',
            'sizeLimits', 'vehicleTypesCarried', 'coverageArea'
        ];

        const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);

        if (missingFields.length > 0) {
            setValidationModal({
                isOpen: true,
                title: "Incomplete Vehicle Details",
                message: "Please fill in all vehicle details to proceed. All fields are required to ensure you receive relevant job requests."
            });
            return;
        }

        // Save to local storage
        localStorage.setItem('driverVehicle', JSON.stringify(formData));

        if (!user || !user.email) {
            // If no user/logged in, just local save is fine, or warn
            toast.success("Vehicle details saved locally");
            return;
        }

        setIsSubmitting(true);
        try {
            const res = await fetch('/api/driver/vehicle', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: user?.email, vehicleDetails: formData }),
            });

            if (res.ok) {
                setShowSuccess(true);
                setTimeout(() => setShowSuccess(false), 2000);
            } else {
                toast.error("Failed to save to profile");
            }
        } catch (error) {
            console.error("Save error:", error);
            toast.error("Something went wrong");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full text-black max-w-5xl mx-auto py-6 font-sans px-4 md:px-8 min-h-screen pb-32">

            {/* Success Modal */}
            {showSuccess && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200 px-4">
                    <div className="bg-white rounded-3xl p-8 flex flex-col items-center shadow-2xl transform scale-100 animate-in zoom-in-95 duration-200 w-full max-w-xs">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4 text-green-500">
                            <FaCheck className="text-3xl" />
                        </div>
                        <h3 className="text-xl font-bold text-[#110028] mb-2">Success!</h3>
                        <p className="text-gray-500 text-center mb-6 text-sm">Information has been updated successfully.</p>
                        <button
                            onClick={() => setShowSuccess(false)}
                            className="bg-[#5D7DF3] text-white font-bold py-2.5 px-8 rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                        >
                            Awesome
                        </button>
                    </div>
                </div>
            )}

            <ValidationModal
                isOpen={validationModal.isOpen}
                onClose={() => setValidationModal(prev => ({ ...prev, isOpen: false }))}
                title={validationModal.title}
                message={validationModal.message}
            />

            <div className="mb-4">
                <button
                    onClick={() => router.back()}
                    className="w-10 h-10 bg-[#5D7DF3] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors"
                >
                    <FaChevronLeft />
                </button>
            </div>


            <div className={`flex flex-col items-center transition-all duration-300 ${showSuccess ? 'blur-sm scale-[0.98]' : ''}`}>

                {/* Header Image */}
                <div className="relative w-full max-w-md h-40 mb-8">
                    <Image
                        src="/Assets/truck.png"
                        alt="Truck"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>

                {/* Form Section */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 mb-10">

                    {/* Car Model */}
                    <div className="flex flex-col gap-1">
                        <label className="text-black text-sm font-medium ml-1">Car Model</label>
                        <input
                            type="text"
                            name="carModel"
                            value={formData.carModel}
                            onChange={handleChange}
                            placeholder="write a car model......."
                            className="w-full bg-[#EBEFFF] border border-[#5D7DF3] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                        />
                    </div>

                    {/* Reg Number */}
                    <div className="flex flex-col gap-1">
                        <label className="text-black text-sm font-medium ml-1">Reg Number</label>
                        <input
                            type="text"
                            name="regNumber"
                            value={formData.regNumber}
                            onChange={handleChange}
                            placeholder="write a reg number......."
                            className="w-full bg-[#EBEFFF] border border-[#5D7DF3] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                        />
                    </div>

                    {/* Recovery truck type
                    <div className="flex flex-col gap-1">
                        <label className="text-black text-sm font-medium ml-1">Recovery truck type</label>
                        <input
                            type="text"
                            name="recoveryTruckType"
                            value={formData.recoveryTruckType}
                            onChange={handleChange}
                            placeholder="write a recovery truck......."
                            className="w-full bg-[#EBEFFF] border border-[#5D7DF3] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                        />
                    </div> */}

                    {/* Weight capacity */}
                    <div className="flex flex-col gap-1">
                        <label className="text-black text-sm font-medium ml-1">Weight capacity</label>
                        <input
                            type="text"
                            name="weightCapacity"
                            value={formData.weightCapacity}
                            onChange={handleChange}
                            placeholder="write a weight capacity......."
                            className="w-full bg-[#EBEFFF] border border-[#5D7DF3] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                        />
                    </div>

                    {/* Winch type */}
                    <div className="flex flex-col gap-1">
                        <label className="text-black text-sm font-medium ml-1">Winch type</label>
                        <input
                            type="text"
                            name="winchType"
                            value={formData.winchType}
                            onChange={handleChange}
                            placeholder="write a winch type......."
                            className="w-full bg-[#EBEFFF] border border-[#5D7DF3] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                        />
                    </div>

                    {/* Ramp type */}
                    <div className="flex flex-col gap-1">
                        <label className="text-black text-sm font-medium ml-1">Ramp type</label>
                        <input
                            type="text"
                            name="rampType"
                            value={formData.rampType}
                            onChange={handleChange}
                            placeholder="write a ramp type......."
                            className="w-full bg-[#EBEFFF] border border-[#5D7DF3] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                        />
                    </div>

                    {/* Winch availability */}
                    <div className="flex flex-col gap-1">
                        <label className="text-black text-sm font-medium ml-1">Winch availability</label>
                        <input
                            type="text"
                            name="winchAvailability"
                            value={formData.winchAvailability}
                            onChange={handleChange}
                            placeholder="write a winch availability......."
                            className="w-full bg-[#EBEFFF] border border-[#5D7DF3] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                        />
                    </div>

                    {/* Recovery vehicle type - CUSTOM DROPDOWN */}
                    <div className="flex flex-col gap-1 relative z-40" ref={recoveryVehicleTypeRef}>
                        <label className="text-black text-sm font-medium ml-1">Recovery vehicle type</label>

                        {/* Trigger */}
                        <div
                            onClick={() => setIsRecoveryVehicleTypeOpen(!isRecoveryVehicleTypeOpen)}
                            className="w-full bg-[#EBEFFF] border border-[#5D7DF3] rounded-lg px-4 py-3 text-sm flex items-center justify-between cursor-pointer"
                        >
                            <span className={formData.recoveryVehicleType ? "text-black" : "text-gray-400"}>
                                {formData.recoveryVehicleType || "Select a recovery vehicle type......."}
                            </span>
                            <FaChevronDown className={`text-gray-400 transition-transform duration-200 mr-3 ${isRecoveryVehicleTypeOpen ? 'rotate-180' : ''}`} />
                        </div>

                        {/* Dropdown Menu */}
                        {isRecoveryVehicleTypeOpen && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-[#EBEFFF] border border-blue-600/30 rounded-2xl shadow-xl z-50 overflow-hidden">
                                {/* Search Bar */}
                                <div className="p-3 border-b border-blue-100">
                                    <div className="flex items-center gap-2 bg-transparent px-2">
                                        <FaSearch className="text-black text-lg" />
                                        <input
                                            type="text"
                                            value={recoveryVehicleTypeSearch}
                                            onChange={(e) => setRecoveryVehicleTypeSearch(e.target.value)}
                                            placeholder="Search types..."
                                            className="w-full bg-transparent outline-none text-black text-sm placeholder-black"
                                            autoFocus
                                            onClick={(e) => e.stopPropagation()}
                                        />
                                    </div>
                                </div>

                                {/* Options List */}
                                <div className="max-h-60 overflow-y-auto bg-white">
                                    {filteredRecoveryVehicleTypes.map((option, index) => (
                                        <div
                                            key={index}
                                            onClick={() => {
                                                handleManualChange("recoveryVehicleType", option);
                                                setIsRecoveryVehicleTypeOpen(false);
                                                setRecoveryVehicleTypeSearch("");
                                            }}
                                            className="px-5 py-3 text-black text-sm hover:bg-blue-600/10 cursor-pointer transition-colors"
                                        >
                                            {option}
                                        </div>
                                    ))}
                                    {filteredRecoveryVehicleTypes.length === 0 && (
                                        <div className="px-5 py-3 text-gray-500 text-sm italic">
                                            No vehicle types found.
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Vehicle type - CUSTOM DROPDOWN */}
                    <div className="flex flex-col gap-1 relative z-30" ref={vehicleTypeRef}>
                        <label className="text-black text-sm font-medium ml-1">Recovery truck type</label>

                        {/* Trigger */}
                        <div
                            onClick={() => setIsVehicleTypeOpen(!isVehicleTypeOpen)}
                            className="w-full bg-[#EBEFFF] border border-[#5D7DF3] rounded-lg px-4 py-3 text-sm flex items-center justify-between cursor-pointer"
                        >
                            <span className={formData.vehicleType ? "text-black" : "text-gray-400"}>
                                {formData.vehicleType || "Select a vehicle types......."}
                            </span>
                            <FaChevronDown className={`text-gray-400 transition-transform duration-200 mr-3 ${isVehicleTypeOpen ? 'rotate-180' : ''}`} />
                        </div>

                        {/* Dropdown Menu */}
                        {isVehicleTypeOpen && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-[#EBEFFF] border border-blue-600/30 rounded-2xl shadow-xl z-50 overflow-hidden">
                                {/* Search Bar */}
                                <div className="p-3 border-b border-blue-100">
                                    <div className="flex items-center gap-2 bg-transparent px-2">
                                        <FaSearch className="text-black text-lg" />
                                        <input
                                            type="text"
                                            value={vehicleTypeSearch}
                                            onChange={(e) => setVehicleTypeSearch(e.target.value)}
                                            placeholder="Recovery truck Type"
                                            className="w-full bg-transparent outline-none text-black text-sm placeholder-black"
                                            autoFocus
                                            onClick={(e) => e.stopPropagation()}
                                        />
                                    </div>
                                </div>

                                {/* Options List */}
                                <div className="max-h-60 overflow-y-auto bg-white">
                                    {filteredVehicleTypes.map((option, index) => (
                                        <div
                                            key={index}
                                            onClick={() => {
                                                handleManualChange("vehicleType", option);
                                                setIsVehicleTypeOpen(false);
                                                setVehicleTypeSearch("");
                                            }}
                                            className="px-5 py-3 text-black text-sm hover:bg-blue-600/10 cursor-pointer transition-colors"
                                        >
                                            {option}
                                        </div>
                                    ))}
                                    {filteredVehicleTypes.length === 0 && (
                                        <div className="px-5 py-3 text-gray-500 text-sm italic">
                                            No vehicle types found.
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Size limits */}
                    <div className="flex flex-col gap-1">
                        <label className="text-black text-sm font-medium ml-1">Size limits</label>
                        <input
                            type="text"
                            name="sizeLimits"
                            value={formData.sizeLimits}
                            onChange={handleChange}
                            placeholder="write a size limits......."
                            className="w-full bg-[#EBEFFF] border border-[#5D7DF3] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                        />
                    </div>

                    {/* Vehicle types you can carry - CUSTOM DROPDOWN */}
                    <div className="flex flex-col gap-1 relative z-20" ref={vehicleTypesCarriedRef}>
                        <label className="text-black text-sm font-medium ml-1">Vehicle types you can carry</label>

                        {/* Trigger */}
                        <div
                            onClick={() => setIsVehicleTypesCarriedOpen(!isVehicleTypesCarriedOpen)}
                            className="w-full bg-[#EBEFFF] border border-[#5D7DF3] rounded-lg px-4 py-3 text-sm flex items-center justify-between cursor-pointer"
                        >
                            <span className={formData.vehicleTypesCarried ? "text-black" : "text-gray-400"}>
                                {formData.vehicleTypesCarried || "write a vehicle types......."}
                            </span>
                            <FaChevronDown className={`text-gray-400 transition-transform duration-200 mr-3 ${isVehicleTypesCarriedOpen ? 'rotate-180' : ''}`} />
                        </div>

                        {/* Dropdown Menu */}
                        {isVehicleTypesCarriedOpen && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-[#EBEFFF] border border-blue-600/30 rounded-2xl shadow-xl z-50 overflow-hidden">
                                {/* Search Bar */}
                                <div className="p-3 border-b border-blue-100">
                                    <div className="flex items-center gap-2 bg-transparent px-2">
                                        <FaSearch className="text-black text-lg" />
                                        <input
                                            type="text"
                                            value={vehicleTypesCarriedSearch}
                                            onChange={(e) => setVehicleTypesCarriedSearch(e.target.value)}
                                            placeholder="Search types..."
                                            className="w-full bg-transparent outline-none text-black text-sm placeholder-black"
                                            autoFocus
                                            onClick={(e) => e.stopPropagation()}
                                        />
                                    </div>
                                </div>

                                <div className="max-h-60 overflow-y-auto bg-white">
                                    {filteredVehicleTypesCarried.map((option, index) => (
                                        <div
                                            key={index}
                                            onClick={() => {
                                                handleManualChange("vehicleTypesCarried", option);
                                                setIsVehicleTypesCarriedOpen(false);
                                                setVehicleTypesCarriedSearch("");
                                            }}
                                            className="px-5 py-3 text-black text-sm hover:bg-blue-600/10 cursor-pointer transition-colors"
                                        >
                                            {option}
                                        </div>
                                    ))}
                                    {filteredVehicleTypesCarried.length === 0 && (
                                        <div className="px-5 py-3 text-gray-500 text-sm italic">
                                            No vehicle types found.
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Coverage area */}
                    <div className="flex flex-col gap-1">
                        <label className="text-black text-sm font-medium ml-1">Coverage area</label>
                        <input
                            type="text"
                            name="coverageArea"
                            value={formData.coverageArea}
                            onChange={handleChange}
                            placeholder="write a coverage area......."
                            className="w-full bg-[#EBEFFF] border border-[#5D7DF3] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                        />
                    </div>

                </div>


                <button
                    onClick={handleSave}
                    disabled={isSubmitting}
                    className="w-full max-w-sm bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/20 transition-all disabled:opacity-50"
                >
                    {isSubmitting ? "Saving..." : "Save Vehicle"}
                </button>
            </div>

        </div>
    );
}
