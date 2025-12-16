"use client";

import { FaStar, FaMapMarkerAlt, FaCalendarAlt, FaClock } from "react-icons/fa";

export default function HistoryPage() {
    const rides = [
        {
            id: 1,
            driver: "James M.",
            car: "Blue Toyota Prius",
            location: "UK",
            distance: "24.5 km",
            date: "Today at 2:30 PM",
            rating: 4,
            cost: "£24.50",
            status: "Completed"
        },
        {
            id: 2,
            driver: "James M.",
            car: "Blue Toyota Prius",
            location: "UK",
            distance: "24.5 km",
            date: "Yesterday at 6:15 PM",
            rating: 4,
            cost: "£24.50",
            status: "Completed"
        },
        {
            id: 3,
            driver: "James M.",
            car: "Blue Toyota Prius",
            location: "UK",
            distance: "24.5 km",
            date: "Dec 25 at 1:45 PM",
            rating: 4,
            cost: "£24.50",
            status: "Completed"
        },
        {
            id: 4,
            driver: "James M.",
            car: "Blue Toyota Prius",
            location: "UK",
            distance: "24.5 km",
            date: "Today at 2:30 PM",
            rating: 4,
            cost: "£24.50",
            status: "Completed"
        },
        {
            id: 5,
            driver: "James M.",
            car: "Blue Toyota Prius",
            location: "UK",
            distance: "24.5 km",
            date: "Yesterday at 6:15 PM",
            rating: 4,
            cost: "£24.50",
            status: "Completed"
        },
        {
            id: 6,
            driver: "James M.",
            car: "Blue Toyota Prius",
            location: "UK",
            distance: "24.5 km",
            date: "Dec 25 at 1:45 PM",
            rating: 4,
            cost: "£24.50",
            status: "Completed"
        }
    ];

    return (
        <div className="flex flex-col h-full flex-1">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-[#110028] mb-2">History</h1>
                <p className="text-[#110028] font-medium text-sm">View your complete recovery history</p>
            </div>

            <div className="flex-1 space-y-4">
                {rides.map((ride) => (
                    <div
                        key={ride.id}
                        className="bg-white border border-[#5D7DF3] rounded-2xl p-3 md:p-6 grid grid-cols-2 md:flex md:flex-row justify-between items-start md:items-center gap-4 shadow-sm hover:shadow-md transition-shadow text-left"
                    >

                        <div className="space-y-1 col-span-1 order-1 md:order-none">
                            <h3 className="text-xl font-bold text-[#110028]">{ride.driver}</h3>
                            <p className="text-gray-500 text-sm">{ride.car}</p>
                            <div className="flex items-center gap-2 text-gray-400 text-sm">
                                <FaMapMarkerAlt />
                                <span>{ride.location}</span>
                            </div>
                        </div>


                        <div className="space-y-2 min-w-[200px] col-span-2 order-3 md:order-none w-full md:w-auto flex flex-row flex-wrap md:flex-col items-center justify-between md:justify-start md:items-start gap-2 md:gap-0">
                            <div className="flex items-center gap-2 text-gray-500 text-sm">
                                <FaClock className="text-gray-400" />
                                <span>{ride.distance}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-500 text-sm">
                                <FaCalendarAlt className="text-gray-400" />
                                <span>{ride.date}</span>
                            </div>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <FaStar
                                        key={star}
                                        className={`text-sm ${star <= ride.rating ? "text-yellow-400" : "text-gray-300"}`}
                                    />
                                ))}
                            </div>
                        </div>


                        <div className="flex flex-col items-end gap-2 col-span-1 order-2 md:order-none">
                            <span className="text-gray-500 text-sm">Cost</span>
                            <span className="text-2xl font-bold text-[#110028]">{ride.cost}</span>
                            <span className="px-4 py-1 rounded-full bg-[#110028] text-white text-xs font-bold whitespace-nowrap">
                                {ride.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

