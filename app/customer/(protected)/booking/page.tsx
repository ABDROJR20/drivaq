"use client";

import { useState, useEffect } from "react";
import Stepper from "@/components/book-ride/Stepper";
import { FaMapMarkerAlt, FaRegCalendarAlt, FaRegClock, FaChevronDown, FaCheck, FaChevronUp } from "react-icons/fa";
import { GoogleMap, Autocomplete, Marker, useJsApiLoader, Libraries, DirectionsRenderer } from "@react-google-maps/api";
import SuccessModal from "@/components/book-ride/SuccessModal";
import DriverOnTheWay from "@/components/book-ride/DriverOnTheWay";
import RideCompleted from "@/components/book-ride/RideCompleted";
import RideReview from "@/components/book-ride/RideReview";
import CustomDatePicker from "@/components/book-ride/CustomDatePicker";
import CustomSelect from "@/components/book-ride/CustomSelect";
import LocationPermissionModal from "@/components/book-ride/LocationPermissionModal";
import CancelBookingModal from "@/components/book-ride/CancelBookingModal";
import ValidationModal from "@/components/book-ride/ValidationModal";
import { useRouter, useSearchParams } from "next/navigation";
import { useUser } from "@/components/UserContext";
import { Suspense } from "react";
import toast from "react-hot-toast";

const libraries: Libraries = ["places"];

const mapContainerStyle = {
    width: '100%',
    height: '100%',
    borderRadius: '24px'
};

const defaultCenter = {
    lat: 52.3555, // UK Center
    lng: -1.1743
};

