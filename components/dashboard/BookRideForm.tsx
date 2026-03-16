"use client";

import { useState, useEffect } from "react";
import { FaMapMarkerAlt, FaLocationArrow } from "react-icons/fa";
import CustomDatePicker from "@/components/book-ride/CustomDatePicker";
import CustomSelect from "@/components/book-ride/CustomSelect";
import { useRouter } from "next/navigation";
import { useJsApiLoader, Autocomplete, Libraries } from "@react-google-maps/api";

const libraries: Libraries = ["places"];

export default function BookRideForm() {
    const router = useRouter();
    const [pickup, setPickup] = useState("");
    const [dropoff, setDropoff] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [isLocating, setIsLocating] = useState(false);

    const [pickupAutocomplete, setPickupAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
    const [dropoffAutocomplete, setDropoffAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);

    const { isLoaded } = useJsApiLoader({
        id: "google-map-script",
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!,
        libraries,
    });

    // Generate time slots (every 30 mins)
    const [filteredTimeOptions, setFilteredTimeOptions] = useState<{ value: string, label: string }[]>([]);

    useEffect(() => {
        const allTimes = Array.from({ length: 48 }).map((_, i) => {
            const h = Math.floor(i / 2);
            const m = i % 2 === 0 ? "00" : "30";
            const label = `${h.toString().padStart(2, "0")}:${m}`;
            return { value: label, label: label };
        });

        if (date) {
            const today = new Date();
            const selectedDate = new Date(date);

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
    }, [date]);

    const handleCurrentLocation = () => {
        setIsLocating(true);
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;

                    // Try to geocode if Google Maps is loaded
                    if (isLoaded && window.google) {
                        const geocoder = new window.google.maps.Geocoder();
                        geocoder.geocode({ location: { lat: latitude, lng: longitude } }, (results, status) => {
                            if (status === "OK" && results?.[0]) {
                                setPickup(results[0].formatted_address);
                            } else {
                                setPickup(`Lat: ${latitude.toFixed(4)}, Long: ${longitude.toFixed(4)}`);
                            }
                            setIsLocating(false);
                        });
                    } else {
                        setPickup(`Lat: ${latitude.toFixed(4)}, Long: ${longitude.toFixed(4)}`);
                        setIsLocating(false);
                    }
                },
                (error) => {
                    console.error("Error getting location", error);
                    alert("Unable to retrieve location. Please enter manually.");
                    setIsLocating(false);
                }
            );
        } else {
            alert("Geolocation is not supported by this browser.");
            setIsLocating(false);
        }
    };

    const handleFindRider = () => {
        if (!pickup || !dropoff || !date || !time) {
            alert("Please fill in all fields (Pickup, Dropoff, Date, Time) to proceed.");
            return;
        }

        const params = new URLSearchParams({
            pickup,
            dropoff,
            date,
            time,
            step: '3'
        });

        router.push(`/customer/booking?${params.toString()}`);
    };

    return (
        <div className="bg-white dark:bg-[#1e1e1e] p-6 md:p-8 rounded-3xl shadow-sm border border-[#003A86] dark:border-gray-700 h-full transition-colors">
            <h2 className="text-2xl font-bold text-[#110028] dark:text-white mb-6">Booking</h2>

            <form className="space-y-6">

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#110028] dark:text-gray-300">Pickup Location</label>
                    <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10">
                            <FaMapMarkerAlt />
                        </div>

                        {isLoaded ? (
                            <Autocomplete
                                onLoad={(ref) => setPickupAutocomplete(ref)}
                                onPlaceChanged={() => {
                                    if (pickupAutocomplete) {
                                        const place = pickupAutocomplete.getPlace();
                                        if (place.formatted_address || place.name) {
                                            setPickup(place.formatted_address || place.name || "");
                                        }
                                    }
                                }}
                                options={{
                                    fields: ["formatted_address", "name", "geometry"]
                                }}
                            >
                                <input
                                    type="text"
                                    value={pickup}
                                    onChange={(e) => setPickup(e.target.value)}
                                    placeholder={isLocating ? "Locating..." : "Enter your pickup location"}
                                    className="w-full pl-10 pr-12 py-3 rounded-xl border border-blue-200 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder-gray-400 text-gray-700 dark:text-gray-200 dark:bg-[#2a2a2a] truncate"
                                />
                            </Autocomplete>
                        ) : (
                            <input
                                type="text"
                                value={pickup}
                                onChange={(e) => setPickup(e.target.value)}
                                placeholder="Loading maps..."
                                className="w-full pl-10 pr-12 py-3 rounded-xl border border-blue-200 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder-gray-400 text-gray-700 dark:text-gray-200 dark:bg-[#2a2a2a] truncate"
                            />
                        )}

                        <button
                            type="button"
                            onClick={handleCurrentLocation}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600 hover:text-blue-800 p-1 z-10"
                            title="Use Current Location"
                        >
                            <FaLocationArrow className={isLocating ? "animate-pulse" : ""} />
                        </button>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#110028] dark:text-gray-300">Dropoff Location</label>
                    <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-red-400 z-10">
                            <FaMapMarkerAlt />
                        </div>
                        {isLoaded ? (
                            <Autocomplete
                                onLoad={(ref) => setDropoffAutocomplete(ref)}
                                onPlaceChanged={() => {
                                    if (dropoffAutocomplete) {
                                        const place = dropoffAutocomplete.getPlace();
                                        if (place.formatted_address || place.name) {
                                            setDropoff(place.formatted_address || place.name || "");
                                        }
                                    }
                                }}
                                options={{
                                    fields: ["formatted_address", "name", "geometry"]
                                }}
                            >
                                <input
                                    type="text"
                                    value={dropoff}
                                    onChange={(e) => setDropoff(e.target.value)}
                                    placeholder="Enter your dropoff location"
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-blue-200 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder-gray-400 text-gray-700 dark:text-gray-200 dark:bg-[#2a2a2a]"
                                />
                            </Autocomplete>
                        ) : (
                            <input
                                type="text"
                                value={dropoff}
                                onChange={(e) => setDropoff(e.target.value)}
                                placeholder="Loading maps..."
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-blue-200 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder-gray-400 text-gray-700 dark:text-gray-200 dark:bg-[#2a2a2a]"
                            />
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <CustomDatePicker
                        value={date}
                        onChange={setDate}
                        label="Date"
                    />
                    <CustomSelect
                        value={time}
                        onChange={(val) => setTime(val as string)}
                        options={filteredTimeOptions}
                        label="Time"
                        iconSrc="/Assets/timer.png"
                    />
                </div>


                <button
                    type="button"
                    onClick={handleFindRider}
                    className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 mt-4"
                >
                    Find a Driver
                </button>
            </form>
        </div>
    );
}
