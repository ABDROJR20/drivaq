"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Stepper from "@/components/book-ride/Stepper";
import { FaMapMarkerAlt } from "react-icons/fa";
import SuccessModal from "@/components/book-ride/SuccessModal";
import DriverList from "@/components/book-ride/DriverList";
import DriverDetail from "@/components/book-ride/DriverDetail";
import DriverOnTheWay from "@/components/book-ride/DriverOnTheWay";
import RideCompleted from "@/components/book-ride/RideCompleted";
import RideReview from "@/components/book-ride/RideReview";
import { useRouter } from "next/navigation";

export default function BookRidePage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        pickup: "",
        dropoff: "",
        date: "",
        time: "",
        rideType: "standard"
    });

    const [showModal, setShowModal] = useState(false);
    const [showDrivers, setShowDrivers] = useState(false);
    const [showOnTheWay, setShowOnTheWay] = useState(false);
    const [showRideCompleted, setShowRideCompleted] = useState(false);
    const [showRideReview, setShowRideReview] = useState(false);
    const [selectedDriver, setSelectedDriver] = useState<any>(null);
    const router = useRouter();

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (showOnTheWay) {
            timer = setTimeout(() => {
                setShowOnTheWay(false);
                setShowRideCompleted(true);
            }, 10000); // 10 seconds
        }
        return () => clearTimeout(timer);
    }, [showOnTheWay]);

    const handleNext = () => {
        if (currentStep === 3) {
            setShowModal(true);
        } else if (currentStep === 4) {
            setShowOnTheWay(true);
        } else if (currentStep < 4) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleModalConfirm = () => {
        // Here you would typically send the data to the backend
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
        // Reset flow or go to dashboard
        router.push("/customer/dashboard");
    };

    const handleBookNext = () => {
        // Reset state to start a new booking
        setCurrentStep(1);
        setFormData({
            pickup: "",
            dropoff: "",
            date: "",
            time: "",
            rideType: "standard"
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
                onLeaveReview={handleRideDone} // Using same handler for both buttons as per flow implication, or could separate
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
        <div className="flex flex-col h-full">
            <SuccessModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                onConfirm={handleModalConfirm}
            />

            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-[#110028] mb-2">Ride Booking</h1>
                <p className="text-[#110028] font-medium text-sm">Book a ride and get where you need to go</p>
            </div>

            {showDrivers ? (
                <div className="flex-1 min-h-0 flex gap-6">
                    <div className={`${selectedDriver ? 'w-1/3' : 'w-full'} transition-all duration-300`}>
                        <DriverList
                            onSelectDriver={setSelectedDriver}
                            onAcceptDriver={(driver) => {
                                setSelectedDriver(driver);
                                setShowDrivers(false);
                                setCurrentStep(4);
                            }}
                            selectedDriverId={selectedDriver?.id}
                        />
                    </div>
                    {selectedDriver && (
                        <div className="flex-1 min-w-0">
                            <DriverDetail
                                driver={selectedDriver}
                                onClose={() => setSelectedDriver(null)}
                            />
                        </div>
                    )}
                </div>
            ) : (
                /* Main Content Card */
                <div className="bg-[#E0E7FF] border border-[#5D7DF3] rounded-3xl p-8 md:p-12 flex-1 relative">
                    {/* Stepper */}
                    <Stepper currentStep={currentStep} />

                    {/* Step Content */}
                    <div className="max-w-2xl mx-auto">

                        {/* Step 1: Location */}
                        {currentStep === 1 && (
                            <>
                                <h2 className="text-3xl font-bold text-[#110028] mb-8">Where are you going?</h2>
                                <form className="space-y-8">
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
                                                placeholder="Enter your pickup location"
                                                className="w-full pl-14 pr-6 py-4 rounded-xl border border-[#5D7DF3] bg-[#E0E7FF] focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-500"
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
                                                placeholder="Enter your dropoff location"
                                                className="w-full pl-14 pr-6 py-4 rounded-xl border border-[#5D7DF3] bg-[#E0E7FF] focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-500"
                                            />
                                        </div>
                                    </div>
                                </form>
                            </>
                        )}

                        {/* Step 2: Schedule */}
                        {currentStep === 2 && (
                            <>
                                <h2 className="text-3xl font-bold text-[#110028] mb-8">When do you want to ride?</h2>
                                <form className="space-y-6">
                                    {/* Date */}
                                    <div className="space-y-3">
                                        <label className="flex items-center gap-2 text-base font-bold text-[#110028]">
                                            <div className="relative w-5 h-5">
                                                <Image
                                                    src="/Assets/calender.png"
                                                    alt="Date"
                                                    fill
                                                    className="object-contain"
                                                />
                                            </div>
                                            Date
                                        </label>
                                        <div className="relative">
                                            <div className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5">
                                                <Image
                                                    src="/Assets/calender.png"
                                                    alt="Date"
                                                    fill
                                                    className="object-contain opacity-40"
                                                />
                                            </div>
                                            <input
                                                type="date"
                                                value={formData.date}
                                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                                className="w-full pl-14 pr-6 py-4 rounded-xl border border-[#5D7DF3] bg-[#E0E7FF] focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-500"
                                            />
                                        </div>
                                    </div>

                                    {/* Time */}
                                    <div className="space-y-3">
                                        <label className="flex items-center gap-2 text-base font-bold text-[#110028]">
                                            <div className="relative w-5 h-5">
                                                <Image
                                                    src="/Assets/timer.png"
                                                    alt="Time"
                                                    fill
                                                    className="object-contain"
                                                />
                                            </div>
                                            Time
                                        </label>
                                        <div className="relative">
                                            <div className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5">
                                                <Image
                                                    src="/Assets/timer.png"
                                                    alt="Time"
                                                    fill
                                                    className="object-contain opacity-40"
                                                />
                                            </div>
                                            <input
                                                type="time"
                                                value={formData.time}
                                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                                className="w-full pl-14 pr-6 py-4 rounded-xl border border-[#5D7DF3] bg-[#E0E7FF] focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-500"
                                            />
                                        </div>
                                    </div>

                                    {/* Passengers */}
                                    <div className="space-y-3">
                                        <label className="flex items-center gap-2 text-base font-bold text-[#110028]">
                                            <div className="relative w-5 h-5">
                                                <Image
                                                    src="/Assets/passengers.png"
                                                    alt="Passengers"
                                                    fill
                                                    className="object-contain"
                                                />
                                            </div>
                                            Passengers
                                        </label>
                                        <div className="relative">
                                            <div className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5">
                                                <Image
                                                    src="/Assets/passengers.png"
                                                    alt="Passengers"
                                                    fill
                                                    className="object-contain opacity-40"
                                                />
                                            </div>
                                            <select
                                                className="w-full pl-14 pr-6 py-4 rounded-xl border border-[#5D7DF3] bg-[#E0E7FF] focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 appearance-none cursor-pointer"
                                                defaultValue="1"
                                            >
                                                {[1, 2, 3, 4, 5, 6].map(num => (
                                                    <option key={num} value={num}>{num}</option>
                                                ))}
                                            </select>
                                            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </>
                        )}

                        {/* Step 3: Ride Type */}
                        {currentStep === 3 && (
                            <>
                                <h2 className="text-3xl font-bold text-[#110028] mb-8">Choose Your Ride</h2>
                                <div className="space-y-4">
                                    {[
                                        {
                                            id: "standard",
                                            name: "Standard (Non Ac)",
                                            description: "Standard vehicle for everyday trips",
                                            price: "£24.50",
                                            image: "/Assets/standard car.png"
                                        },
                                        {
                                            id: "comfort",
                                            name: "Comfort ( Ac)",
                                            description: "Premium vehicle with extra spaces",
                                            price: "£24.50",
                                            image: "/Assets/comfort car.png"
                                        },
                                        {
                                            id: "premium",
                                            name: "Premium (Luxury car)",
                                            description: "Luxury vehicle with top features",
                                            price: "£24.50",
                                            image: "/Assets/premium car.png"
                                        }
                                    ].map((ride) => (
                                        <div
                                            key={ride.id}
                                            onClick={() => setFormData({ ...formData, rideType: ride.id })}
                                            className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.rideType === ride.id
                                                ? "border-[#5D7DF3] bg-[#E0E7FF]"
                                                : "border-gray-200 bg-gray-50 hover:border-blue-300"
                                                }`}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="relative w-24 h-16">
                                                    <Image
                                                        src={ride.image}
                                                        alt={ride.name}
                                                        fill
                                                        className="object-contain"
                                                    />
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-bold text-[#110028]">{ride.name}</h3>
                                                    <p className="text-sm text-gray-500">{ride.description}</p>
                                                </div>
                                            </div>
                                            <span className="text-xl font-bold text-[#110028]">{ride.price}</span>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {/* Step 4: Confirm */}
                        {currentStep === 4 && (
                            <>
                                <h2 className="text-3xl font-bold text-[#110028] mb-8">Confirm Your Booking</h2>
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#110028] text-lg">Pickup</span>
                                        <span className="text-[#110028] text-lg font-medium">{formData.pickup || "abc"}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#110028] text-lg">Dropoff</span>
                                        <span className="text-[#110028] text-lg font-medium">{formData.dropoff || "abc"}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#110028] text-lg">Date & Time</span>
                                        <span className="text-[#110028] text-lg font-medium">{formData.date} at {formData.time || "02:05"}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#110028] text-lg">Passengers</span>
                                        <span className="text-[#110028] text-lg font-medium">1</span>
                                    </div>

                                    <div className="h-px bg-[#5D7DF3] my-6"></div>

                                    <div className="flex justify-between items-center">
                                        <span className="text-[#110028] text-xl font-bold">Estimated Fare</span>
                                        <span className="text-[#110028] text-xl font-bold">£18.50</span>
                                    </div>

                                    <div className="flex items-center gap-2 text-[#110028]">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                        </svg>
                                        <span className="text-sm">Payment: **** **** **** 4242</span>
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Navigation Buttons */}
                        <div className="flex justify-between items-center mt-16 gap-6">
                            <button
                                type="button"
                                onClick={handleBack}
                                disabled={currentStep === 1}
                                className={`w-1/2 py-3.5 rounded-xl border border-[#5D7DF3] text-[#110028] font-bold transition-colors ${currentStep === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-50"}`}
                            >
                                Back
                            </button>
                            {currentStep !== 3 && (
                                <button
                                    type="button"
                                    onClick={currentStep === 4 ? () => setShowOnTheWay(true) : handleNext}
                                    className="w-1/2 py-3.5 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                                >
                                    {currentStep === 4 ? "Book Ride" : "Next"}
                                </button>
                            )}
                            {currentStep === 3 && (
                                <button
                                    type="button"
                                    onClick={handleNext}
                                    className="w-1/2 py-3.5 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                                >
                                    Next
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