function BookingContent() {
    const { user } = useUser();
    const router = useRouter();
    const searchParams = useSearchParams();

    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        pickup: "",

        dropoff: "",
        pickupCoords: null as { lat: number, lng: number } | null,
        dropoffCoords: null as { lat: number, lng: number } | null,
        locationType: "",
        date: "",
        time: "",
        normalHours: "",
        outOfHours: "",
        passengers: 1,
        rideType: "standard",
        recoveryReason: "",
        hasKeys: "",
        recoveryMethod: "",
        recoveryType: "",
        vehicleType: "",
        vehicleColor: "",
        vehicleRegistration: "",
        canRoll: "",
        needsWinch: "",
        keysAvailable: "",
        groundClearance: "",
        needsSpecLift: "",
        isMotorway: "",
        isOutOfHours: "",

        notes: "",
        photo: "", // Base64 string
        customAddons: [] as string[] // Array of selected custom addon IDs
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [showModal, setShowModal] = useState(false);
    const [showOnTheWay, setShowOnTheWay] = useState(false);
    const [showRideCompleted, setShowRideCompleted] = useState(false);
    const [showRideReview, setShowRideReview] = useState(false);

    const [validationModal, setValidationModal] = useState({
        isOpen: false,
        title: "Missing Information",
        message: ""
    });

    const [showLocationPermission, setShowLocationPermission] = useState(false);
    const [activeJobs, setActiveJobs] = useState<any[]>([]); // Array of active jobs
    const [activeJob, setActiveJob] = useState<any>(null); // Currently highlighted job (deprecated but keeping for compat if needed, or we just rely on activeJobs[0])
    const [editingJobId, setEditingJobId] = useState<string | null>(null);
    const [polling, setPolling] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [viewingNewBooking, setViewingNewBooking] = useState(false);
    const [activeDetailSection, setActiveDetailSection] = useState<string | null>(null);
    const [cancelJobId, setCancelJobId] = useState<string | null>(null);
    const [pickupAutocomplete, setPickupAutocomplete] = useState<any>(null);
    const [dropoffAutocomplete, setDropoffAutocomplete] = useState<any>(null);
    const [directionsResponse, setDirectionsResponse] = useState<google.maps.DirectionsResult | null>(null);

    const [pricingSettings, setPricingSettings] = useState({
        basePrice: 60,
        includedMiles: 6,
        pricePerMile: 1.75,
        winch: 50,
        specLift: 50,
        noKeys: 30,
        nonRolling: 30,
        motorway: 0,
        outOfHours: 50,
        customAddons: [] as { name: string; price: number; enabled: boolean }[],
    });

    useEffect(() => {
        const fetchPricing = async () => {
            try {
                const res = await fetch("/api/admin/pricing");
                if (res.ok) {
                    const data = await res.json();
                    setPricingSettings(prev => ({
                        ...prev,
                        ...data,
                        // Ensure mapping if backend uses outOfHoursPrice
                        outOfHours: data.outOfHoursPrice !== undefined ? data.outOfHoursPrice : (data.outOfHours || prev.outOfHours)
                    }));
                }
            } catch (err) {
                console.error("Failed to load pricing settings", err);
            }
        };
        fetchPricing();
    }, []);

    const { isLoaded, loadError } = useJsApiLoader({
        id: "google-map-script",
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!,
        libraries,
    });

    const calculatePrice = () => {
        let basePrice = pricingSettings.basePrice;
        let addonsPrice = 0;
        let distancePrice = 0;
        let distanceStr = "0 miles";

        if (directionsResponse && directionsResponse.routes[0].legs[0]) {
            const leg = directionsResponse.routes[0].legs[0];
            const meters = leg.distance?.value || 0;
            const miles = meters / 1609.34;
            distanceStr = `${miles.toFixed(1)} miles`;
            if (miles > pricingSettings.includedMiles) {
                distancePrice = (miles - pricingSettings.includedMiles) * pricingSettings.pricePerMile;
            }
        }

        if (formData.needsSpecLift === "yes") addonsPrice += pricingSettings.specLift;
        if (formData.keysAvailable === "no") addonsPrice += pricingSettings.noKeys;



        console.log(formData, "formData");

        // Out of hours (9pm-7am)
        let isOutOfHoursFlag = formData.isOutOfHours === "yes";
        console.log(isOutOfHoursFlag, "isOutOfHoursFlag");
        if (!isOutOfHoursFlag && formData.time) {
            const hour = parseInt(formData.time.split(':')[0]);
            if (hour >= 21 || hour < 7) {
                isOutOfHoursFlag = true;
            }
        }
        if (isOutOfHoursFlag) addonsPrice += 50; // Fixed £50 surcharge

        // Custom Add-ons Calculation
        if (formData.customAddons && pricingSettings.customAddons) {
            formData.customAddons.forEach((id: string) => {
                const addon = pricingSettings.customAddons.find((a: any) => a._id === id);
                // Ensure price is added (and handle potential undefined price by defaulting to 0)
                if (addon && typeof addon.price === 'number') {
                    addonsPrice += addon.price;
                }
            });
        }

        const total = basePrice + distancePrice + addonsPrice;
        return {
            total: total.toFixed(2),
            distance: distanceStr,
            base: basePrice,
            distancePrice: distancePrice.toFixed(2),
            addons: addonsPrice.toFixed(2)
        };
    };

    const vehicleTypes = [
        { value: "car", label: "Car" },
        { value: "suv", label: "SUV" },
        { value: "van", label: "Van" },
        { value: "EV", label: "EV" },
    ];

    const vehicleColors = [
        { value: "black", label: "Black" },
        { value: "white", label: "White" },
        { value: "silver", label: "Silver" },
        { value: "blue", label: "Blue" },
        { value: "red", label: "Red" },
        { value: "other", label: "Other" },
    ];

    const locationTypes = [
        { value: "motorway", label: "Motorway" },
        { value: "residential", label: "Residential / roadside" },
    ];

    const [filteredTimeOptions, setFilteredTimeOptions] = useState<{ value: string, label: string }[]>([]);

    useEffect(() => {
        const allTimes = Array.from({ length: 48 }).map((_, i) => {
            const h = Math.floor(i / 2);
            const m = i % 2 === 0 ? "00" : "30";
            const time = `${h.toString().padStart(2, "0")}:${m}`;
            return { value: time, label: time };
        });

        if (formData.date) {
            const today = new Date();
            const selectedDate = new Date(formData.date);

            // Check if selected date is today (ignoring time)
            if (selectedDate.setHours(0, 0, 0, 0) === today.setHours(0, 0, 0, 0)) {
                const currentHour = new Date().getHours();
                const currentMinute = new Date().getMinutes();
                const filtered = allTimes.filter(t => {
                    const [h, m] = t.value.split(':').map(Number);
                    return h > currentHour || (h === currentHour && m > currentMinute);
                });
                setFilteredTimeOptions([{ value: "ASAP", label: "ASAP" }, ...filtered]);
            } else {
                setFilteredTimeOptions([{ value: "ASAP", label: "ASAP" }, ...allTimes]);
            }
        } else {
            setFilteredTimeOptions([{ value: "ASAP", label: "ASAP" }, ...allTimes]);
        }
    }, [formData.date]);


    useEffect(() => {
        const stepParam = searchParams?.get('step');
        const editId = searchParams?.get('editJobId');

        if (stepParam && parseInt(stepParam) === 3) {
            const pickup = searchParams?.get('pickup') || "";
            const dropoff = searchParams?.get('dropoff') || "";
            const date = searchParams?.get('date') || "";
            const time = searchParams?.get('time') || "";

            setFormData(prev => ({
                ...prev,
                pickup,
                dropoff,
                date,
                time
            }));
            setCurrentStep(3);
            setViewingNewBooking(true);
        } else if (searchParams?.get('view') === 'tracking') {
            setViewingNewBooking(false); // Switch to tracking list
        } else if (editId && activeJobs.length > 0) {
            const job = activeJobs.find(j => j._id === editId);
            if (job) {
                setEditingJobId(job._id);
                setFormData({
                    pickup: job.pickup || "",
                    dropoff: job.dropoff || "",
                    pickupCoords: job.pickupCoords || null,
                    dropoffCoords: job.dropoffCoords || null,
                    locationType: job.locationType || "",
                    date: job.date ? (typeof job.date === 'string' && job.date.includes('T') ? job.date.split('T')[0] : job.date) : '',
                    time: job.time || "",
                    normalHours: job.normalHours || "",
                    outOfHours: job.outOfHours || "",
                    passengers: job.passengers || 1,
                    rideType: job.rideType || "standard",
                    recoveryReason: job.title && job.title.includes(' - ') ? job.title.split(' - ')[1] : (job.recoveryReason || ""),
                    photo: job.photo || "",
                    hasKeys: job.hasKeys || "yes",
                    recoveryMethod: job.recoveryMethod || "",
                    recoveryType: job.recoveryType || "",
                    vehicleType: job.vehicleType || "",
                    vehicleColor: job.vehicleColor || "",
                    vehicleRegistration: job.vehicleRegistration || "",
                    canRoll: job.canRoll || "",
                    needsWinch: job.needsWinch || "",
                    keysAvailable: job.keysAvailable || "",
                    groundClearance: job.groundClearance || "",
                    needsSpecLift: job.needsSpecLift || "",
                    isMotorway: job.isMotorway || "",
                    isOutOfHours: job.isOutOfHours || "",
                    notes: job.notes || "",
                    customAddons: job.customAddons || [],
                });
                setViewingNewBooking(true);
                setCurrentStep(1);
            }
        }
    }, [searchParams, activeJobs]);


    useEffect(() => {
        const checkActiveJob = async () => {

            setIsLoading(true);
            console.log("Checking active job for:", user?.email);

            if (!user || !user.email) {
                console.log("No user email available yet active check skipped.");
                return;
            }

            try {
                const res = await fetch(`/api/customer/booking?email=${user.email}`);
                console.log("Fetch active job response status:", res.status);
                if (res.ok) {
                    const data = await res.json();
                    console.log("Active jobs data response:", data);

                    if (data.jobs && data.jobs.length > 0) {
                        console.log("Found active jobs:", data.jobs.length);
                        setActiveJobs(data.jobs); // Store all jobs
                        setActiveJob(data.jobs[0]); // Optional: keep focusing on the most recent one for some logic

                        setShowOnTheWay(true);
                        setPolling(true);
                    } else if (data.job) {
                        // Fallback in case backend returns single job (unlikely now)
                        setActiveJobs([data.job]);
                        setActiveJob(data.job);
                        setShowOnTheWay(true);
                        setPolling(true);
                    } else {
                        console.log("No active job found.");
                        setActiveJobs([]);
                        setActiveJob(null);
                        setShowOnTheWay(false);
                    }
                } else {
                    console.error("Fetch active job failed:", res.statusText);
                }
            } catch (error) {
                console.error("Error checking active job:", error);
            } finally {
                setIsLoading(false);
            }
        };

        if (user && user.email) {
            checkActiveJob();
        } else {
            console.log("User context not ready or empty:", user);

            const timer = setTimeout(() => {
                console.log("User load timeout - showing form.");
                setIsLoading(false);
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [user, user?.email]);

    useEffect(() => {
        if (!polling || !activeJob?._id || !user?.email) return;

        const interval = setInterval(async () => {
            try {

                const res = await fetch(`/api/customer/booking?email=${user?.email}`);
                if (res.ok) {
                    const data = await res.json();
                    const updatedJobs = data.jobs || [];
                    setActiveJobs(updatedJobs);

                    if (updatedJobs.length > 0) {
                        setActiveJob(updatedJobs[0]);


                        if (updatedJobs[0].status === 'COMPLETED') {
                            setPolling(false);
                            setShowOnTheWay(false);
                            setShowRideReview(true);
                        }
                    } else {

                        setActiveJob(null);
                        setShowOnTheWay(false);

                    }
                }
            } catch (error) {
                console.error("Polling error:", error);
            }
        }, 5000); // Poll every 5s

        return () => clearInterval(interval);
    }, [polling, activeJob?._id, user?.email]);

    useEffect(() => {
        const calculateRoute = async () => {
            if (!formData.pickupCoords || !formData.dropoffCoords || !window.google) return;

            const directionsService = new google.maps.DirectionsService();
            try {
                const results = await directionsService.route({
                    origin: formData.pickupCoords,
                    destination: formData.dropoffCoords,
                    travelMode: google.maps.TravelMode.DRIVING
                });
                setDirectionsResponse(results);
            } catch (error) {
                console.error("Error calculating route:", error);
            }
        };

        if (formData.pickupCoords && formData.dropoffCoords) {
            calculateRoute();
        } else {
            setDirectionsResponse(null);
        }
    }, [formData.pickupCoords, formData.dropoffCoords]);



    const handleBookNewRide = () => {
        setEditingJobId(null);
        setDirectionsResponse(null);
        setFormData({
            pickup: "",
            dropoff: "",
            pickupCoords: null,
            dropoffCoords: null,
            locationType: "",
            date: "",
            time: "",
            normalHours: "",
            outOfHours: "",
            passengers: 1,
            rideType: "standard",
            recoveryReason: "",
            hasKeys: "",
            recoveryMethod: "",
            recoveryType: "",
            vehicleType: "",
            vehicleColor: "",
            vehicleRegistration: "",
            canRoll: "",
            needsWinch: "",
            keysAvailable: "",
            groundClearance: "",
            needsSpecLift: "",
            isMotorway: "",
            isOutOfHours: "",
            notes: "",
            photo: "",
            customAddons: []
        });
        setViewingNewBooking(true);
        setCurrentStep(1);
    }

    const handleBackToStatus = () => {
        setViewingNewBooking(false);
    }

    const handleNext = () => {

        if (currentStep === 1) {
            if (!formData.pickup || !formData.dropoff || !formData.locationType) {
                setValidationModal({
                    isOpen: true,
                    title: "Missing Information",
                    message: "Please enter pickup, dropoff locations and location type to proceed."
                });
                return;
            }

            if (!formData.pickupCoords || !formData.dropoffCoords) {
                setValidationModal({
                    isOpen: true,
                    title: "Invalid Location",
                    message: "Please select pickup and dropoff locations from the suggestions to ensure accurate map coordinates."
                });
                return;
            }
        }


        if (currentStep === 2) {
            if (!formData.date || !formData.time) {
                setValidationModal({
                    isOpen: true,
                    title: "Date & Time Required",
                    message: "Please select a date and time for your recovery."
                });
                return;
            }
        }


        if (currentStep === 3) {
            if (!formData.recoveryReason) {
                setValidationModal({
                    isOpen: true,
                    title: "Incomplete Recovery Details",
                    message: "Please select a reason for recovery."
                });
                return;
            }
        }


        if (currentStep === 4) {
            if (!formData.vehicleType || !formData.vehicleColor || !formData.vehicleRegistration) {
                setValidationModal({
                    isOpen: true,
                    title: "Vehicle Details Missing",
                    message: "Please complete all basic vehicle details including type, color, and registration."
                });
                return;
            }
        }

        if (currentStep < 5) {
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
    };

    const handleRideDone = () => {
        setShowRideCompleted(false);
        setShowRideReview(true);
    };

    const handleReviewSubmit = async (rating: number, feedback: string) => {
        console.log("Review submitted:", { rating, feedback });

        if (activeJob && activeJob._id) {
            try {
                await fetch('/api/customer/review', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        jobId: activeJob._id,
                        rating,
                        feedback
                    })
                });

            } catch (error) {
                console.error("Error saving review:", error);
            }
        }

        handleBookNext();
    };

    const handleBookNext = () => {
        setCurrentStep(1);
        setFormData({
            pickup: "",
            customAddons: [],
            dropoff: "",
            pickupCoords: null,
            dropoffCoords: null,
            locationType: "",
            date: "",
            time: "",
            normalHours: "",
            outOfHours: "",
            passengers: 1,
            rideType: "standard",
            recoveryReason: "",
            hasKeys: "yes",
            recoveryMethod: "",
            recoveryType: "",
            vehicleType: "",
            vehicleColor: "",
            vehicleRegistration: "",
            canRoll: "",
            needsWinch: "",
            keysAvailable: "",
            groundClearance: "",
            needsSpecLift: "",
            isMotorway: "",
            isOutOfHours: "",
            notes: "",
            photo: ""
        });

        setShowRideReview(false);
        setActiveJobs([]);
        setActiveJob(null);
        setShowOnTheWay(false);
        setPolling(false);
        setShowRideCompleted(false);
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center h-full min-h-[50vh]">
                <div className="w-12 h-12 border-4 border-[#5D7DF3] border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-[#110028] dark:text-gray-300 font-medium transition-colors">Loading your booking status...</p>
            </div>
        );
    }

    if (showRideReview) {
        return (
            <RideReview
                driver={{
                    name: activeJob?.driverEmail || "Driver",
                    image: "/Assets/driver-pfp.png"
                }}
                onSubmit={handleReviewSubmit}
                onBookNext={handleBookNext}
            />
        );
    }

    if (showRideCompleted) {
        return (
            <RideCompleted
                driverName={activeJob?.driverEmail || "Driver"}
                onLeaveReview={handleRideDone}
                onDone={handleBookNext}
            />
        );
    }


    if (activeJobs.length > 0 && !viewingNewBooking) {
        return (
            <div className="flex flex-col h-full min-h-[500px]">
                <div className="flex flex-col sm:flex-row justify-between items-center p-4 bg-blue-50/50 rounded-xl mb-4 gap-4">
                    <p className="text-sm font-medium text-[#110028] text-center sm:text-left">
                        {activeJobs.length > 1 ? `You have ${activeJobs.length} active recoveries` : "Need another recovery?"}
                    </p>
                    <button
                        onClick={handleBookNewRide}
                        className="text-sm font-bold text-white bg-[#5D7DF3] px-6 py-3 sm:py-2 w-full sm:w-auto rounded-xl hover:bg-blue-600 transition-colors shadow-sm"
                    >
                        Book New Recovery
                    </button>
                </div>

                <div className="space-y-6 overflow-y-auto pb-4">
                    {activeJobs.map((job, index) => (
                        <div key={job._id || index} className="w-full">
                            {activeJobs.length > 1 && (
                                <p className="text-xs text-gray-400 font-bold mb-2 uppercase tracking-wide">
                                    Recovery #{activeJobs.length - index}
                                </p>
                            )}
                            <DriverOnTheWay
                                driver={{
                                    name: job.driverName || job.driverEmail || "Waiting for driver...",
                                    id: 999,
                                    phone: "...",
                                    image: "/Assets/driver-pfp.png",
                                    rating: job.driverRating || 0
                                }}
                                pickup={job.pickup}
                                dropoff={job.dropoff}
                                fare={job.price}
                                jobStatus={job.status}
                                recoveryMethod={job.recoveryMethod}
                                date={job.date}
                                time={job.time}
                                vehicleType={job.vehicleType}
                                vehicleColor={job.vehicleColor}
                                distance={job.distance}
                                onChat={() => router.push(`/customer/chat?jobId=${job._id}`)}
                                onEdit={() => {
                                    setEditingJobId(job._id);
                                    setFormData({
                                        pickup: job.pickup,
                                        dropoff: job.dropoff,
                                        pickupCoords: null, // Reset coords on edit for now or if job has them
                                        dropoffCoords: null,
                                        locationType: job.locationType || "",
                                        date: job.date ? (typeof job.date === 'string' && job.date.includes('T') ? job.date.split('T')[0] : job.date) : '',
                                        time: job.time || "",
                                        normalHours: job.normalHours || "",
                                        outOfHours: job.outOfHours || "",
                                        passengers: 1,
                                        rideType: "standard",
                                        recoveryReason: job.title && job.title.includes(' - ') ? job.title.split(' - ')[1] : "",
                                        photo: "",
                                        hasKeys: "yes",
                                        recoveryMethod: job.recoveryMethod || "",
                                        recoveryType: job.recoveryType || "",
                                        vehicleType: job.vehicleType || "",
                                        vehicleColor: job.vehicleColor || "",
                                        vehicleRegistration: job.vehicleRegistration || "",
                                        canRoll: job.canRoll || "",
                                        needsWinch: job.needsWinch || "",
                                        keysAvailable: job.keysAvailable || "",
                                        groundClearance: "",
                                        needsSpecLift: job.needsSpecLift || "",
                                        isMotorway: job.isMotorway || "",
                                        isOutOfHours: job.isOutOfHours || "",
                                        notes: "",
                                        customAddons: job.customAddons || []
                                    });
                                    setViewingNewBooking(true);
                                    setCurrentStep(1);
                                }}
                                onCancel={() => {
                                    if (job.status === 'IN_PROGRESS') {
                                        setValidationModal({
                                            isOpen: true,
                                            title: "Cannot Cancel",
                                            message: "Cannot cancel a job currently in progress. Please contact support."
                                        });
                                        return;
                                    }
                                    setCancelJobId(job._id);
                                }}
                            />
                        </div>
                    ))}
                </div>

                <CancelBookingModal
                    isOpen={!!cancelJobId}
                    onClose={() => setCancelJobId(null)}
                    onConfirm={async () => {
                        if (!cancelJobId) return;
                        try {
                            const res = await fetch(`/api/customer/booking?jobId=${cancelJobId}`, {
                                method: 'DELETE'
                            });
                            if (res.ok) {
                                // Refresh jobs
                                setActiveJobs(prev => prev.filter(j => j._id !== cancelJobId));
                                window.dispatchEvent(new Event('job_status_updated')); // Instant header update
                                if (activeJobs.length <= 1) {
                                    setShowOnTheWay(false);
                                    setActiveJob(null);
                                }
                                setCancelJobId(null);
                            } else {
                                setValidationModal({
                                    isOpen: true,
                                    title: "Cancellation Failed",
                                    message: "Failed to cancel booking. Please try again."
                                });
                            }
                        } catch (err) {
                            console.error(err);
                            setValidationModal({
                                isOpen: true,
                                title: "Error",
                                message: "An error occurred while cancelling booking."
                            });
                        }
                    }}
                />
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full flex-1">

            <SuccessModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                onConfirm={handleModalConfirm}
            />

            <ValidationModal
                isOpen={validationModal.isOpen}
                onClose={() => setValidationModal(prev => ({ ...prev, isOpen: false }))}
                title={validationModal.title}
                message={validationModal.message}
            />

            <LocationPermissionModal
                isOpen={showLocationPermission}
                onClose={() => setShowLocationPermission(false)}
                onAllow={(type) => {
                    // ... existing logic ...
                    console.log("Allowed location:", type);
                    setShowLocationPermission(false);
                    if (navigator.geolocation) {
                        const toastId = toast.loading("Acquiring precise GPS location...", {
                            style: {
                                background: '#110028',
                                color: '#fff',
                                border: '1px solid #5D7DF3',
                                borderRadius: '12px',
                                fontWeight: '500'
                            },
                            iconTheme: {
                                primary: '#5D7DF3',
                                secondary: '#110028',
                            }
                        });

                        let bestPos: GeolocationPosition | null = null;

                        const watchId = navigator.geolocation.watchPosition(
                            (position) => {
                                console.log("GPS Update:", position.coords.accuracy, "m");
                                if (!bestPos || position.coords.accuracy < bestPos.coords.accuracy) {
                                    bestPos = position;
                                }

                                if (position.coords.accuracy < 30) {
                                    navigator.geolocation.clearWatch(watchId);
                                    toast.dismiss(toastId);
                                    handleLocationSuccess(position);
                                }
                            },
                            (error) => {
                                console.warn("GPS Error:", error);
                            },
                            { enableHighAccuracy: true, timeout: 20000, maximumAge: Infinity }
                        );

                        setTimeout(() => {
                            navigator.geolocation.clearWatch(watchId);
                            if (bestPos) {
                                toast.dismiss(toastId);
                                handleLocationSuccess(bestPos);
                            } else {
                                toast.dismiss(toastId);
                                toast.error("Unable to retrieve location. Please check GPS settings.");
                                // Fallback mock removed to force clean state or user manual input
                            }
                        }, 10000);

                        const handleLocationSuccess = (position: GeolocationPosition) => {
                            const { latitude, longitude, accuracy } = position.coords;

                            if (accuracy > 2000) {
                                toast.error(`Signal weak (Accuracy: ${Math.round(accuracy)}m). Result may be incorrect.`, { duration: 5000 });
                            } else if (accuracy > 100) {
                                toast(`Location approximate (${Math.round(accuracy)}m). Please verify pin.`, { icon: '⚠️' });
                            } else {
                                toast.success("Location updated");
                            }

                            const geocoder = (window as any).google?.maps ? new (window as any).google.maps.Geocoder() : null;
                            if (geocoder) {
                                geocoder.geocode({ location: { lat: latitude, lng: longitude } }, (results: any, status: any) => {
                                    if (status === "OK" && results?.[0]) {
                                        setFormData(prev => ({
                                            ...prev,
                                            pickup: results[0].formatted_address,
                                            pickupCoords: { lat: latitude, lng: longitude }
                                        }));
                                    } else {
                                        setFormData(prev => ({
                                            ...prev,
                                            pickup: `Lat: ${latitude.toFixed(4)}, Long: ${longitude.toFixed(4)}`,
                                            pickupCoords: { lat: latitude, lng: longitude }
                                        }));
                                    }
                                });
                            } else {
                                setFormData(prev => ({
                                    ...prev,
                                    pickup: `Lat: ${latitude.toFixed(4)}, Long: ${longitude.toFixed(4)}`,
                                    pickupCoords: { lat: latitude, lng: longitude }
                                }));
                            }
                        };

                    } else {
                        toast.error("Geolocation not supported");
                    }
                }}
            />


            <div className="mb-4 md:mb-8 flex flex-col gap-2">
                {activeJobs.length > 0 && viewingNewBooking && (
                    <button
                        onClick={handleBackToStatus}
                        className="self-start text-sm font-bold text-[#5D7DF3] hover:underline flex items-center gap-1 mb-2"
                    >
                        &larr; Back to Current Ride Status
                    </button>
                )}
                <h1 className="text-2xl md:text-4xl font-bold text-[#110028] dark:text-white mb-2">Book a Recovery Vehicle</h1>
                <p className="text-[#110028] dark:text-gray-300 font-medium text-xs md:text-sm">Book a ride and get where you need to go</p>
            </div>

            <div className="flex-1 relative mt-8">

                <Stepper currentStep={currentStep} />

                <div className="max-w-6xl mx-auto w-full px-4 sm:px-6">

                    {currentStep === 1 && (
                        <div className="flex flex-col gap-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#110028] dark:text-white text-center pt-8">
                                Allow Maps to Access this device&apos;s precise location?
                            </h2>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                                <div className="space-y-6 min-h-[450px] flex flex-col justify-center border border-[#003A86] dark:border-gray-700 rounded-3xl p-6 bg-white dark:bg-[#1e1e1e] transition-colors">
                                    <div className="space-y-3">
                                        <label className="block text-base font-bold text-[#110028] dark:text-white">Pickup Location</label>
                                        <div className="relative">
                                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 text-lg z-10">
                                                <FaMapMarkerAlt />
                                            </div>
                                            {isLoaded ? (
                                                <Autocomplete
                                                    onLoad={(autocomplete) => setPickupAutocomplete(autocomplete)}
                                                    onPlaceChanged={() => {
                                                        if (pickupAutocomplete) {
                                                            const place = pickupAutocomplete.getPlace();
                                                            const location = place.geometry?.location;
                                                            if (location) {
                                                                setFormData(prev => ({
                                                                    ...prev,
                                                                    pickup: place.formatted_address || place.name || "",
                                                                    pickupCoords: { lat: location.lat(), lng: location.lng() }
                                                                }));
                                                            }
                                                        }
                                                    }}
                                                >
                                                    <input
                                                        type="text"
                                                        value={formData.pickup}
                                                        onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
                                                        placeholder="Enter your pickup location"
                                                        className="w-full pl-14 pr-12 md:pr-40 py-4 rounded-xl border border-[#5D7DF3] dark:border-gray-600 bg-[#E0E7FF] dark:bg-[#2a2a2a] focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 dark:text-white placeholder-gray-500 text-sm md:text-base truncate"
                                                    />
                                                </Autocomplete>
                                            ) : (
                                                <input
                                                    type="text"
                                                    value={formData.pickup}
                                                    onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
                                                    placeholder="Loading maps..."
                                                    className="w-full pl-14 pr-12 md:pr-40 py-4 rounded-xl border border-[#5D7DF3] dark:border-gray-600 bg-[#E0E7FF] dark:bg-[#2a2a2a] focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 dark:text-white placeholder-gray-500 text-sm md:text-base truncate"
                                                    disabled
                                                />
                                            )}

                                            <button
                                                onClick={() => setShowLocationPermission(true)}
                                                className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 text-blue-600 hover:text-blue-800 z-10"
                                                title="Use current location"
                                            >
                                                <span className="hidden md:block text-xs font-bold border border-blue-600 px-3 py-1.5 rounded-full bg-blue-50 hover:bg-blue-100 transition-colors">
                                                    Current Location
                                                </span>
                                                <div className="md:hidden p-2 bg-blue-50 border border-blue-600 rounded-full">
                                                    <FaMapMarkerAlt className="text-sm" />
                                                </div>
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <label className="block text-base font-bold text-[#110028] dark:text-white">Dropoff Location</label>
                                        <div className="relative">
                                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-red-500 text-lg z-10">
                                                <FaMapMarkerAlt />
                                            </div>
                                            {isLoaded ? (
                                                <Autocomplete
                                                    onLoad={(autocomplete) => setDropoffAutocomplete(autocomplete)}
                                                    onPlaceChanged={() => {
                                                        if (dropoffAutocomplete) {
                                                            const place = dropoffAutocomplete.getPlace();
                                                            const location = place.geometry?.location;
                                                            if (location) {
                                                                setFormData(prev => ({
                                                                    ...prev,
                                                                    dropoff: place.formatted_address || place.name || "",
                                                                    dropoffCoords: { lat: location.lat(), lng: location.lng() }
                                                                }));
                                                            }
                                                        }
                                                    }}
                                                >
                                                    <input
                                                        type="text"
                                                        value={formData.dropoff}
                                                        onChange={(e) => setFormData({ ...formData, dropoff: e.target.value })}
                                                        placeholder="Enter your dropoff location"
                                                        className="w-full pl-14 pr-6 py-4 rounded-xl border border-[#5D7DF3] dark:border-gray-600 bg-[#E0E7FF] dark:bg-[#2a2a2a] focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 dark:text-white placeholder-gray-500"
                                                    />
                                                </Autocomplete>
                                            ) : (
                                                <input
                                                    type="text"
                                                    value={formData.dropoff}
                                                    onChange={(e) => setFormData({ ...formData, dropoff: e.target.value })}
                                                    placeholder="Loading maps..."
                                                    className="w-full pl-14 pr-6 py-4 rounded-xl border border-[#5D7DF3] dark:border-gray-600 bg-[#E0E7FF] dark:bg-[#2a2a2a] focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 dark:text-white placeholder-gray-500"
                                                    disabled
                                                />
                                            )}
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <CustomSelect
                                            label="Location type"
                                            value={formData.locationType}
                                            onChange={(val) => setFormData({ ...formData, locationType: val as string })}
                                            options={locationTypes}
                                            placeholder="Select location type"
                                        />
                                    </div>
                                </div>


                                <div className="min-h-[300px] md:min-h-[450px] relative overflow-hidden flex items-center justify-center border border-[#003A86] dark:border-gray-700 rounded-3xl bg-gray-50 dark:bg-[#2a2a2a] transition-colors">
                                    {isLoaded ? (
                                        <GoogleMap
                                            mapContainerStyle={mapContainerStyle}
                                            center={formData.pickupCoords || defaultCenter}
                                            zoom={formData.pickupCoords ? 17 : 6}
                                            options={{
                                                disableDefaultUI: true,
                                                zoomControl: true,
                                            }}
                                        >
                                            {directionsResponse && (
                                                <DirectionsRenderer
                                                    directions={directionsResponse}
                                                    options={{
                                                        polylineOptions: {
                                                            strokeColor: "#5D7DF3",
                                                            strokeWeight: 5,
                                                        }
                                                    }}
                                                />
                                            )}
                                            {formData.pickupCoords && !directionsResponse && (
                                                <Marker
                                                    position={formData.pickupCoords}
                                                    label="P"
                                                    title="Pickup Selection"
                                                    draggable={true}
                                                    onDragEnd={(e) => {
                                                        if (e.latLng) {
                                                            const lat = e.latLng.lat();
                                                            const lng = e.latLng.lng();
                                                            setFormData(prev => ({
                                                                ...prev,
                                                                pickupCoords: { lat, lng },
                                                                pickup: `Pinned Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`
                                                            }));
                                                            // Optional: Reverse geocode here to update address text if needed
                                                        }
                                                    }}
                                                />
                                            )}
                                            {formData.dropoffCoords && !directionsResponse && (
                                                <Marker
                                                    position={formData.dropoffCoords}
                                                    label="D"
                                                    title="Dropoff Selection"
                                                />
                                            )}
                                        </GoogleMap>
                                    ) : (
                                        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 gap-2 p-4 text-center">
                                            {loadError ? (
                                                <>
                                                    <FaMapMarkerAlt className="text-6xl text-red-300" />
                                                    <span className="font-medium text-lg text-red-400">Map Error</span>
                                                    <p className="text-sm">Could not load Google Maps. Please check your API key.</p>
                                                </>
                                            ) : (
                                                <>
                                                    <div className="w-10 h-10 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mb-2" />
                                                    <span className="font-medium text-lg">Initializing Maps...</span>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}


                    {currentStep === 2 && (
                        <div className="flex flex-col gap-6">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#110028] dark:text-white">When do you want to ride?</h2>

                            <div className="border border-[#003A86] dark:border-gray-700 rounded-3xl p-4 md:p-12 space-y-8 min-h-[400px] bg-[#EBEFFF]/50 dark:bg-[#1e1e1e] relative transition-colors">
                                <CustomDatePicker
                                    label="Date"
                                    value={formData.date}
                                    onChange={(date) => setFormData({ ...formData, date })}
                                    iconSrc="/Assets/date-icon.png"
                                />
                                <CustomSelect
                                    label="Time"
                                    value={formData.time}
                                    onChange={(time) => setFormData({ ...formData, time: time as string })}
                                    options={filteredTimeOptions}
                                    iconSrc="/Assets/time-line.png"
                                    placeholder="Select time"
                                />

                                <div className="space-y-3">
                                    <label className="block text-base font-bold text-[#110028] dark:text-white">Normal hours</label>
                                    <input
                                        type="text"
                                        value={formData.normalHours}
                                        onChange={(e) => setFormData({ ...formData, normalHours: e.target.value })}
                                        placeholder="Enter normal hours"
                                        className="w-full px-6 py-4 rounded-xl border border-[#5D7DF3] dark:border-gray-600 bg-[#E0E7FF] dark:bg-[#1e1e1e] text-[#110028] dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                                    />
                                </div>

                                <div className="space-y-3">
                                    <label className="block text-base font-bold text-[#110028] dark:text-white">Out of hours</label>
                                    <input
                                        type="text"
                                        value={formData.outOfHours}
                                        onChange={(e) => setFormData({ ...formData, outOfHours: e.target.value })}
                                        placeholder="Enter out of hours"
                                        className="w-full px-6 py-4 rounded-xl border border-[#5D7DF3] dark:border-gray-600 bg-[#E0E7FF] dark:bg-[#1e1e1e] text-[#110028] dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                                    />
                                </div>
                            </div>
                        </div>
                    )}


                    {currentStep === 3 && (
                        <div className="flex flex-col gap-6">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#110028] dark:text-white">Recovery Details</h2>
                            <div className="border border-[#003A86] dark:border-gray-700 rounded-3xl p-6 md:p-12 bg-[#EBEFFF]/50 dark:bg-[#1e1e1e] transition-colors">


                                <div className="border-b border-[#003A86]/20 py-4">
                                    <div
                                        className="flex items-center justify-between cursor-pointer"
                                        onClick={() => setActiveDetailSection(activeDetailSection === 'reason' ? null : 'reason')}
                                    >
                                        <div className="flex items-center gap-4">
                                            {formData.recoveryReason ? (
                                                <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center shrink-0">
                                                    <FaCheck className="text-white text-sm" />
                                                </div>
                                            ) : (
                                                <div className="w-8 h-8 rounded-full border-2 border-gray-300 bg-transparent shrink-0"></div>
                                            )}
                                            <span className="text-lg font-medium text-[#110028] dark:text-white">{formData.recoveryReason || "Reason For Recovery"}</span>
                                        </div>
                                        {activeDetailSection === 'reason' ? <FaChevronUp /> : <FaChevronDown />}
                                    </div>

                                    {activeDetailSection === 'reason' && (
                                        <div className="mt-4 pl-12">
                                            <div className="bg-white dark:bg-[#2a2a2a] rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
                                                <div className="bg-[#EBEFFF] dark:bg-[#1a1a1a] p-4 border-b border-gray-100 dark:border-gray-700 font-medium text-[#110028] dark:text-white">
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
                                                            className="px-4 py-2 hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer rounded-lg text-gray-700 dark:text-gray-300 transition-colors"
                                                        >
                                                            {item}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Keys Question */}
                                <div className="border-b border-[#003A86]/20 py-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            {formData.hasKeys ? (
                                                <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center shrink-0">
                                                    <FaCheck className="text-white text-sm" />
                                                </div>
                                            ) : (
                                                <div className="w-8 h-8 rounded-full border-2 border-gray-300 bg-transparent shrink-0"></div>
                                            )}
                                            <span className="text-lg font-medium text-[#110028] dark:text-white">Do you have the keys?</span>
                                        </div>

                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => setFormData({ ...formData, hasKeys: "yes", keysAvailable: "yes" })}
                                                className={`px-6 py-1.5 rounded-lg text-sm font-bold transition-colors ${formData.hasKeys === "yes" ? "bg-[#5D7DF3] text-white" : "bg-white dark:bg-[#2a2a2a] border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300"}`}
                                            >
                                                Yes
                                            </button>
                                            <button
                                                onClick={() => setFormData({ ...formData, hasKeys: "no", keysAvailable: "no" })}
                                                className={`px-6 py-1.5 rounded-lg text-sm font-bold transition-colors ${formData.hasKeys === "no" ? "bg-[#5D7DF3] text-white" : "bg-white dark:bg-[#2a2a2a] border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300"}`}
                                            >
                                                No
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Photo Upload */}
                                <div className="py-6">
                                    <label className="block text-lg font-medium text-[#110028] dark:text-white mb-4">Upload Vehicle/Location Photo (Optional)</label>
                                    <div className="flex items-center gap-4">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0];
                                                if (file) {
                                                    const reader = new FileReader();
                                                    reader.onloadend = () => {
                                                        setFormData(prev => ({ ...prev, photo: reader.result as string }));
                                                    };
                                                    reader.readAsDataURL(file);
                                                }
                                            }}
                                            className="block w-full text-sm text-slate-500
                                                file:mr-4 file:py-2 file:px-4
                                                file:rounded-full file:border-0
                                                file:text-sm file:font-semibold
                                                file:bg-blue-50 file:text-blue-700
                                                hover:file:bg-blue-100"
                                        />
                                        {formData.photo && (
                                            <div className="w-16 h-16 relative rounded-lg overflow-hidden border border-gray-200">
                                                <img src={formData.photo} alt="Preview" className="object-cover w-full h-full" />
                                                <button
                                                    onClick={() => setFormData(prev => ({ ...prev, photo: "" }))}
                                                    className="absolute top-0 right-0 bg-red-500 text-white p-1 text-xs"
                                                >X</button>
                                            </div>
                                        )}
                                    </div>
                                </div>


                                {/* <div className="border-b border-[#003A86]/20 py-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            {formData.hasKeys ? (
                                                <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center shrink-0">
                                                    <FaCheck className="text-white text-sm" />
                                                </div>
                                            ) : (
                                                <div className="w-8 h-8 rounded-full border-2 border-gray-300 bg-transparent shrink-0"></div>
                                            )}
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
                                </div> */}




                            </div>
                        </div>
                    )}


                    {currentStep === 4 && (
                        <div className="flex flex-col gap-6">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#110028] dark:text-white">Vehicle details</h2>
                            <div className="border border-[#003A86] dark:border-gray-700 rounded-3xl p-6 md:p-12 space-y-6 bg-[#EBEFFF]/50 dark:bg-[#1e1e1e] transition-colors">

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
                                    <label className="block text-base font-bold text-[#110028] dark:text-white">UK Registration No</label>
                                    <input
                                        type="text"
                                        value={formData.vehicleRegistration}
                                        onChange={(e) => setFormData({ ...formData, vehicleRegistration: e.target.value })}
                                        placeholder="Enter reg no"
                                        className="w-full px-6 py-4 rounded-xl border border-[#5D7DF3] dark:border-gray-600 bg-[#E0E7FF] dark:bg-[#2a2a2a] text-[#110028] dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                                    />
                                </div>

                                {/* Passengers */}
                                <div className="space-y-2">
                                    <label className="block text-base font-bold text-[#110028] dark:text-white">Passengers</label>
                                    <div className="flex items-center gap-4">
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Any passengers travelling with the vehicle?</p>
                                        <div className="flex items-center gap-3 bg-[#E0E7FF] dark:bg-[#2a2a2a] rounded-xl border border-[#5D7DF3] dark:border-gray-600 p-1">
                                            <button
                                                className="w-8 h-8 flex items-center justify-center font-bold text-[#110028] dark:text-white hover:bg-black/5 dark:hover:bg-white/10 rounded-lg"
                                                onClick={() => setFormData(prev => ({ ...prev, passengers: Math.max(0, prev.passengers - 1) }))}
                                            >
                                                -
                                            </button>
                                            <span className="w-8 text-center font-bold text-[#110028] dark:text-white">{formData.passengers}</span>
                                            <button
                                                className="w-8 h-8 flex items-center justify-center font-bold text-[#110028] dark:text-white hover:bg-black/5 dark:hover:bg-white/10 rounded-lg"
                                                onClick={() => setFormData(prev => ({ ...prev, passengers: prev.passengers + 1 }))}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <h2 className="text-2xl md:text-3xl font-bold text-[#110028] dark:text-white">Add-on Services</h2>
                                <div className="border border-[#003A86] dark:border-gray-700 rounded-3xl p-6 md:p-12 bg-[#EBEFFF]/50 dark:bg-[#1e1e1e] space-y-6 transition-colors">

                                    {/* Add-ons List */}
                                    <div className="space-y-4">
                                        {[
                                            {
                                                label: "Winching required",
                                                price: "Included", // No extra charge
                                                selected: formData.needsWinch === "yes",
                                                toggle: () => setFormData({ ...formData, needsWinch: formData.needsWinch === "yes" ? "no" : "yes" })
                                            },
                                            {
                                                label: "Spec lift / underlift",
                                                price: `£${pricingSettings.specLift}`,
                                                selected: formData.needsSpecLift === "yes",
                                                toggle: () => setFormData({ ...formData, needsSpecLift: formData.needsSpecLift === "yes" ? "no" : "yes" })
                                            },
                                            {
                                                label: "No keys",
                                                price: `£${pricingSettings.noKeys}`,
                                                // Logic: "No keys" selected means keysAvailable is "no"
                                                selected: formData.keysAvailable === "no",
                                                toggle: () => setFormData({ ...formData, keysAvailable: formData.keysAvailable === "no" ? "yes" : "no" })
                                            },
                                            {
                                                label: "Motorway recovery",
                                                price: "Included", // No extra charge
                                                selected: formData.isMotorway === "yes",
                                                toggle: () => setFormData({ ...formData, isMotorway: formData.isMotorway === "yes" ? "no" : "yes" })
                                            },
                                            {
                                                label: "Out of hours (9pm–7am)",
                                                price: "£50", // Fixed £50
                                                selected: formData.isOutOfHours === "yes",
                                                toggle: () => setFormData({ ...formData, isOutOfHours: formData.isOutOfHours === "yes" ? "no" : "yes" })
                                            },
                                        ].map((addon, idx) => (
                                            <div key={idx} className="flex items-center justify-between border-b border-[#003A86]/10 pb-4 last:border-0 last:pb-0">
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        onClick={addon.toggle}
                                                        className={`w-6 h-6 rounded border flex items-center justify-center cursor-pointer transition-colors ${addon.selected ? 'bg-[#5D7DF3] border-[#5D7DF3]' : 'border-gray-400 dark:border-gray-600 bg-white dark:bg-[#2a2a2a]'}`}
                                                    >
                                                        {addon.selected && <FaCheck className="text-white text-xs" />}
                                                    </div>
                                                    <span className="text-[#110028] dark:text-white font-medium">{addon.label}</span>
                                                </div>

                                                <div className="flex items-center gap-3">
                                                    {addon.selected && (
                                                        <span className="text-[#5D7DF3] font-bold text-sm bg-blue-50 px-2 py-1 rounded">
                                                            {addon.price.startsWith('£') || addon.price === 'Included' ? addon.price : `+${addon.price}`}
                                                        </span>
                                                    )}
                                                    <div
                                                        onClick={addon.toggle}
                                                        className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${addon.selected ? 'bg-[#5D7DF3]' : 'bg-gray-300'}`}
                                                    >
                                                        <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform ${addon.selected ? 'translate-x-6' : 'translate-x-0'}`} />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}

                                        {/* Dynamic Custom Add-ons */}
                                        {pricingSettings.customAddons && pricingSettings.customAddons.map((addon: any) => (
                                            <div key={addon._id} className="flex items-center justify-between border-b border-[#003A86]/10 pb-4 last:border-0 last:pb-0">
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        onClick={() => {
                                                            const current = formData.customAddons || [];
                                                            const exists = current.includes(addon._id);
                                                            setFormData({
                                                                ...formData,
                                                                customAddons: exists
                                                                    ? current.filter(id => id !== addon._id)
                                                                    : [...current, addon._id]
                                                            });
                                                        }}
                                                        className={`w-6 h-6 rounded border flex items-center justify-center cursor-pointer transition-colors ${formData.customAddons?.includes(addon._id) ? 'bg-[#5D7DF3] border-[#5D7DF3]' : 'border-gray-400 dark:border-gray-600 bg-white dark:bg-[#2a2a2a]'}`}
                                                    >
                                                        {formData.customAddons?.includes(addon._id) && <FaCheck className="text-white text-xs" />}
                                                    </div>
                                                    <span className="text-[#110028] dark:text-white font-medium">{addon.name}</span>
                                                </div>

                                                <div className="flex items-center gap-3">
                                                    <span className="text-[#5D7DF3] font-bold text-sm bg-blue-50 px-2 py-1 rounded">+£{addon.price}</span>
                                                    <div
                                                        onClick={() => {
                                                            const current = formData.customAddons || [];
                                                            const exists = current.includes(addon._id);
                                                            setFormData({
                                                                ...formData,
                                                                customAddons: exists
                                                                    ? current.filter(id => id !== addon._id)
                                                                    : [...current, addon._id]
                                                            });
                                                        }}
                                                        className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${formData.customAddons?.includes(addon._id) ? 'bg-[#5D7DF3]' : 'bg-gray-300'}`}
                                                    >
                                                        <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform ${formData.customAddons?.includes(addon._id) ? 'translate-x-6' : 'translate-x-0'}`} />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>


                                {/* Whether car has low ground clearance */}
                                <div className="space-y-2">
                                    <label className="block text-base font-bold text-[#110028] dark:text-white">Whether car has low ground clearance</label>
                                    <input
                                        type="text"
                                        value={formData.groundClearance}
                                        onChange={(e) => setFormData({ ...formData, groundClearance: e.target.value })}
                                        placeholder="Clearance"
                                        className="w-full px-6 py-4 rounded-xl border border-[#5D7DF3] dark:border-gray-600 bg-[#E0E7FF] dark:bg-[#2a2a2a] text-[#110028] dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                                    />
                                </div>

                                {/* Notes */}
                                <div className="space-y-2">
                                    <label className="block text-base font-bold text-[#110028] dark:text-white">Notes</label>
                                    <input
                                        type="text"
                                        value={formData.notes}
                                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                        placeholder="Write a notes..."
                                        className="w-full px-6 py-4 rounded-xl border border-[#5D7DF3] dark:border-gray-600 bg-[#E0E7FF] dark:bg-[#2a2a2a] text-[#110028] dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                                    />
                                </div>

                            </div>
                        </div>
                    )
                    }



                    {
                        currentStep === 5 && (
                            <div className="flex flex-col gap-6">
                                <h2 className="text-2xl md:text-3xl font-bold text-[#110028] dark:text-white">Confirm Your Booking</h2>

                                {/* Price Estimate Card */}
                                <div className="bg-[#110028] text-white rounded-3xl p-8 md:p-10 shadow-xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#5D7DF3] rounded-full blur-[80px] opacity-20 -mr-16 -mt-16"></div>

                                    <div className="relative z-10 text-center space-y-2">
                                        <p className="text-gray-300 font-medium uppercase tracking-wider text-xs md:text-sm">Total Price Estimate</p>
                                        <h3 className="text-4xl md:text-5xl font-bold">£{calculatePrice().total}</h3>
                                        <div className="pt-4 flex flex-wrap justify-center gap-4">
                                            <div className="bg-white/10 px-4 py-2 rounded-lg border border-white/10 backdrop-blur-sm text-xs p-2">
                                                <span className="text-gray-400 block mb-1">Minimum Call Out Charge</span>
                                                <p className="font-bold">£{pricingSettings.basePrice.toFixed(2)}</p>
                                            </div>
                                            <div className="bg-white/10 px-4 py-2 rounded-lg border border-white/10 backdrop-blur-sm text-xs p-2">
                                                <span className="text-gray-400 block mb-1">Distance ({calculatePrice().distance})</span>
                                                <p className="font-bold">£{calculatePrice().distancePrice}</p>
                                            </div>
                                            <div className="bg-white/10 px-4 py-2 rounded-lg border border-white/10 backdrop-blur-sm text-xs p-2">
                                                <span className="text-gray-400 block mb-1">Add-ons</span>
                                                <p className="font-bold">£{calculatePrice().addons}</p>
                                            </div>
                                        </div>
                                        <div className="pt-4">
                                            <p className="text-[10px] md:text-xs text-gray-400 italic">
                                                *Final price confirmed once a suitable recovery driver accepts the job.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Booking Summary */}
                                <div className="border border-[#5D7DF3] dark:border-gray-700 rounded-3xl p-8 md:p-12 space-y-6 bg-[#EBEFFF]/50 dark:bg-[#1e1e1e] transition-colors">
                                    <h4 className="text-lg font-bold text-[#110028] dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">Trip Summary</h4>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#110028] dark:text-gray-300 text-lg md:text-xl">Pickup</span>
                                        <span className="text-[#110028] dark:text-white text-lg md:text-xl font-medium text-right ml-4 truncate max-w-[200px]">{formData.pickup || "abc"}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#110028] dark:text-gray-300 text-lg md:text-xl">Dropoff</span>
                                        <span className="text-[#110028] dark:text-white text-lg md:text-xl font-medium text-right ml-4 truncate max-w-[200px]">{formData.dropoff || "abc"}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#110028] dark:text-gray-300 text-lg md:text-xl">Date & Time</span>
                                        <span className="text-[#110028] dark:text-white text-lg md:text-xl font-medium">
                                            {formData.date ? formData.date.split('-').reverse().join('-') : ''} at {formData.time || "02:05"}
                                        </span>
                                    </div>

                                    <h4 className="text-lg font-bold text-[#110028] dark:text-white mt-8 mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">Vehicle & Recovery</h4>

                                    <div className="flex justify-between items-center">
                                        <span className="text-[#110028] dark:text-gray-300 text-lg md:text-xl">Reason for Recovery</span>
                                        <span className="text-[#110028] dark:text-white text-lg md:text-xl font-medium">{formData.recoveryReason || "Not specified"}</span>
                                    </div>

                                    <div className="flex justify-between items-center">
                                        <span className="text-[#110028] dark:text-gray-300 text-lg md:text-xl">Can Roll?</span>
                                        <span className="text-[#110028] dark:text-white text-lg md:text-xl font-medium">{formData.canRoll === "yes" ? "Yes" : "No"}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#110028] dark:text-gray-300 text-lg md:text-xl">Needs Winch?</span>
                                        <span className="text-[#110028] dark:text-white text-lg md:text-xl font-medium">{formData.needsWinch === "yes" ? "Yes" : "No"}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#110028] dark:text-gray-300 text-lg md:text-xl">Keys Available?</span>
                                        <span className="text-[#110028] dark:text-white text-lg md:text-xl font-medium">{formData.keysAvailable === "yes" ? "Yes" : "No"}</span>
                                    </div>
                                </div>
                            </div>
                        )
                    }


                    <div className="flex justify-between items-center mt-8 md:mt-16 gap-4 md:gap-6">
                        <button
                            type="button"
                            onClick={handleBack}
                            disabled={currentStep === 1}
                            className={`w-1/2 py-3.5 rounded-xl border border-[#5D7DF3] dark:border-gray-600 text-[#110028] dark:text-white font-bold transition-colors ${currentStep === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-50 dark:hover:bg-white/10"}`}
                        >
                            Back
                        </button>

                        <button
                            type="button"
                            onClick={currentStep === 5 ? async () => {
                                try {
                                    if (!user || !user.email) {
                                        alert("System Error: No user email found. Please logout and login again.");

                                        return;
                                    }

                                    if (isSubmitting) return;
                                    setIsSubmitting(true);

                                    const priceInfo = calculatePrice();


                                    // Determine recovery method based on selections
                                    let finalRecoveryMethod = "Standard Recovery";
                                    if (formData.needsSpecLift === 'yes') finalRecoveryMethod = "Spec Lift";
                                    else if (formData.needsWinch === 'yes') finalRecoveryMethod = "Winching";
                                    else if (formData.canRoll === 'no') finalRecoveryMethod = "Total Lift";
                                    else if (formData.isMotorway === 'yes') finalRecoveryMethod = "Motorway Recovery";
                                    // If detailed method is not inferred, use the Reason or Standard
                                    else if (formData.recoveryReason) finalRecoveryMethod = `Standard (${formData.recoveryReason})`;

                                    const payload = {
                                        ...formData,
                                        price: priceInfo.total,
                                        distance: priceInfo.distance,
                                        email: user.email,
                                        customerEmail: user.email,
                                        customerName: user.name,
                                        recoveryMethod: finalRecoveryMethod,
                                        jobId: editingJobId // Include ID if editing
                                    };

                                    const method = editingJobId ? 'PUT' : 'POST';

                                    const res = await fetch('/api/customer/booking', {
                                        method: method,
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify(payload)
                                    });

                                    if (res.ok) {
                                        const data = await res.json();
                                        console.log(`Job ${editingJobId ? 'updated' : 'created'}:`, data);

                                        // Initiate Stripe Payment
                                        try {
                                            const payRes = await fetch('/api/stripe/checkout/job', {
                                                method: 'POST',
                                                headers: { 'Content-Type': 'application/json' },
                                                body: JSON.stringify({ jobId: data.job._id })
                                            });
                                            if (payRes.ok) {
                                                const { url } = await payRes.json();
                                                window.location.href = url; // Redirect to Stripe
                                                return; // Stop here, redirecting...
                                            } else {
                                                console.error("Failed to initiate payment");
                                                alert("Booking saved, but failed to start payment. Please check your active bookings.");
                                            }
                                        } catch (payErr) {
                                            console.error("Payment initiation error:", payErr);
                                        }

                                        if (editingJobId) {
                                            // Update existing job in list
                                            setActiveJobs(prev => prev.map(j => j._id === editingJobId ? data.job : j));
                                        } else {
                                            // Add new job
                                            setActiveJobs(prev => [data.job, ...prev]);
                                        }

                                        setActiveJob(data.job);
                                        setShowOnTheWay(true);
                                        setPolling(true);
                                        setViewingNewBooking(false);
                                        setEditingJobId(null); // Reset edit state
                                    } else {
                                        const errorData = await res.json();
                                        console.error("Failed to save job", errorData);
                                        alert(`Failed to confirm booking: ${errorData.message}`);
                                        setIsSubmitting(false); // Enable retry
                                    }
                                } catch (error) {
                                    console.error("Error submitting booking:", error);
                                    alert("An error occurred. Please try again.");
                                    setIsSubmitting(false); // Enable retry
                                }
                            } : handleNext}

                            disabled={currentStep === 5 && isSubmitting}
                            className={`w-1/2 py-3.5 rounded-xl bg-[#5D7DF3] text-white font-bold transition-colors shadow-lg shadow-blue-500/20 ${currentStep === 5 && isSubmitting ? "opacity-70 cursor-wait" : "hover:bg-blue-600"}`}
                        >
                            {currentStep === 5 ? (isSubmitting ? "Processing..." : "Pay & Request") : "Next"}
                        </button>

                    </div>
                </div >
            </div >
        </div >
    );
}

export default function BookingPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center">Loading booking...</div>}>
            <BookingContent />
        </Suspense>
    );
}
