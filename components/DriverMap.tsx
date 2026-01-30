'use client';

import { GoogleMap, useJsApiLoader, Marker, InfoWindow, Circle } from '@react-google-maps/api';
import { useState, useEffect, useRef, useCallback } from 'react';
import { FaLocationArrow } from 'react-icons/fa';

const containerStyle = {
    width: '100%',
    height: '400px'
};

const defaultCenter = {
    lat: 53.4808, // Manchester
    lng: -2.2426
};

// Map options
const mapOptions = {
    disableDefaultUI: false,
    zoomControl: true,
    zoomControlOptions: {
        position: 3 // google.maps.ControlPosition.TOP_RIGHT
    },
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: false,
};

interface DriverMapProps {
    jobs?: any[];
    onLocateMe?: () => void;
    radius?: number; // In Miles
}

export default function DriverMap({ jobs, onLocateMe, radius = 50 }: DriverMapProps) {
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!
    });

    const [center, setCenter] = useState(defaultCenter);
    const [userLoc, setUserLoc] = useState(defaultCenter);
    const mapRef = useRef<google.maps.Map | null>(null);
    const [selectedJob, setSelectedJob] = useState<any>(null); // State for info window

    const onLoad = useCallback((map: google.maps.Map) => {
        mapRef.current = map;
    }, []);

    const [hasLocation, setHasLocation] = useState(false);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const loc = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };
                    setCenter(loc);
                    setUserLoc(loc);
                    setHasLocation(true);
                },
                () => console.log("Location access denied")
            );
        }
    }, []);

    // Effect to fit bounds to radius when it changes
    useEffect(() => {
        if (mapRef.current && hasLocation && radius && radius < 500) {
            // If specific radius (not nationwide), zoom to fit that radius
            // Estimate bounds from center + radius
            // Or simpler: let the Circle handle it? No, need manual fitBounds often.

            // Create a temporary circle to get bounds (pure JS logic, doesn't need to be on map)
            // But we need the google maps object.
            // Simplified approach: Zoom levels appropriate for miles
            // 10 miles ~ zoom 11/12
            // 50 miles ~ zoom 9
            // 100 miles ~ zoom 8

            // Better: use Circle getBounds
            if (google && google.maps) {
                const circle = new google.maps.Circle({
                    center: userLoc,
                    radius: radius * 1609.34 // miles to meters
                });
                mapRef.current.fitBounds(circle.getBounds()!);
            }
        } else if (mapRef.current && radius === 500) {
            // Nationwide - Zoom out to see UK approx
            mapRef.current.setZoom(6);
            mapRef.current.setCenter({ lat: 54.5, lng: -4 }); // Center of UK
        }
    }, [radius, hasLocation, userLoc, isLoaded]);

    const panToCurrentLocation = () => {
        if (onLocateMe) onLocateMe(); // Notify parent

        if (hasLocation && mapRef.current) {
            mapRef.current.panTo(userLoc);
            // Smart zoom based on current radius
            const targetZoom = radius <= 10 ? 12 : radius <= 30 ? 10 : 9;
            mapRef.current.setZoom(targetZoom);
        } else if (navigator.geolocation) {
            // Try fetching again if not set
            navigator.geolocation.getCurrentPosition((pos) => {
                const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
                setUserLoc(loc);
                setHasLocation(true);
                mapRef.current?.panTo(loc);
                mapRef.current?.setZoom(12);
            });
        }
    };

    if (!isLoaded) {
        return (
            <div className="w-full h-[400px] flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-[20px]">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#5D7DF3]"></div>
            </div>
        );
    }

    return (
        <div className="relative w-full h-full">
            <GoogleMap
                mapContainerStyle={containerStyle}
                center={center}
                zoom={12}
                options={mapOptions}
                onLoad={onLoad}
                onClick={() => setSelectedJob(null)} // Close info window
            >
                {/* Visual Radius Circle */}
                {hasLocation && radius < 500 && (
                    <Circle
                        center={userLoc}
                        radius={radius * 1609.34} // Convert miles to meters
                        options={{
                            fillColor: '#5D7DF3',
                            fillOpacity: 0.1,
                            strokeColor: '#5D7DF3',
                            strokeOpacity: 0.8,
                            strokeWeight: 1,
                            clickable: false
                        }}
                    />
                )}

                {/* User Location Marker */}
                {hasLocation && (
                    <Marker
                        position={userLoc}
                        title="You are here"
                        icon={{
                            path: google.maps.SymbolPath.CIRCLE,
                            scale: 8,
                            fillColor: "#4285F4",
                            fillOpacity: 1,
                            strokeColor: "white",
                            strokeWeight: 2,
                        }}
                        zIndex={100} // Keep on top
                    />
                )}

                {/* Job Markers */}
                {jobs && jobs.map((job) => {
                    if (job.pickupCoords && job.pickupCoords.lat && job.pickupCoords.lng) {
                        return (
                            <Marker
                                key={job._id}
                                position={{ lat: job.pickupCoords.lat, lng: job.pickupCoords.lng }}
                                title={job.title || "Job"}
                                onClick={() => setSelectedJob(job)}
                            />
                        );
                    }
                    return null;
                })}

                {/* Info Window */}
                {selectedJob && (
                    <InfoWindow
                        position={{ lat: selectedJob.pickupCoords.lat, lng: selectedJob.pickupCoords.lng }}
                        onCloseClick={() => setSelectedJob(null)}
                    >
                        <div className="p-2 min-w-[200px]">
                            <h3 className="font-bold text-[#110028] text-sm mb-1">{selectedJob.customerName || "Customer"}</h3>
                            {/* Styling improvements to make it look clean */}
                            <p className="text-xs text-gray-600 font-medium mb-1 line-clamp-2">{selectedJob.pickup}</p>
                            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200">
                                <span className="text-[#5D7DF3] font-bold text-sm">{selectedJob.price}</span>
                                <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{selectedJob.distance}</span>
                            </div>
                        </div>
                    </InfoWindow>
                )}
            </GoogleMap>

            {/* Current Location Button */}
            <button
                onClick={panToCurrentLocation}
                className="absolute bottom-32 right-4 bg-white dark:bg-[#1e1e1e] text-[#5D7DF3] p-3 rounded-full shadow-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all z-10"
                title="Your Location"
            >
                <FaLocationArrow className="text-xl" />
            </button>
        </div>
    );
}
