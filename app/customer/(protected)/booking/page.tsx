"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Stepper from "@/components/book-ride/Stepper";
import { FaMapMarkerAlt, FaRegCalendarAlt, FaRegClock, FaChevronDown, FaCheck, FaChevronUp } from "react-icons/fa";
import SuccessModal from "@/components/book-ride/SuccessModal";
import DriverList from "@/components/book-ride/DriverList";
import DriverDetail from "@/components/book-ride/DriverDetail";
import DriverOnTheWay from "@/components/book-ride/DriverOnTheWay";
import RideCompleted from "@/components/book-ride/RideCompleted";
import RideReview from "@/components/book-ride/RideReview";

import CustomDatePicker from "@/components/book-ride/CustomDatePicker";
import CustomSelect from "@/components/book-ride/CustomSelect";
import LocationPermissionModal from "@/components/book-ride/LocationPermissionModal";
import { useRouter } from "next/navigation";

export default function BookingPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        pickup: "",
        dropoff: "",
        date: "",
        time: "",
        passengers: 1,
        rideType: "standard",
        recoveryReason: "",
        hasKeys: "yes",
        recoveryMethod: "",
        vehicleType: "",
        vehicleColor: "",
        vehicleRegistration: "",
        groundClearance: "",
        notes: ""
    });

    const [showModal, setShowModal] = useState(false);
    const [showDrivers, setShowDrivers] = useState(false);
    const [showOnTheWay, setShowOnTheWay] = useState(false);
    const [showRideCompleted, setShowRideCompleted] = useState(false);
    const [showRideReview, setShowRideReview] = useState(false);
    const [showLocationPermission, setShowLocationPermission] = useState(false);
    const [selectedDriver, setSelectedDriver] = useState<any>(null);
    const router = useRouter();
    const [activeDetailSection, setActiveDetailSection] = useState<string | null>(null);

    const vehicleTypes = [
        { value: "sedan", label: "Sedan" },
        { value: "suv", label: "SUV" },
        { value: "van", label: "Van" },
        { value: "bike", label: "Bike" },
    ];

    const vehicleColors = [
        { value: "black", label: "Black" },
        { value: "white", label: "White" },
        { value: "silver", label: "Silver" },
        { value: "blue", label: "Blue" },
        { value: "red", label: "Red" },
        { value: "other", label: "Other" },
    ];

    // Generate simple time options
    const timeOptions = Array.from({ length: 48 }).map((_, i) => {
        const h = Math.floor(i / 2);
        const m = i % 2 === 0 ? "00" : "30";
        const time = `${h.toString().padStart(2, "0")}:${m}`;
        return { value: time, label: time };
    });


    const handleNext = () => {
        if (currentStep < 6) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleModalConfirm = () => {

        console.log("Booking confirmed:", formData);
        setShowModal(false);
        setShowDrivers(true);
    };

    const handleRideDone = () => {
        setShowRideCompleted(false);
        setShowRideReview(true);
    };

    const handleReviewSubmit = (rating: number, feedback: string) => {
        console.log("Review submitted:", { rating, feedback });

        router.push("/customer/dashboard");
    };

    const handleBookNext = () => {

        setCurrentStep(1);
        setFormData({
            pickup: "",
            dropoff: "",
            date: "",
            time: "",
            passengers: 1,
            rideType: "standard",
            recoveryReason: "",
            hasKeys: "yes",
            recoveryMethod: "",
            vehicleType: "",
            vehicleColor: "",
            vehicleRegistration: "",
            groundClearance: "",
            notes: ""
        });
        setShowRideReview(false);
        setSelectedDriver(null);
        setShowDrivers(false);
    };

    if (showRideReview && selectedDriver) {
        return (
            <RideReview
                driver={selectedDriver}
                onSubmit={handleReviewSubmit}
                onBookNext={handleBookNext}
            />
        );
    }

    if (showRideCompleted && selectedDriver) {
        return (
            <RideCompleted
                driverName={selectedDriver.name}
                onLeaveReview={handleRideDone}
                onDone={handleRideDone}
            />
        );
    }

    if (showOnTheWay && selectedDriver) {
        return (
            <DriverOnTheWay
                driver={selectedDriver}
                pickup={formData.pickup || "abc"}
                dropoff={formData.dropoff || "abc"}
                fare="18.50"
            />
        );
    }

    return (
        <div className="flex flex-col h-full flex-1">
            <SuccessModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                onConfirm={handleModalConfirm}
            />

            <LocationPermissionModal
                isOpen={showLocationPermission}
                onClose={() => setShowLocationPermission(false)}
                onAllow={(type) => {
                    console.log("Allowed location:", type);
                    setShowLocationPermission(false);
                    // Could auto-fill location here if logic existed
                }}
            />


            <div className="mb-4 md:mb-8">
                <h1 className="text-2xl md:text-4xl font-bold text-[#110028] mb-2">{currentStep === 5 ? "Choose A Driver" : "Book a Recovery Vehicle"}</h1>
                <p className="text-[#110028] font-medium text-xs md:text-sm">Book a job and get where you need to go</p>
            </div>

            <div className="flex-1 relative mt-8">

                <Stepper currentStep={currentStep} />

                <div className="max-w-6xl mx-auto w-full px-4 sm:px-6">

                    {currentStep === 1 && (
                        <div className="flex flex-col gap-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#110028] text-center pt-8">
                                Allow Maps to Access this device&apos;s precise location?
                            </h2>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Left: Inputs */}
                                <div className="space-y-6 min-h-[450px] flex flex-col justify-center border border-[#003A86] rounded-3xl p-6">
                                    <div className="space-y-3">
                                        <label className="block text-base font-bold text-[#110028]">Pickup Location</label>
                                        <div className="relative">
                                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 text-lg">
                                                <FaMapMarkerAlt />
                                            </div>
                                            <input
                                                type="text"
                                                value={formData.pickup}
                                                onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
                                                onClick={() => setShowLocationPermission(true)}
                                                placeholder="Enter your pickup location"
                                                className="w-full pl-14 pr-6 py-4 rounded-xl border border-[#5D7DF3] bg-[#E0E7FF] focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-500 cursor-pointer"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <label className="block text-base font-bold text-[#110028]">Dropoff Location</label>
                                        <div className="relative">
                                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-red-500 text-lg">
                                                <FaMapMarkerAlt />
                                            </div>
                                            <input
                                                type="text"
                                                value={formData.dropoff}
                                                onChange={(e) => setFormData({ ...formData, dropoff: e.target.value })}
                                                onClick={() => setShowLocationPermission(true)}
                                                placeholder="Enter your dropoff location"
                                                className="w-full pl-14 pr-6 py-4 rounded-xl border border-[#5D7DF3] bg-[#E0E7FF] focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-500 cursor-pointer"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Right: Map Preview */}
                                <div className="min-h-[450px] relative overflow-hidden flex items-center justify-center border border-[#003A86] rounded-3xl">
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 gap-2">
                                        <FaMapMarkerAlt className="text-6xl text-gray-300" />
                                        <span className="font-medium text-lg">Map Preview</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}


                    {currentStep === 2 && (
                        <div className="flex flex-col gap-6">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#110028]">When do you want to ride?</h2>

                            <div className="border border-[#003A86] rounded-3xl p-4 md:p-12 space-y-8 min-h-[400px] bg-[#EBEFFF]/50 relative">
                                <CustomDatePicker
                                    label="Date"
                                    value={formData.date}
                                    onChange={(date) => setFormData({ ...formData, date })}
                                />
                                <CustomSelect
                                    label="Time"
                                    value={formData.time}
                                    onChange={(time) => setFormData({ ...formData, time: time as string })}
                                    options={timeOptions}
                                    iconSrc="/Assets/tabler_clock.png"
                                    placeholder="Select time"
                                />
                            </div>
                        </div>
                    )}


                    {currentStep === 3 && (
                        <div className="flex flex-col gap-6">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#110028]">Recovery Details</h2>
                            <div className="border border-[#003A86] rounded-3xl p-6 md:p-12 bg-[#EBEFFF]/50">

                                {/* Reason For Recovery */}
                                <div className="border-b border-[#003A86]/20 py-4">
                                    <div
                                        className="flex items-center justify-between cursor-pointer"
                                        onClick={() => setActiveDetailSection(activeDetailSection === 'reason' ? null : 'reason')}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center shrink-0">
                                                <FaCheck className="text-white text-sm" />
                                            </div>
                                            <span className="text-lg font-medium text-[#110028]">{formData.recoveryReason || "Reason For Recovery"}</span>
                                        </div>
                                        {activeDetailSection === 'reason' ? <FaChevronUp /> : <FaChevronDown />}
                                    </div>

                                    {activeDetailSection === 'reason' && (
                                        <div className="mt-4 pl-12">
                                            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                                                <div className="bg-[#EBEFFF] p-4 border-b border-gray-100 font-medium text-[#110028]">
                                                    Reason for recovery
                                                </div>
                                                <div className="p-2 space-y-1">
                                                    {["Breakdown", "Accident", "Flat tire", "No fuel", "Battery dead", "Vehicle won’t start", "Transport only"].map((item) => (
                                                        <div
                                                            key={item}
                                                            onClick={() => {
                                                                setFormData({ ...formData, recoveryReason: item });
                                                                setActiveDetailSection(null);
                                                            }}
                                                            className="px-4 py-2 hover:bg-gray-50 cursor-pointer rounded-lg text-gray-700 transition-colors"
                                                        >
                                                            {item}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Does vehicle have keys? */}
                                <div className="border-b border-[#003A86]/20 py-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center shrink-0">
                                                <FaCheck className="text-white text-sm" />
                                            </div>
                                            <span className="text-lg font-medium text-[#110028]">Does vehicle have keys?</span>
                                        </div>

                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => setFormData({ ...formData, hasKeys: "yes" })}
                                                className={`px-6 py-1.5 rounded-lg text-sm font-bold transition-colors ${formData.hasKeys === "yes" ? "bg-[#5D7DF3] text-white" : "bg-white border border-gray-200 text-gray-600"}`}
                                            >
                                                Yes
                                            </button>
                                            <button
                                                onClick={() => setFormData({ ...formData, hasKeys: "no" })}
                                                className={`px-6 py-1.5 rounded-lg text-sm font-bold transition-colors ${formData.hasKeys === "no" ? "bg-[#5D7DF3] text-white" : "bg-white border border-gray-200 text-gray-600"}`}
                                            >
                                                No
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Recovery method */}
                                <div className="py-4">
                                    <div
                                        className="flex items-center justify-between cursor-pointer"
                                        onClick={() => setActiveDetailSection(activeDetailSection === 'method' ? null : 'method')}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center shrink-0">
                                                <FaCheck className="text-white text-sm" />
                                            </div>
                                            <span className="text-lg font-medium text-[#110028]">{formData.recoveryMethod || "Recovery method"}</span>
                                        </div>
                                        {activeDetailSection === 'method' ? <FaChevronUp /> : <FaChevronDown />}
                                    </div>

                                    {activeDetailSection === 'method' && (
                                        <div className="mt-4 pl-12">
                                            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                                                <div className="bg-[#EBEFFF] p-4 border-b border-gray-100 font-medium text-[#110028]">
                                                    Recovery method
                                                </div>
                                                <div className="p-2 space-y-1">
                                                    {["Winching", "Full Lift", "Unknown"].map((item) => (
                                                        <div
                                                            key={item}
                                                            onClick={() => {
                                                                setFormData({ ...formData, recoveryMethod: item });
                                                                setActiveDetailSection(null);
                                                            }}
                                                            className="px-4 py-2 hover:bg-gray-50 cursor-pointer rounded-lg text-gray-700 transition-colors"
                                                        >
                                                            {item}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                            </div>
                        </div>
                    )}


                    {currentStep === 4 && (
                        <div className="flex flex-col gap-6">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#110028]">Vehicle details</h2>
                            <div className="border border-[#003A86] rounded-3xl p-6 md:p-12 space-y-6 bg-[#EBEFFF]/50">

                                {/* Vehicle Type */}
                                <CustomSelect
                                    label="Vehicle Type"
                                    value={formData.vehicleType}
                                    onChange={(val) => setFormData({ ...formData, vehicleType: val as string })}
                                    options={vehicleTypes}
                                    placeholder="Select type"
                                />

                                {/* Vehicle Color */}
                                <CustomSelect
                                    label="Vehicle Color"
                                    value={formData.vehicleColor}
                                    onChange={(val) => setFormData({ ...formData, vehicleColor: val as string })}
                                    options={vehicleColors}
                                    placeholder="Select color"
                                />

                                {/* UK Registration No */}
                                <div className="space-y-2">
                                    <label className="block text-base font-bold text-[#110028]">UK Registration No</label>
                                    <input
                                        type="text"
                                        value={formData.vehicleRegistration}
                                        onChange={(e) => setFormData({ ...formData, vehicleRegistration: e.target.value })}
                                        placeholder="Enter reg no"
                                        className="w-full px-6 py-4 rounded-xl border border-[#5D7DF3] bg-[#E0E7FF] text-[#110028] focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                                    />
                                </div>

                                {/* Whether car has low ground clearance */}
                                <div className="space-y-2">
                                    <label className="block text-base font-bold text-[#110028]">Whether car has low ground clearance</label>
                                    <input
                                        type="text"
                                        value={formData.groundClearance}
                                        onChange={(e) => setFormData({ ...formData, groundClearance: e.target.value })}
                                        placeholder="Clearance"
                                        className="w-full px-6 py-4 rounded-xl border border-[#5D7DF3] bg-[#E0E7FF] text-[#110028] focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                                    />
                                </div>

                                {/* Notes */}
                                <div className="space-y-2">
                                    <label className="block text-base font-bold text-[#110028]">Notes</label>
                                    <input
                                        type="text"
                                        value={formData.notes}
                                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                        placeholder="Write a notes..."
                                        className="w-full px-6 py-4 rounded-xl border border-[#5D7DF3] bg-[#E0E7FF] text-[#110028] focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                                    />
                                </div>

                            </div>
                        </div>
                    )}


                    {currentStep === 5 && (
                        <div className="flex flex-col gap-6 h-[600px] w-full overflow-hidden">
                            {/* <h2 className="text-2xl md:text-3xl font-bold text-[#110028]">Choose A Driver</h2> */}
                            <div className="flex flex-col md:flex-row gap-6 flex-1 min-h-0">
                                <div className={`${selectedDriver ? 'hidden md:block w-full md:w-1/3' : 'w-full'} transition-all duration-300 h-full`}>
                                    <DriverList
                                        onSelectDriver={setSelectedDriver}
                                        onAcceptDriver={(driver) => {
                                            setSelectedDriver(driver);
                                            setCurrentStep(6);
                                        }}
                                        selectedDriverId={selectedDriver?.id}
                                    />
                                </div>
                                {selectedDriver && (
                                    <div className="flex-1 min-w-0 h-full">
                                        <DriverDetail
                                            driver={selectedDriver}
                                            onClose={() => setSelectedDriver(null)}
                                            onBook={() => setCurrentStep(6)}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {currentStep === 6 && (
                        <div className="flex flex-col gap-6">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#110028]">Confirm Your Booking</h2>
                            <div className="border border-[#5D7DF3] rounded-3xl p-8 md:p-12 space-y-6 bg-[#EBEFFF]/50">
                                <div className="flex justify-between items-center">
                                    <span className="text-[#110028] text-lg md:text-xl">Pickup</span>
                                    <span className="text-[#110028] text-lg md:text-xl font-medium">{formData.pickup || "abc"}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[#110028] text-lg md:text-xl">Dropoff</span>
                                    <span className="text-[#110028] text-lg md:text-xl font-medium">{formData.dropoff || "abc"}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[#110028] text-lg md:text-xl">Date & Time</span>
                                    <span className="text-[#110028] text-lg md:text-xl font-medium">
                                        {formData.date ? formData.date.split('-').reverse().join('-') : ''} at {formData.time || "02:05"}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}


                    <div className="flex justify-between items-center mt-8 md:mt-16 gap-4 md:gap-6">
                        <button
                            type="button"
                            onClick={handleBack}
                            disabled={currentStep === 1}
                            className={`w-1/2 py-3.5 rounded-xl border border-[#5D7DF3] text-[#110028] font-bold transition-colors ${currentStep === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-50"}`}
                        >
                            Back
                        </button>
                        {currentStep !== 5 && (
                            <button
                                type="button"
                                onClick={currentStep === 6 ? () => setShowOnTheWay(true) : handleNext}
                                className="w-1/2 py-3.5 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                            >
                                {currentStep === 6 ? "Confirm" : "Next"}
                            </button>
                        )}
                    </div>
                </div>
            </div>

        </div>
    );
}
